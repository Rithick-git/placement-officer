import os
import django
from datetime import date, timedelta
from django.utils import timezone

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from placements.models import StudentProfile, CompanyDrive, Application, InterviewSchedule

def run_seed():
    print("Clearing previous seed data...")
    InterviewSchedule.objects.all().delete()
    Application.objects.all().delete()
    CompanyDrive.objects.all().delete()
    StudentProfile.objects.all().delete()

    print("Seeding students...")
    students_data = [
        {
            "roll_number": "21CS001",
            "full_name": "Aarav Sharma",
            "department": "CSE",
            "cgpa": 9.42,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/aarav_sharma.pdf",
            "email": "aarav.sharma@campus.edu",
            "phone": "+91 98765 43210"
        },
        {
            "roll_number": "21CS014",
            "full_name": "Priya Patel",
            "department": "CSE",
            "cgpa": 8.91,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/priya_patel.pdf",
            "email": "priya.patel@campus.edu",
            "phone": "+91 98765 43211"
        },
        {
            "roll_number": "21IT023",
            "full_name": "Rohan Gupta",
            "department": "IT",
            "cgpa": 8.15,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/rohan_gupta.pdf",
            "email": "rohan.gupta@campus.edu",
            "phone": "+91 98765 43212"
        },
        {
            "roll_number": "21EC045",
            "full_name": "Ananya Iyer",
            "department": "ECE",
            "cgpa": 8.67,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/ananya_iyer.pdf",
            "email": "ananya.iyer@campus.edu",
            "phone": "+91 98765 43213"
        },
        {
            "roll_number": "21CS058",
            "full_name": "Vikramaditya Rao",
            "department": "CSE",
            "cgpa": 7.45,
            "active_backlogs": 1,
            "resume_url": "https://example.com/resumes/vikram_rao.pdf",
            "email": "vikram.rao@campus.edu",
            "phone": "+91 98765 43214"
        },
        {
            "roll_number": "21IT032",
            "full_name": "Sneha Mukherjee",
            "department": "IT",
            "cgpa": 9.10,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/sneha_m.pdf",
            "email": "sneha.m@campus.edu",
            "phone": "+91 98765 43215"
        },
        {
            "roll_number": "21EE012",
            "full_name": "Karthik Nair",
            "department": "EEE",
            "cgpa": 7.85,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/karthik_n.pdf",
            "email": "karthik.nair@campus.edu",
            "phone": "+91 98765 43216"
        },
        {
            "roll_number": "21ME078",
            "full_name": "Aditya Verma",
            "department": "MECH",
            "cgpa": 6.90,
            "active_backlogs": 2,
            "resume_url": "https://example.com/resumes/aditya_v.pdf",
            "email": "aditya.verma@campus.edu",
            "phone": "+91 98765 43217"
        },
        {
            "roll_number": "21EC089",
            "full_name": "Meera Nambiar",
            "department": "ECE",
            "cgpa": 8.35,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/meera_n.pdf",
            "email": "meera.nambiar@campus.edu",
            "phone": "+91 98765 43218"
        },
        {
            "roll_number": "21CS099",
            "full_name": "Divyansh Soni",
            "department": "CSE",
            "cgpa": 9.60,
            "active_backlogs": 0,
            "resume_url": "https://example.com/resumes/divyansh_s.pdf",
            "email": "divyansh.soni@campus.edu",
            "phone": "+91 98765 43219"
        }
    ]

    students = {}
    for data in students_data:
        student = StudentProfile.objects.create(**data)
        students[data["roll_number"]] = student

    print(f"Created {len(students)} students.")

    print("Seeding company drives...")
    today = date.today()
    drives_data = [
        {
            "company_name": "Google",
            "job_role": "Software Development Engineer - I",
            "package_lpa": 32.5,
            "min_cgpa": 8.5,
            "allowed_departments": ["CSE", "IT"],
            "max_backlogs": 0,
            "deadline": today + timedelta(days=14),
            "status": "Active"
        },
        {
            "company_name": "Microsoft",
            "job_role": "Cloud Solution Architect",
            "package_lpa": 28.0,
            "min_cgpa": 8.0,
            "allowed_departments": ["CSE", "IT", "ECE"],
            "max_backlogs": 0,
            "deadline": today + timedelta(days=10),
            "status": "Active"
        },
        {
            "company_name": "Cisco",
            "job_role": "Network Systems Engineer",
            "package_lpa": 19.5,
            "min_cgpa": 7.0,
            "allowed_departments": ["CSE", "IT", "ECE", "EEE"],
            "max_backlogs": 1,
            "deadline": today + timedelta(days=21),
            "status": "Active"
        },
        {
            "company_name": "Goldman Sachs",
            "job_role": "Quantitative Analyst & Tech Associate",
            "package_lpa": 26.0,
            "min_cgpa": 8.2,
            "allowed_departments": ["CSE", "IT", "ECE"],
            "max_backlogs": 0,
            "deadline": today + timedelta(days=7),
            "status": "Active"
        },
        {
            "company_name": "L&T Technology Services",
            "job_role": "Embedded Systems Engineer",
            "package_lpa": 12.0,
            "min_cgpa": 6.5,
            "allowed_departments": ["ECE", "EEE", "MECH"],
            "max_backlogs": 1,
            "deadline": today - timedelta(days=5),
            "status": "Closed"
        }
    ]

    drives = {}
    for d in drives_data:
        drive = CompanyDrive.objects.create(**d)
        drives[d["company_name"]] = drive

    print(f"Created {len(drives)} company drives.")

    print("Seeding applications...")
    applications_data = [
        # Google
        {"student": students["21CS001"], "drive": drives["Google"], "status": "Interview Scheduled"},
        {"student": students["21CS014"], "drive": drives["Google"], "status": "Shortlisted"},
        {"student": students["21CS099"], "drive": drives["Google"], "status": "Selected"},
        {"student": students["21IT032"], "drive": drives["Google"], "status": "Applied"},

        # Microsoft
        {"student": students["21CS014"], "drive": drives["Microsoft"], "status": "Interview Scheduled"},
        {"student": students["21EC045"], "drive": drives["Microsoft"], "status": "Shortlisted"},
        {"student": students["21IT023"], "drive": drives["Microsoft"], "status": "Applied"},
        {"student": students["21EC089"], "drive": drives["Microsoft"], "status": "Selected"},

        # Cisco
        {"student": students["21CS058"], "drive": drives["Cisco"], "status": "Shortlisted"},
        {"student": students["21EE012"], "drive": drives["Cisco"], "status": "Interview Scheduled"},
        {"student": students["21EC045"], "drive": drives["Cisco"], "status": "Applied"},

        # Goldman Sachs
        {"student": students["21CS001"], "drive": drives["Goldman Sachs"], "status": "Selected"},
        {"student": students["21IT032"], "drive": drives["Goldman Sachs"], "status": "Interview Scheduled"},
        {"student": students["21CS014"], "drive": drives["Goldman Sachs"], "status": "Rejected"},
    ]

    created_apps = []
    for app_data in applications_data:
        app = Application.objects.create(**app_data)
        created_apps.append(app)

    print(f"Created {len(created_apps)} applications.")

    print("Seeding interview schedules...")
    now = timezone.now()
    interviews_data = [
        {
            "application": created_apps[0],  # Aarav Google
            "round_name": "Technical Round 2 - System Architecture",
            "scheduled_time": now + timedelta(days=2, hours=3),
            "venue_or_link": "https://meet.google.com/xyz-pfst-tech",
            "feedback": "Strong algorithmic fundamentals in Round 1. Focus on distributed systems and concurrency in Round 2."
        },
        {
            "application": created_apps[4],  # Priya Microsoft
            "round_name": "Cloud Design & Problem Solving",
            "scheduled_time": now + timedelta(days=1, hours=5),
            "venue_or_link": "https://teams.microsoft.com/l/meetup-join/priya-interview",
            "feedback": "Good presentation skills. Evaluate Azure fundamentals."
        },
        {
            "application": created_apps[9],  # Karthik Cisco
            "round_name": "Core Networking & Protocol Drill",
            "scheduled_time": now + timedelta(days=3, hours=2),
            "venue_or_link": "https://cisco.webex.com/meet/cisco-placement-r1",
            "feedback": "Review TCP/IP handshake and routing algorithms."
        },
        {
            "application": created_apps[12],  # Sneha Goldman Sachs
            "round_name": "Financial Computing & Algorithm Optimization",
            "scheduled_time": now + timedelta(days=4, hours=1),
            "venue_or_link": "https://zoom.us/j/98765432101",
            "feedback": "Passed online assessment with 100% test case clearance."
        }
    ]

    for iv in interviews_data:
        InterviewSchedule.objects.create(**iv)

    print(f"Created {len(interviews_data)} interview schedules.")
    print("Seed data completed successfully!")

if __name__ == '__main__':
    run_seed()
