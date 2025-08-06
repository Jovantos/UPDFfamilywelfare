// Global variables
let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let aidRequests = JSON.parse(localStorage.getItem('aidRequests')) || [];
let announcements = JSON.parse(localStorage.getItem('announcements')) || [];
let supportPrograms = JSON.parse(localStorage.getItem('supportPrograms')) || [
    {
        id: 1,
        title: "Education Support",
        description: "Financial assistance for children's education including school fees, books, and uniforms.",
        category: "Education",
        eligibility: "Children of military personnel",
        contact: "education@updf.mil.ug"
    },
    {
        id: 2,
        title: "Healthcare Support",
        description: "Medical assistance and healthcare coverage for family members.",
        category: "Healthcare",
        eligibility: "All military family members",
        contact: "health@updf.mil.ug"
    },
    {
        id: 3,
        title: "Housing Assistance",
        description: "Support for housing and accommodation needs.",
        category: "Housing",
        eligibility: "Active duty personnel families",
        contact: "housing@updf.mil.ug"
    },
    {
        id: 4,
        title: "Emergency Relief",
        description: "Immediate assistance for emergency situations and disasters.",
        category: "Emergency",
        eligibility: "All military families",
        contact: "emergency@updf.mil.ug"
    }
];

// Initialize data if empty
if (supportPrograms.length === 0) {
    localStorage.setItem('supportPrograms', JSON.stringify(supportPrograms));
}

// Tab switching functions
function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Authentication functions
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showDashboard();
        alert('Login successful! Welcome back, ' + user.name);
    } else {
        alert('Invalid email or password. Please try again.');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value;
    const spouseRank = document.getElementById('regSpouseRank').value;
    const unit = document.getElementById('regUnit').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    
    // Validation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        spouseRank,
        unit,
        password,
        role: 'user',
        dateRegistered: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert('Registration successful! You can now login.');
    showLogin();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showLoginPage();
}

