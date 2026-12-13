from rest_framework import serializers
from .models import StudentProfile, CompanyDrive, Application, InterviewSchedule


class StudentProfileSerializer(serializers.ModelSerializer):
    id = serializers.CharField(read_only=True)
    applications_count = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = StudentProfile
        fields = [
            'id',
            'roll_number',
            'full_name',
            'department',
            'cgpa',
            'active_backlogs',
            'resume_url',
            'email',
            'phone',
            'created_at',
            'applications_count',
        ]

    def get_applications_count(self, obj):
        return obj.applications.count()


class CompanyDriveSerializer(serializers.ModelSerializer):
    id = serializers.CharField(read_only=True)
    applications_count = serializers.SerializerMethodField(read_only=True)
    eligible_count = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = CompanyDrive
        fields = [
            'id',
            'company_name',
            'job_role',
            'package_lpa',
            'min_cgpa',
            'allowed_departments',
            'max_backlogs',
            'deadline',
            'status',
            'created_at',
            'applications_count',
            'eligible_count',
        ]

    def to_internal_value(self, data):
        # Handle string or list for allowed_departments gracefully
        ret = super().to_internal_value(data)
        allowed = ret.get('allowed_departments')
        if isinstance(allowed, str):
            import json
            try:
                ret['allowed_departments'] = json.loads(allowed)
            except Exception:
                ret['allowed_departments'] = [d.strip() for d in allowed.split(',') if d.strip()]
        return ret

    def get_applications_count(self, obj):
        return obj.applications.count()

    def get_eligible_count(self, obj):
        allowed_depts = obj.allowed_departments
        if isinstance(allowed_depts, str):
            allowed_depts = [d.strip().upper() for d in allowed_depts.split(',') if d.strip()]
        elif isinstance(allowed_depts, list):
            allowed_depts = [str(d).strip().upper() for d in allowed_depts]
        else:
            allowed_depts = []

        students = StudentProfile.objects.filter(
            cgpa__gte=obj.min_cgpa,
            active_backlogs__lte=obj.max_backlogs
        )
        if allowed_depts:
            return sum(1 for s in students if s.department.upper() in allowed_depts)
        return students.count()


class InterviewScheduleSerializer(serializers.ModelSerializer):
    id = serializers.CharField(read_only=True)
    application = serializers.PrimaryKeyRelatedField(
        queryset=Application.objects.all(),
        pk_field=serializers.CharField()
    )
    candidate_name = serializers.CharField(source='application.student.full_name', read_only=True)
    roll_number = serializers.CharField(source='application.student.roll_number', read_only=True)
    department = serializers.CharField(source='application.student.department', read_only=True)
    company_name = serializers.CharField(source='application.drive.company_name', read_only=True)
    job_role = serializers.CharField(source='application.drive.job_role', read_only=True)

    class Meta:
        model = InterviewSchedule
        fields = [
            'id',
            'application',
            'round_name',
            'scheduled_time',
            'venue_or_link',
            'feedback',
            'created_at',
            'candidate_name',
            'roll_number',
            'department',
            'company_name',
            'job_role',
        ]


class ApplicationSerializer(serializers.ModelSerializer):
    id = serializers.CharField(read_only=True)
    student = serializers.PrimaryKeyRelatedField(
        queryset=StudentProfile.objects.all(),
        pk_field=serializers.CharField()
    )
    drive = serializers.PrimaryKeyRelatedField(
        queryset=CompanyDrive.objects.all(),
        pk_field=serializers.CharField()
    )
    student_details = StudentProfileSerializer(source='student', read_only=True)
    drive_details = CompanyDriveSerializer(source='drive', read_only=True)
    interviews = InterviewScheduleSerializer(many=True, read_only=True)

    class Meta:
        model = Application
        fields = [
            'id',
            'student',
            'drive',
            'status',
            'applied_at',
            'student_details',
            'drive_details',
            'interviews',
        ]
