from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view
from rest_framework.response import Response
from django.utils import timezone
from .models import StudentProfile, CompanyDrive, Application, InterviewSchedule
from .serializers import (
    StudentProfileSerializer,
    CompanyDriveSerializer,
    ApplicationSerializer,
    InterviewScheduleSerializer,
)


class StudentProfileViewSet(viewsets.ModelViewSet):
    queryset = StudentProfile.objects.all()
    serializer_class = StudentProfileSerializer

    def get_queryset(self):
        queryset = StudentProfile.objects.all()
        dept = self.request.query_params.get('department')
        search = self.request.query_params.get('search')
        min_cgpa = self.request.query_params.get('min_cgpa')
        max_backlogs = self.request.query_params.get('max_backlogs')

        if dept:
            queryset = queryset.filter(department__iexact=dept)
        if search:
            queryset = queryset.filter(full_name__icontains=search) | queryset.filter(roll_number__icontains=search)
        if min_cgpa:
            try:
                queryset = queryset.filter(cgpa__gte=float(min_cgpa))
            except ValueError:
                pass
        if max_backlogs:
            try:
                queryset = queryset.filter(active_backlogs__lte=int(max_backlogs))
            except ValueError:
                pass
        return queryset


class CompanyDriveViewSet(viewsets.ModelViewSet):
    queryset = CompanyDrive.objects.all()
    serializer_class = CompanyDriveSerializer

    def get_queryset(self):
        queryset = CompanyDrive.objects.all()
        drive_status = self.request.query_params.get('status')
        if drive_status:
            queryset = queryset.filter(status=drive_status)
        return queryset

    @action(detail=True, methods=['get'])
    def eligible_students(self, request, pk=None):
        drive = self.get_object()

        # Parse allowed departments
        allowed = drive.allowed_departments
        if isinstance(allowed, str):
            import json
            try:
                allowed_depts = json.loads(allowed)
            except Exception:
                allowed_depts = [d.strip().upper() for d in allowed.split(',') if d.strip()]
        elif isinstance(allowed, list):
            allowed_depts = [str(d).strip().upper() for d in allowed]
        else:
            allowed_depts = []

        students = StudentProfile.objects.filter(
            cgpa__gte=drive.min_cgpa,
            active_backlogs__lte=drive.max_backlogs
        )

        if allowed_depts:
            eligible_list = [s for s in students if s.department.upper() in allowed_depts]
        else:
            eligible_list = list(students)

        # Get existing applications for this drive to map application status
        existing_apps = {
            app.student_id: app.status
            for app in Application.objects.filter(drive=drive)
        }

        serialized = StudentProfileSerializer(eligible_list, many=True).data
        for item in serialized:
            item['drive_application_status'] = existing_apps.get(item['id'], 'Not Applied')

        return Response(serialized)


class ApplicationViewSet(viewsets.ModelViewSet):
    queryset = Application.objects.all()
    serializer_class = ApplicationSerializer

    def get_queryset(self):
        queryset = Application.objects.all()
        drive_id = self.request.query_params.get('drive')
        student_id = self.request.query_params.get('student')
        app_status = self.request.query_params.get('status')

        if drive_id:
            queryset = queryset.filter(drive_id=drive_id)
        if student_id:
            queryset = queryset.filter(student_id=student_id)
        if app_status:
            queryset = queryset.filter(status=app_status)
        return queryset


class InterviewScheduleViewSet(viewsets.ModelViewSet):
    queryset = InterviewSchedule.objects.all()
    serializer_class = InterviewScheduleSerializer

    def get_queryset(self):
        queryset = InterviewSchedule.objects.all()
        app_id = self.request.query_params.get('application')
        if app_id:
            queryset = queryset.filter(application_id=app_id)
        return queryset


@api_view(['GET'])
def dashboard_stats(request):
    """Aggregated metrics for the placement dashboard overview."""
    total_students = StudentProfile.objects.count()
    active_drives = CompanyDrive.objects.filter(status='Active').count()
    total_applications = Application.objects.count()
    pending_checks = Application.objects.filter(status='Applied').count()
    upcoming_interviews = InterviewSchedule.objects.filter(
        scheduled_time__gte=timezone.now()
    ).count()

    selected_count = Application.objects.filter(status='Selected').count()

    return Response({
        'total_students': total_students,
        'active_drives': active_drives,
        'total_applications': total_applications,
        'pending_checks': pending_checks,
        'upcoming_interviews': upcoming_interviews,
        'selected_candidates': selected_count,
    })
