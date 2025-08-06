from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator
from django.utils import timezone

class MilitaryRank(models.Model):
    """Military rank model for UPDF personnel"""
    name = models.CharField(max_length=50, unique=True)
    abbreviation = models.CharField(max_length=10)
    order = models.IntegerField(default=0, help_text="For sorting ranks")
    
    class Meta:
        ordering = ['order', 'name']
    
    def __str__(self):
        return self.name

class UserProfile(models.Model):
    """Extended user profile for military spouses"""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=15)
    spouse_rank = models.ForeignKey(MilitaryRank, on_delete=models.SET_NULL, null=True, blank=True)
    military_unit = models.CharField(max_length=100)
    date_registered = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['-date_registered']
    
    def __str__(self):
        return f"{self.user.get_full_name()} - {self.spouse_rank}"

class AidRequest(models.Model):
    """Aid request model for welfare assistance"""
    AID_TYPES = [
        ('education', 'Education Support'),
        ('healthcare', 'Healthcare Support'),
        ('housing', 'Housing Assistance'),
        ('emergency', 'Emergency Relief'),
        ('other', 'Other'),
    ]
    
    URGENCY_LEVELS = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('critical', 'Critical'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='aid_requests')
    aid_type = models.CharField(max_length=20, choices=AID_TYPES)
    urgency = models.CharField(max_length=10, choices=URGENCY_LEVELS)
    title = models.CharField(max_length=200)
    description = models.TextField()
    amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    contact_phone = models.CharField(max_length=15)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    date_submitted = models.DateTimeField(auto_now_add=True)
    date_processed = models.DateTimeField(null=True, blank=True)
    processed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='processed_requests')
    notes = models.TextField(blank=True, help_text="Admin notes for this request")
    
    class Meta:
        ordering = ['-date_submitted']
        verbose_name = "Aid Request"
        verbose_name_plural = "Aid Requests"
    
    def __str__(self):
        return f"{self.title} - {self.user.get_full_name()}"
    
    def approve(self, admin_user):
        """Approve the aid request"""
        self.status = 'approved'
        self.date_processed = timezone.now()
        self.processed_by = admin_user
        self.save()
    
    def reject(self, admin_user, notes=""):
        """Reject the aid request"""
        self.status = 'rejected'
        self.date_processed = timezone.now()
        self.processed_by = admin_user
        self.notes = notes
        self.save()

class SupportProgram(models.Model):
    """Support programs available for military families"""
    CATEGORIES = [
        ('education', 'Education'),
        ('healthcare', 'Healthcare'),
        ('housing', 'Housing'),
        ('emergency', 'Emergency'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORIES)
    eligibility = models.TextField()
    contact_email = models.EmailField()
    contact_phone = models.CharField(max_length=15)
    is_active = models.BooleanField(default=True)
    date_created = models.DateTimeField(auto_now_add=True)
    last_updated = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['category', 'title']
        verbose_name = "Support Program"
        verbose_name_plural = "Support Programs"
    
    def __str__(self):
        return self.title

class Announcement(models.Model):
    """Announcements for all users"""
    title = models.CharField(max_length=200)
    content = models.TextField()
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='announcements')
    date_posted = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    priority = models.CharField(max_length=10, choices=[
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('urgent', 'Urgent'),
    ], default='medium')
    
    class Meta:
        ordering = ['-date_posted']
        verbose_name = "Announcement"
        verbose_name_plural = "Announcements"
    
    def __str__(self):
        return self.title 