// Navigation functions
function showLoginPage() {
    document.body.className = 'login-page';
    document.body.innerHTML = `
        <div class="container">
            <div class="header">
                <div class="logo">
                    <h1>UPDF</h1>
                    <p>Family Welfare Portal</p>
                </div>
            </div>
            
            <div class="auth-container">
                <div class="auth-tabs">
                    <button class="tab-btn active" onclick="showLogin()">Login</button>
                    <button class="tab-btn" onclick="showRegister()">Register</button>
                </div>
                
                <!-- Login Form -->
                <div id="loginForm" class="auth-form">
                    <h2>Welcome Back</h2>
                    <p>Login to access your welfare services</p>
                    
                    <form onsubmit="handleLogin(event)">
                        <div class="form-group">
                            <label for="loginEmail">Email Address</label>
                            <input type="email" id="loginEmail" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="loginPassword">Password</label>
                            <input type="password" id="loginPassword" required>
                        </div>
                        
                        <button type="submit" class="btn-primary">Login</button>
                    </form>
                    
                    <div class="form-footer">
                        <p>Don't have an account? <a href="#" onclick="showRegister()">Register here</a></p>
                    </div>
                </div>
                
                <!-- Registration Form -->
                <div id="registerForm" class="auth-form" style="display: none;">
                    <h2>Create Account</h2>
                    <p>Join the UPDF Family Welfare Portal</p>
                    
                    <form onsubmit="handleRegister(event)">
                        <div class="form-group">
                            <label for="regName">Full Name</label>
                            <input type="text" id="regName" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="regEmail">Email Address</label>
                            <input type="email" id="regEmail" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="regPhone">Phone Number</label>
                            <input type="tel" id="regPhone" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="regSpouseRank">Spouse's Military Rank</label>
                            <select id="regSpouseRank" required>
                                <option value="">Select Rank</option>
                                <option value="Private">Private</option>
                                <option value="Corporal">Corporal</option>
                                <option value="Sergeant">Sergeant</option>
                                <option value="Staff Sergeant">Staff Sergeant</option>
                                <option value="Lieutenant">Lieutenant</option>
                                <option value="Captain">Captain</option>
                                <option value="Major">Major</option>
                                <option value="Colonel">Colonel</option>
                                <option value="Brigadier">Brigadier</option>
                                <option value="General">General</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="regUnit">Military Unit</label>
                            <input type="text" id="regUnit" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="regPassword">Password</label>
                            <input type="password" id="regPassword" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="regConfirmPassword">Confirm Password</label>
                            <input type="password" id="regConfirmPassword" required>
                        </div>
                        
                        <button type="submit" class="btn-primary">Create Account</button>
                    </form>
                    
                    <div class="form-footer">
                        <p>Already have an account? <a href="#" onclick="showLogin()">Login here</a></p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function showDashboard() {
    document.body.className = 'dashboard';
    document.body.innerHTML = `
        <nav class="navbar">
            <div class="navbar-content">
                <div class="navbar-brand">
                    <div class="logo-icon">🛡️</div>
                    <h1>UPDF Family Welfare Portal</h1>
                </div>
                
                <ul class="navbar-nav">
                    <li><a href="#" onclick="showHome()" class="active">🏠 Home</a></li>
                    <li><a href="#" onclick="showAidRequest()">📋 Aid Request</a></li>
                    <li><a href="#" onclick="showSupportPrograms()">🏥 Support Programs</a></li>
                    <li><a href="#" onclick="showAnnouncements()">📢 Announcements</a></li>
                    ${currentUser.role === 'admin' ? '<li><a href="#" onclick="showAdminDashboard()">👨‍💼 Admin</a></li>' : ''}
                </ul>
                
                <div class="navbar-right">
                    <div class="user-info">
                        <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                        <span class="user-name">${currentUser.name}</span>
                    </div>
                    <button class="logout-btn" onclick="logout()">Logout</button>
                </div>
            </div>
        </nav>
        
        <div class="main-content">
            <div class="section">
                <h2>Welcome, ${currentUser.name}! 👋</h2>
                <p>Welcome to the UPDF Family Welfare Portal. Here you can access various welfare services and support programs.</p>
                
                <div class="grid">
                    <div class="card">
                        <h3>📋 Quick Actions</h3>
                        <p>Submit a new aid request or view your existing requests.</p>
                        <button class="btn-primary" onclick="showAidRequest()">Submit Aid Request</button>
                    </div>
                    
                    <div class="card">
                        <h3>🏥 Support Programs</h3>
                        <p>Explore available welfare support programs.</p>
                        <button class="btn-primary" onclick="showSupportPrograms()">View Programs</button>
                    </div>
                    
                    <div class="card">
                        <h3>📢 Announcements</h3>
                        <p>Stay updated with latest announcements and news.</p>
                        <button class="btn-primary" onclick="showAnnouncements()">View Announcements</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function showHome() {
    showDashboard();
}

function showAidRequest() {
    document.body.className = 'dashboard';
    document.body.innerHTML = `
        <nav class="navbar">
            <div class="navbar-content">
                <div class="navbar-brand">
                    <div class="logo-icon">🛡️</div>
                    <h1>UPDF Family Welfare Portal</h1>
                </div>
                
                <ul class="navbar-nav">
                    <li><a href="#" onclick="showHome()">🏠 Home</a></li>
                    <li><a href="#" onclick="showAidRequest()" class="active">📋 Aid Request</a></li>
                    <li><a href="#" onclick="showSupportPrograms()">🏥 Support Programs</a></li>
                    <li><a href="#" onclick="showAnnouncements()">📢 Announcements</a></li>
                    ${currentUser.role === 'admin' ? '<li><a href="#" onclick="showAdminDashboard()">👨‍💼 Admin</a></li>' : ''}
                </ul>
                
                <div class="navbar-right">
                    <div class="user-info">
                        <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                        <span class="user-name">${currentUser.name}</span>
                    </div>
                    <button class="logout-btn" onclick="logout()">Logout</button>
                </div>
            </div>
        </nav>
        
        <div class="main-content">
            <div class="section">
                <h2>Submit Aid Request</h2>
                <form onsubmit="submitAidRequest(event)">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="requestType">Type of Aid</label>
                            <select id="requestType" required>
                                <option value="">Select Aid Type</option>
                                <option value="Education">Education Support</option>
                                <option value="Healthcare">Healthcare Support</option>
                                <option value="Housing">Housing Assistance</option>
                                <option value="Emergency">Emergency Relief</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="urgency">Urgency Level</label>
                            <select id="urgency" required>
                                <option value="">Select Urgency</option>
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Critical">Critical</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="requestTitle">Request Title</label>
                        <input type="text" id="requestTitle" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="requestDescription">Detailed Description</label>
                        <textarea id="requestDescription" rows="5" required></textarea>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="amount">Amount Needed (UGX)</label>
                            <input type="number" id="amount" min="0">
                        </div>
                        
                        <div class="form-group">
                            <label for="contactPhone">Contact Phone</label>
                            <input type="tel" id="contactPhone" value="${currentUser.phone}" required>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn-primary">Submit Request</button>
                </form>
            </div>
            
            <div class="section">
                <h2>My Aid Requests</h2>
                <div id="myRequests">
                    ${renderMyRequests()}
                </div>
            </div>
        </div>
    `;
}

function showSupportPrograms() {
    document.body.className = 'dashboard';
    document.body.innerHTML = `
        <nav class="navbar">
            <div class="navbar-content">
                <div class="navbar-brand">
                    <div class="logo-icon">🛡️</div>
                    <h1>UPDF Family Welfare Portal</h1>
                </div>
                
                <ul class="navbar-nav">
                    <li><a href="#" onclick="showHome()">🏠 Home</a></li>
                    <li><a href="#" onclick="showAidRequest()">📋 Aid Request</a></li>
                    <li><a href="#" onclick="showSupportPrograms()" class="active">🏥 Support Programs</a></li>
                    <li><a href="#" onclick="showAnnouncements()">📢 Announcements</a></li>
                    ${currentUser.role === 'admin' ? '<li><a href="#" onclick="showAdminDashboard()">👨‍💼 Admin</a></li>' : ''}
                </ul>
                
                <div class="navbar-right">
                    <div class="user-info">
                        <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                        <span class="user-name">${currentUser.name}</span>
                    </div>
                    <button class="logout-btn" onclick="logout()">Logout</button>
                </div>
            </div>
        </nav>
        
        <div class="main-content">
            <div class="section">
                <h2>Available Support Programs</h2>
                <div class="grid">
                    ${supportPrograms.map(program => `
                        <div class="card">
                            <h3>${program.title}</h3>
                            <p><strong>Category:</strong> ${program.category}</p>
                            <p><strong>Description:</strong> ${program.description}</p>
                            <p><strong>Eligibility:</strong> ${program.eligibility}</p>
                            <p><strong>Contact:</strong> ${program.contact}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function showAnnouncements() {
    document.body.className = 'dashboard';
    document.body.innerHTML = `
        <nav class="navbar">
            <div class="navbar-content">
                <div class="navbar-brand">
                    <div class="logo-icon">🛡️</div>
                    <h1>UPDF Family Welfare Portal</h1>
                </div>
                
                <ul class="navbar-nav">
                    <li><a href="#" onclick="showHome()">🏠 Home</a></li>
                    <li><a href="#" onclick="showAidRequest()">📋 Aid Request</a></li>
                    <li><a href="#" onclick="showSupportPrograms()">🏥 Support Programs</a></li>
                    <li><a href="#" onclick="showAnnouncements()" class="active">📢 Announcements</a></li>
                    ${currentUser.role === 'admin' ? '<li><a href="#" onclick="showAdminDashboard()">👨‍💼 Admin</a></li>' : ''}
                </ul>
                
                <div class="navbar-right">
                    <div class="user-info">
                        <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                        <span class="user-name">${currentUser.name}</span>
                    </div>
                    <button class="logout-btn" onclick="logout()">Logout</button>
                </div>
            </div>
        </nav>
        
        <div class="main-content">
            <div class="section">
                <h2>Announcements & Updates</h2>
                ${currentUser.role === 'admin' ? `
                    <form onsubmit="addAnnouncement(event)" style="margin-bottom: 30px;">
                        <div class="form-group">
                            <label for="announcementTitle">Announcement Title</label>
                            <input type="text" id="announcementTitle" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="announcementContent">Content</label>
                            <textarea id="announcementContent" rows="4" required></textarea>
                        </div>
                        
                        <button type="submit" class="btn-primary">Post Announcement</button>
                    </form>
                ` : ''}
                
                <div id="announcementsList">
                    ${renderAnnouncements()}
                </div>
            </div>
        </div>
    `;
}

function showAdminDashboard() {
    if (currentUser.role !== 'admin') {
        alert('Access denied. Admin privileges required.');
        return;
    }
    
    document.body.className = 'dashboard';
    document.body.innerHTML = `
        <nav class="navbar">
            <div class="navbar-content">
                <div class="navbar-brand">
                    <div class="logo-icon">🛡️</div>
                    <h1>UPDF Family Welfare Portal - Admin</h1>
                </div>
                
                <ul class="navbar-nav">
                    <li><a href="#" onclick="showHome()">🏠 Home</a></li>
                    <li><a href="#" onclick="showAidRequest()">📋 Aid Request</a></li>
                    <li><a href="#" onclick="showSupportPrograms()">🏥 Support Programs</a></li>
                    <li><a href="#" onclick="showAnnouncements()">📢 Announcements</a></li>
                    <li><a href="#" onclick="showAdminDashboard()" class="active">👨‍💼 Admin</a></li>
                </ul>
                
                <div class="navbar-right">
                    <div class="user-info">
                        <div class="user-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
                        <span class="user-name">${currentUser.name}</span>
                    </div>
                    <button class="logout-btn" onclick="logout()">Logout</button>
                </div>
            </div>
        </nav>
        
        <div class="main-content">
            <div class="section">
                <h2>Admin Dashboard</h2>
                <div class="grid">
                    <div class="card">
                        <h3>Pending Requests</h3>
                        <p>${aidRequests.filter(r => r.status === 'Pending').length} requests pending approval</p>
                        <button class="btn-primary" onclick="showPendingRequests()">View All</button>
                    </div>
                    
                    <div class="card">
                        <h3>Total Users</h3>
                        <p>${users.length} registered users</p>
                    </div>
                    
                    <div class="card">
                        <h3>Total Requests</h3>
                        <p>${aidRequests.length} total aid requests</p>
                    </div>
                </div>
            </div>
            
            <div class="section">
                <h2>All Aid Requests</h2>
                <div id="allRequests">
                    ${renderAllRequests()}
                </div>
            </div>
        </div>
    `;
}

// Helper functions
function submitAidRequest(event) {
    event.preventDefault();
    
    const request = {
        id: Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        type: document.getElementById('requestType').value,
        urgency: document.getElementById('urgency').value,
        title: document.getElementById('requestTitle').value,
        description: document.getElementById('requestDescription').value,
        amount: document.getElementById('amount').value,
        contactPhone: document.getElementById('contactPhone').value,
        status: 'Pending',
        dateSubmitted: new Date().toISOString()
    };
    
    aidRequests.push(request);
    localStorage.setItem('aidRequests', JSON.stringify(aidRequests));
    
    alert('Aid request submitted successfully!');
    showAidRequest();
}

function renderMyRequests() {
    const myRequests = aidRequests.filter(r => r.userId === currentUser.id);
    
    if (myRequests.length === 0) {
        return '<p>No requests submitted yet.</p>';
    }
    
    return myRequests.map(request => `
        <div class="card">
            <h3>${request.title}</h3>
            <p><strong>Type:</strong> ${request.type}</p>
            <p><strong>Urgency:</strong> ${request.urgency}</p>
            <p><strong>Status:</strong> <span class="status-${request.status.toLowerCase()}">${request.status}</span></p>
            <p><strong>Submitted:</strong> ${new Date(request.dateSubmitted).toLocaleDateString()}</p>
            <p><strong>Description:</strong> ${request.description}</p>
            ${request.amount ? `<p><strong>Amount:</strong> UGX ${request.amount}</p>` : ''}
        </div>
    `).join('');
}

function renderAllRequests() {
    if (aidRequests.length === 0) {
        return '<p>No aid requests submitted yet.</p>';
    }
    
    return aidRequests.map(request => `
        <div class="card">
            <h3>${request.title}</h3>
            <p><strong>Submitted by:</strong> ${request.userName} (${request.userEmail})</p>
            <p><strong>Type:</strong> ${request.type}</p>
            <p><strong>Urgency:</strong> ${request.urgency}</p>
            <p><strong>Status:</strong> <span class="status-${request.status.toLowerCase()}">${request.status}</span></p>
            <p><strong>Submitted:</strong> ${new Date(request.dateSubmitted).toLocaleDateString()}</p>
            <p><strong>Description:</strong> ${request.description}</p>
            ${request.amount ? `<p><strong>Amount:</strong> UGX ${request.amount}</p>` : ''}
            
            ${request.status === 'Pending' ? `
                <div style="margin-top: 15px;">
                    <button class="btn-success" onclick="updateRequestStatus(${request.id}, 'Approved')">Approve</button>
                    <button class="btn-danger" onclick="updateRequestStatus(${request.id}, 'Rejected')">Reject</button>
                </div>
            ` : ''}
        </div>
    `).join('');
}

function updateRequestStatus(requestId, status) {
    const request = aidRequests.find(r => r.id === requestId);
    if (request) {
        request.status = status;
        request.dateProcessed = new Date().toISOString();
        localStorage.setItem('aidRequests', JSON.stringify(aidRequests));
        showAdminDashboard();
        alert(`Request ${status.toLowerCase()} successfully!`);
    }
}

function addAnnouncement(event) {
    event.preventDefault();
    
    const announcement = {
        id: Date.now(),
        title: document.getElementById('announcementTitle').value,
        content: document.getElementById('announcementContent').value,
        author: currentUser.name,
        datePosted: new Date().toISOString()
    };
    
    announcements.unshift(announcement);
    localStorage.setItem('announcements', JSON.stringify(announcements));
    
    alert('Announcement posted successfully!');
    showAnnouncements();
}

function renderAnnouncements() {
    if (announcements.length === 0) {
        return '<p>No announcements posted yet.</p>';
    }
    
    return announcements.map(announcement => `
        <div class="card">
            <h3>${announcement.title}</h3>
            <p><strong>Posted by:</strong> ${announcement.author}</p>
            <p><strong>Date:</strong> ${new Date(announcement.datePosted).toLocaleDateString()}</p>
            <p>${announcement.content}</p>
        </div>
    `).join('');
}

// Check if user is already logged in
window.onload = function() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
}; 