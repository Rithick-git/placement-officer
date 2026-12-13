from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    StudentProfileViewSet,
    CompanyDriveViewSet,
    ApplicationViewSet,
    InterviewScheduleViewSet,
    dashboard_stats,
)

router = DefaultRouter()
router.register(r'students', StudentProfileViewSet, basename='student')
router.register(r'drives', CompanyDriveViewSet, basename='drive')
router.register(r'applications', ApplicationViewSet, basename='application')
router.register(r'interviews', InterviewScheduleViewSet, basename='interview')

urlpatterns = [
    path('stats/', dashboard_stats, name='dashboard-stats'),
    path('', include(router.urls)),
]
