from django.db import models


class StudentProfile(models.Model):
    roll_number = models.CharField(max_length=50, unique=True)
    full_name = models.CharField(max_length=150)
    department = models.CharField(max_length=100)
    cgpa = models.FloatField()
    active_backlogs = models.IntegerField(default=0)
    resume_url = models.CharField(max_length=500, blank=True, default='')
    email = models.EmailField()
    phone = models.CharField(max_length=30)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['roll_number']

    def __str__(self):
        return f"{self.roll_number} - {self.full_name}"


class CompanyDrive(models.Model):
    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Closed', 'Closed'),
    ]

    company_name = models.CharField(max_length=150)
    job_role = models.CharField(max_length=150)
    package_lpa = models.FloatField()
    min_cgpa = models.FloatField()
    allowed_departments = models.JSONField(
        default=list,
        help_text="List of eligible department names, e.g. ['CSE', 'IT', 'ECE']"
    )
    max_backlogs = models.IntegerField(default=0)
    deadline = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Active')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.company_name} - {self.job_role}"


class Application(models.Model):
    STATUS_CHOICES = [
        ('Applied', 'Applied'),
        ('Shortlisted', 'Shortlisted'),
        ('Interview Scheduled', 'Interview Scheduled'),
        ('Selected', 'Selected'),
        ('Rejected', 'Rejected'),
    ]

    student = models.ForeignKey(StudentProfile, on_delete=models.CASCADE, related_name='applications')
    drive = models.ForeignKey(CompanyDrive, on_delete=models.CASCADE, related_name='applications')
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='Applied')
    applied_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'drive')
        ordering = ['-applied_at']

    def __str__(self):
        return f"{self.student.roll_number} -> {self.drive.company_name} ({self.status})"


class InterviewSchedule(models.Model):
    application = models.ForeignKey(Application, on_delete=models.CASCADE, related_name='interviews')
    round_name = models.CharField(max_length=100)
    scheduled_time = models.DateTimeField()
    venue_or_link = models.CharField(max_length=255)
    feedback = models.TextField(blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['scheduled_time']

    def __str__(self):
        return f"{self.round_name} - {self.application.student.full_name}"
