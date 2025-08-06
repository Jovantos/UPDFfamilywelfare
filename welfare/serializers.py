from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserProfile, AidRequest, SupportProgram, Announcement, MilitaryRank

class MilitaryRankSerializer(serializers.ModelSerializer):
    class Meta:
        model = MilitaryRank
        fields = '__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email', 'is_staff']

class UserProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    spouse_rank = MilitaryRankSerializer(read_only=True)
    
    class Meta:
        model = UserProfile
        fields = '__all__'

class AidRequestSerializer(serializers.ModelSerializer):
    user_name = serializers.ReadOnlyField(source='user.get_full_name')
    user_email = serializers.ReadOnlyField(source='user.email')
    
    class Meta:
        model = AidRequest
        fields = '__all__'
        read_only_fields = ['status', 'date_processed', 'processed_by']

class SupportProgramSerializer(serializers.ModelSerializer):
    class Meta:
        model = SupportProgram
        fields = '__all__'

class AnnouncementSerializer(serializers.ModelSerializer):
    author_name = serializers.ReadOnlyField(source='author.get_full_name')
    
    class Meta:
        model = Announcement
        fields = '__all__'
        read_only_fields = ['author', 'date_posted'] 