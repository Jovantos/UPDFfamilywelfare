from django.contrib import admin
from .models import MilitaryRank, UserProfile, AidRequest, SupportProgram, Announcement

@admin.register(MilitaryRank)
class MilitaryRankAdmin(admin.ModelAdmin):
    list_display = ['name', 'abbreviation', 'order']
    list_editable = ['order']
    search_fields = ['name', 'abbreviation']
    ordering = ['order', 'name']

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'spouse_rank', 'military_unit', 'date_registered', 'is_active']
    list_filter = ['spouse_rank', 'is_active', 'date_registered']
    search_fields = ['user__username', 'user__first_name', 'user__last_name', 'military_unit']
    readonly_fields = ['date_registered']

@admin.register(AidRequest)
class AidRequestAdmin(admin.ModelAdmin):
    list_display = ['title', 'user', 'aid_type', 'urgency', 'status', 'date_submitted', 'amount']
    list_filter = ['status', 'aid_type', 'urgency', 'date_submitted']
    search_fields = ['title', 'user__username', 'user__first_name', 'user__last_name']
    readonly_fields = ['date_submitted', 'date_processed', 'processed_by']
    actions = ['approve_requests', 'reject_requests']
    
    def approve_requests(self, request, queryset):
        for aid_request in queryset:
            aid_request.approve(request.user)
        self.message_user(request, f"{queryset.count()} requests approved successfully.")
    approve_requests.short_description = "Approve selected requests"
    
    def reject_requests(self, request, queryset):
        for aid_request in queryset:
            aid_request.reject(request.user)
        self.message_user(request, f"{queryset.count()} requests rejected successfully.")
    reject_requests.short_description = "Reject selected requests"

@admin.register(SupportProgram)
class SupportProgramAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'is_active', 'date_created']
    list_filter = ['category', 'is_active', 'date_created']
    search_fields = ['title', 'description']
    readonly_fields = ['date_created', 'last_updated']

@admin.register(Announcement)
class AnnouncementAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'priority', 'date_posted', 'is_active']
    list_filter = ['priority', 'is_active', 'date_posted']
    search_fields = ['title', 'content', 'author__username']
    readonly_fields = ['date_posted'] 