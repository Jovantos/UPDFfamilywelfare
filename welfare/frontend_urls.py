from django.urls import path
from django.views.generic import TemplateView
from django.contrib.auth.decorators import login_required

urlpatterns = [
    path('', TemplateView.as_view(template_name='welfare/index.html'), name='home'),
    path('admin-setup/', TemplateView.as_view(template_name='welfare/admin-setup.html'), name='admin_setup'),
] 