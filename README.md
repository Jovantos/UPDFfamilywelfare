# UPDF Family Welfare Portal

A comprehensive web-based system for managing family welfare services for UPDF (Uganda People's Defence Force) military personnel and their families.

## Features

### 🔐 Authentication System
- **User Registration**: Spouses of military personnel can create accounts with detailed information
- **User Login**: Secure login system with email and password
- **User Profiles**: Store user information including spouse's military rank and unit

### 📋 Aid Request Management
- **Submit Requests**: Users can submit various types of aid requests
- **Request Types**: Education, Healthcare, Housing, Emergency Relief, and Other
- **Urgency Levels**: Low, Medium, High, and Critical
- **Request Tracking**: Users can view their submitted requests and their status
- **Amount Specification**: Optional amount specification in UGX

### 🏥 Support Programs
- **Education Support**: Financial assistance for children's education
- **Healthcare Support**: Medical assistance and healthcare coverage
- **Housing Assistance**: Support for housing and accommodation needs
- **Emergency Relief**: Immediate assistance for emergency situations

### 📢 Announcements System
- **Public Announcements**: Administrators can post updates and announcements
- **User View**: All users can view posted announcements
- **Real-time Updates**: Latest announcements appear at the top

### 👨‍💼 Admin Dashboard
- **Request Management**: Admins can view all submitted aid requests
- **Approval System**: Approve or reject pending requests
- **User Management**: View registered users and their information
- **Statistics**: Overview of total users, requests, and pending items

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with responsive design
- **JavaScript**: Client-side functionality and data management
- **Local Storage**: Data persistence in browser

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Getting Started

### Prerequisites
- A modern web browser
- No additional software installation required

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. The system is ready to use!

### First Time Setup
1. **Create Admin Account**: 
   - Register a new account
   - To make it an admin account, you can manually edit the user role in browser's developer tools or add this line to the console:
   ```javascript
   localStorage.setItem('adminUser', JSON.stringify({email: 'admin@updf.mil.ug', role: 'admin'}));
   ```

2. **Test the System**:
   - Register a regular user account
   - Login and explore the features
   - Submit aid requests
   - View support programs
   - Check announcements

## User Guide

### For Regular Users (Military Spouses)

#### Registration
1. Click "Register" tab on the login page
2. Fill in all required information:
   - Full Name
   - Email Address
   - Phone Number
   - Spouse's Military Rank
   - Military Unit
   - Password and Confirm Password
3. Click "Create Account"

#### Submitting Aid Requests
1. Login to your account
2. Navigate to "Aid Request" section
3. Fill in the request form:
   - Select aid type (Education, Healthcare, Housing, Emergency, Other)
   - Choose urgency level
   - Provide detailed description
   - Specify amount if applicable
4. Click "Submit Request"

#### Viewing Support Programs
1. Navigate to "Support Programs" section
2. Browse available programs
3. Contact the relevant department using provided contact information

#### Checking Announcements
1. Navigate to "Announcements" section
2. View latest updates and news from administrators

### For Administrators

#### Managing Requests
1. Login with admin account
2. Navigate to "Admin" section
3. View all submitted aid requests
4. Click "Approve" or "Reject" for pending requests

#### Posting Announcements
1. Navigate to "Announcements" section
2. Fill in the announcement form:
   - Title
   - Content
3. Click "Post Announcement"

#### Viewing Statistics
1. Navigate to "Admin" section
2. View dashboard statistics:
   - Total registered users
   - Total aid requests
   - Pending requests count

## Data Storage

The system uses browser's Local Storage to persist data:
- **Users**: Registered user accounts
- **Aid Requests**: All submitted aid requests
- **Announcements**: Posted announcements
- **Support Programs**: Available welfare programs

## Security Features

- **Password Validation**: Ensures password confirmation matches
- **Email Validation**: Prevents duplicate email registrations
- **Role-based Access**: Admin features only accessible to admin users
- **Session Management**: Automatic logout and session handling

## Customization

### Adding New Support Programs
Edit the `supportPrograms` array in `script.js` to add new programs:

```javascript
{
    id: 5,
    title: "New Program Name",
    description: "Program description",
    category: "Category",
    eligibility: "Eligibility criteria",
    contact: "contact@updf.mil.ug"
}
```

### Modifying Military Ranks
Edit the rank options in the registration form in `index.html`:

```html
<option value="New Rank">New Rank</option>
```

## Troubleshooting

### Common Issues

1. **Data Not Saving**: Ensure browser supports Local Storage
2. **Login Issues**: Clear browser cache and try again
3. **Admin Access**: Check if user role is set to 'admin'

### Browser Console Commands

To reset all data:
```javascript
localStorage.clear();
location.reload();
```

To create an admin user:
```javascript
let users = JSON.parse(localStorage.getItem('users')) || [];
users.push({
    id: Date.now(),
    name: "Admin User",
    email: "admin@updf.mil.ug",
    password: "admin123",
    role: "admin",
    dateRegistered: new Date().toISOString()
});
localStorage.setItem('users', JSON.stringify(users));
```

## Future Enhancements

- Database integration for better data management
- Email notifications for request status updates
- File upload functionality for supporting documents
- Advanced reporting and analytics
- Mobile app development
- Multi-language support

## Support

For technical support or questions about the UPDF Family Welfare Portal, please contact the IT department at `it@updf.mil.ug`

---

**Note**: This is an internal system for UPDF family welfare management. All data is stored locally in the browser and should be backed up regularly for production use. 