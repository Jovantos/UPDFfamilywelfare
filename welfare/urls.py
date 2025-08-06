from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'aid-requests', views.AidRequestViewSet, basename='aidrequest')
router.register(r'support-programs', views.SupportProgramViewSet, basename='supportprogram')
router.register(r'announcements', views.AnnouncementViewSet, basename='announcement')
router.register(r'military-ranks', views.MilitaryRankViewSet, basename='militaryrank')
router.register(r'dashboard', views.DashboardViewSet, basename='dashboard')

urlpatterns = [
    path('', include(router.urls)),
    path('auth/login/', views.login_view, name='api_login'),
    path('auth/logout/', views.logout_view, name='api_logout'),
] 