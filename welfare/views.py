from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Q
from django.utils import timezone
from django.contrib.auth import authenticate, login, logout
from django.http import JsonResponse
from .models import AidRequest, SupportProgram, Announcement, UserProfile, MilitaryRank
from .serializers import (
    AidRequestSerializer, SupportProgramSerializer, AnnouncementSerializer,
    UserProfileSerializer, MilitaryRankSerializer
)

class AidRequestViewSet(viewsets.ModelViewSet):
    """API endpoint for aid requests"""
    serializer_class = AidRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        if self.request.user.is_staff:
            return AidRequest.objects.all()
        return AidRequest.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    @action(detail=True, methods=['post'])
    def approve(self, request, pk=None):
        """Approve an aid request (admin only)"""
        if not request.user.is_staff:
            return Response({'error': 'Admin access required'}, status=403)
        
        aid_request = self.get_object()
        aid_request.approve(request.user)
        return Response({'status': 'approved'})
    
    @action(detail=True, methods=['post'])
    def reject(self, request, pk=None):
        """Reject an aid request (admin only)"""
        if not request.user.is_staff:
            return Response({'error': 'Admin access required'}, status=403)
        
        aid_request = self.get_object()
        notes = request.data.get('notes', '')
        aid_request.reject(request.user, notes)
        return Response({'status': 'rejected'})

class SupportProgramViewSet(viewsets.ReadOnlyModelViewSet):
    """API endpoint for support programs"""
    queryset = SupportProgram.objects.filter(is_active=True)
    serializer_class = SupportProgramSerializer
    permission_classes = [permissions.IsAuthenticated]

class AnnouncementViewSet(viewsets.ModelViewSet):
    """API endpoint for announcements"""
    serializer_class = AnnouncementSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Announcement.objects.filter(is_active=True)
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

class DashboardViewSet(viewsets.ViewSet):
    """API endpoint for dashboard statistics and charts"""
    permission_classes = [permissions.IsAuthenticated]
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get dashboard statistics for Chart.js visualization"""
        if not request.user.is_staff:
            return Response({'error': 'Admin access required'}, status=403)
        
        # Basic statistics
        total_users = UserProfile.objects.count()
        total_requests = AidRequest.objects.count()
        pending_requests = AidRequest.objects.filter(status='pending').count()
        approved_requests = AidRequest.objects.filter(status='approved').count()
        rejected_requests = AidRequest.objects.filter(status='rejected').count()
        
        # Chart data for Chart.js
        requests_by_type = list(AidRequest.objects.values('aid_type').annotate(
            count=Count('id')
        ).order_by('-count'))
        
        requests_by_status = list(AidRequest.objects.values('status').annotate(
            count=Count('id')
        ).order_by('-count'))
        
        # Recent data
        recent_requests = AidRequestSerializer(
            AidRequest.objects.all()[:5], many=True
        ).data
        
        recent_announcements = AnnouncementSerializer(
            Announcement.objects.filter(is_active=True)[:5], many=True
        ).data
        
        return Response({
            'total_users': total_users,
            'total_requests': total_requests,
            'pending_requests': pending_requests,
            'approved_requests': approved_requests,
            'rejected_requests': rejected_requests,
            'requests_by_type': requests_by_type,
            'requests_by_status': requests_by_status,
            'recent_requests': recent_requests,
            'recent_announcements': recent_announcements,
        })

class MilitaryRankViewSet(viewsets.ReadOnlyModelViewSet):
    """API endpoint for military ranks"""
    queryset = MilitaryRank.objects.all()
    serializer_class = MilitaryRankSerializer
    permission_classes = [permissions.IsAuthenticated]

# Authentication views
def login_view(request):
    """Custom login view for API"""
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        
        if user is not None:
            login(request, user)
            return JsonResponse({
                'success': True,
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'first_name': user.first_name,
                    'last_name': user.last_name,
                    'email': user.email,
                    'is_staff': user.is_staff,
                }
            })
        else:
            return JsonResponse({'success': False, 'error': 'Invalid credentials'})
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

def logout_view(request):
    """Custom logout view for API"""
    logout(request)
    return JsonResponse({'success': True}) 