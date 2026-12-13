# Placement Officer — Automated Campus Placement Management System

## 1. Problem Statement
Campus placement cells frequently struggle with:
- **Manual Eligibility Verification:** Placement officers waste hours manually checking spreadsheets to match student CGPA, department, and backlog criteria against company job requirements.
- **Scheduling Conflicts & Coordination Delays:** Coordinating multiple interview rounds (OA, Technical, HR) across students and recruiters results in overlap, missed slots, and delays.
- **Fragmented Data & Resume Tracking:** Resumes, contact records, and application statuses scattered across emails, spreadsheets, and drives cause confusion and lost candidate information.
- **Lack of Real-time Visibility:** Students, recruiters, and placement directors lack transparent, real-time tracking of candidate progression across placement pipelines.

**Placement Officer** eliminates these operational bottlenecks with an automated, data-driven web platform featuring automated eligibility checks, pipeline stage tracking, interview scheduling, and centralized student resume repositories.

---

## 2. System Architecture

```mermaid
graph TD
    Client[React + Vite + Tailwind CSS Frontend\nhttp://localhost:5173] -->|REST API Calls & Axios| API[Django REST Framework Backend\nhttp://localhost:8000/api/]
    API -->|django-mongodb-backend & PyMongo| DB[(MongoDB Database\nplacement_officer_db)]
    
    subgraph Frontend Modules
        D1[Overview Metrics Dashboard]
        D2[Placement Drives & Eligibility Drawer]
        D3[Candidate Pipeline Kanban]
        D4[Student Directory & Resumes]
    end

    subgraph Backend Core
        M1[StudentProfile Model & ViewSet]
        M2[CompanyDrive Model & ViewSet]
        M3[Eligible Students Action]
        M4[Application Pipeline ViewSet]
        M5[InterviewSchedule ViewSet]
    end
```

### Tech Stack:
- **Backend:** Python 3.11+, Django, `django-mongodb-backend`, Django REST Framework (DRF), `django-cors-headers`, `pymongo`
- **Database:** MongoDB (`placement_officer_db` on `mongodb://localhost:27017` or configured via `.env`)
- **Frontend:** Vite + React + TypeScript + Tailwind CSS, Lucide React icons, Axios
- **API Protocol:** RESTful JSON endpoints with CORS enabled for `http://localhost:5173`

---

## 3. Database Schema Design

### 1. `StudentProfile`
| Field | Type | Details |
|---|---|---|
| `roll_number` | CharField(30) | Unique identifier (e.g., `21CS045`) |
| `full_name` | CharField(150) | Student's full name |
| `department` | CharField(100) | Department (CSE, IT, ECE, EEE, MECH, etc.) |
| `cgpa` | FloatField | Current cumulative GPA (0.00 - 10.00) |
| `active_backlogs` | IntegerField | Number of active backlogs (default: 0) |
| `resume_url` | URLField/CharField | Link to student's resume PDF / document |
| `email` | EmailField | Student's email address |
| `phone` | CharField(20) | Contact phone number |

### 2. `CompanyDrive`
| Field | Type | Details |
|---|---|---|
| `company_name` | CharField(150) | Recruiting company name |
| `job_role` | CharField(150) | Position offered (e.g. SDE-1, Cloud Engineer) |
| `package_lpa` | FloatField | Annual package in LPA |
| `min_cgpa` | FloatField | Minimum CGPA cutoff |
| `allowed_departments` | JSONField / CharField | List of eligible departments (e.g. `["CSE", "IT", "ECE"]`) |
| `max_backlogs` | IntegerField | Maximum allowed active backlogs (default: 0) |
| `deadline` | DateField | Application registration deadline |
| `status` | CharField(20) | Choices: `Active`, `Closed` |

### 3. `Application`
| Field | Type | Details |
|---|---|---|
| `student` | ForeignKey(`StudentProfile`) | Associated student |
| `drive` | ForeignKey(`CompanyDrive`) | Associated recruitment drive |
| `status` | CharField(30) | Choices: `Applied`, `Shortlisted`, `Interview Scheduled`, `Selected`, `Rejected` |
| `applied_at` | DateTimeField | Timestamp of application submission |

### 4. `InterviewSchedule`
| Field | Type | Details |
|---|---|---|
| `application` | ForeignKey(`Application`) | Associated candidate application |
| `round_name` | CharField(100) | Round name (e.g. OA, Technical Round 1, HR) |
| `scheduled_time` | DateTimeField | Date and time for interview |
| `venue_or_link` | CharField(255) | Meeting link (Google Meet/Teams) or physical venue |
| `feedback` | TextField | Optional interviewer notes / evaluation |

---

## 4. REST API Specifications

| Method | Endpoint | Description |
|---|---|---|
| `GET/POST` | `/api/students/` | List or create student profiles |
| `GET/PUT/DELETE` | `/api/students/{id}/` | Retrieve, update, or delete a student profile |
| `GET/POST` | `/api/drives/` | List or register recruitment drives |
| `GET/PUT/DELETE` | `/api/drives/{id}/` | Retrieve, update, or delete a drive |
| `GET` | `/api/drives/{id}/eligible_students/` | **Instant Eligibility Engine:** Returns all students meeting CGPA, backlog, and department criteria |
| `GET/POST` | `/api/applications/` | List or create candidate applications |
| `GET/PUT/PATCH` | `/api/applications/{id}/` | Update candidate status across pipeline stages |
| `GET/POST` | `/api/interviews/` | List or schedule interview rounds |
| `GET/PUT/DELETE` | `/api/interviews/{id}/` | Retrieve, edit, or delete an interview slot |

---

## 5. Operational Setup Commands

### Backend Setup:
```powershell
cd d:\PFS\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

### Frontend Setup:
```powershell
cd d:\PFS\frontend
npm install
npm run dev
```
Access the application at `http://localhost:5173`.
