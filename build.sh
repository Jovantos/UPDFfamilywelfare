#!/bin/bash

# Build script for UPDF Family Welfare Portal

echo "Building UPDF Family Welfare Portal..."

# Install dependencies
pip install -r requirements.txt

# Run database migrations
python manage.py makemigrations
python manage.py migrate

# Collect static files
python manage.py collectstatic --noinput

# Create superuser if not exists
echo "Creating superuser..."
python manage.py shell -c "
from django.contrib.auth.models import User
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@updf.mil.ug', 'admin123')
    print('Superuser created: admin/admin123')
else:
    print('Superuser already exists')
"

# Load initial data
echo "Loading initial data..."
python manage.py shell -c "
from welfare.models import MilitaryRank, SupportProgram

# Create military ranks
ranks = [
    ('Private', 'Pvt', 1),
    ('Corporal', 'Cpl', 2),
    ('Sergeant', 'Sgt', 3),
    ('Staff Sergeant', 'SSgt', 4),
    ('Lieutenant', 'Lt', 5),
    ('Captain', 'Capt', 6),
    ('Major', 'Maj', 7),
    ('Colonel', 'Col', 8),
    ('Brigadier', 'Brig', 9),
    ('General', 'Gen', 10),
]

for name, abbr, order in ranks:
    MilitaryRank.objects.get_or_create(name=name, defaults={'abbreviation': abbr, 'order': order})

# Create support programs
programs = [
    {
        'title': 'Education Support Program',
        'description': 'Financial assistance for children\'s education including school fees, books, and uniforms.',
        'category': 'education',
        'eligibility': 'All military families with school-age children',
        'contact_email': 'education@updf.mil.ug',
        'contact_phone': '+256-XXX-XXXXXX'
    },
    {
        'title': 'Healthcare Support Program',
        'description': 'Medical assistance and healthcare coverage for military family members.',
        'category': 'healthcare',
        'eligibility': 'All military family members',
        'contact_email': 'health@updf.mil.ug',
        'contact_phone': '+256-XXX-XXXXXX'
    },
    {
        'title': 'Housing Assistance Program',
        'description': 'Support for housing and accommodation needs for military families.',
        'category': 'housing',
        'eligibility': 'Active duty personnel families',
        'contact_email': 'housing@updf.mil.ug',
        'contact_phone': '+256-XXX-XXXXXX'
    },
    {
        'title': 'Emergency Relief Program',
        'description': 'Immediate assistance for emergency situations and crisis support.',
        'category': 'emergency',
        'eligibility': 'All military families in emergency situations',
        'contact_email': 'emergency@updf.mil.ug',
        'contact_phone': '+256-XXX-XXXXXX'
    }
]

for program_data in programs:
    SupportProgram.objects.get_or_create(title=program_data['title'], defaults=program_data)

print('Initial data loaded successfully')
"

echo "Build completed successfully!"
echo "Run 'python manage.py runserver' to start the development server" 