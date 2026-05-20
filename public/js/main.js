// main.js - Core logic for frontend

const API_URL = 'http://localhost:5000/api';

// Check auth state on load
document.addEventListener('DOMContentLoaded', () => {
    checkAuthState();
});

function checkAuthState() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    const navLogin = document.getElementById('nav-login-btn');
    const navSignup = document.getElementById('nav-signup-btn');
    const navDashboard = document.getElementById('nav-dashboard-btn');
    const navLogout = document.getElementById('nav-logout-btn');

    if (token && user) {
        if(navLogin) navLogin.classList.add('hidden');
        if(navSignup) navSignup.classList.add('hidden');
        if(navDashboard) {
            navDashboard.classList.remove('hidden');
            // Route to correct dashboard based on role
            navDashboard.href = user.role === 'admin' ? '/admin.html' : '/dashboard.html';
        }
        if(navLogout) navLogout.classList.remove('hidden');
    } else {
        if(navLogin) navLogin.classList.remove('hidden');
        if(navSignup) navSignup.classList.remove('hidden');
        if(navDashboard) navDashboard.classList.add('hidden');
        if(navLogout) navLogout.classList.add('hidden');
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
}

// Utility to show alerts
function showAlert(message, type = 'success') {
    // create alert div
    const alertDiv = document.createElement('div');
    alertDiv.className = `fixed top-4 right-4 px-6 py-3 rounded shadow-lg z-50 text-white ${type === 'success' ? 'bg-green-600' : 'bg-red-600'}`;
    alertDiv.innerText = message;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Form logic wrapper
async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    
    const defaultHeaders = {
        'Content-Type': 'application/json'
    };

    if (token) {
        defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    // if formData, don't set Content-Type
    if (options.body instanceof FormData) {
        delete defaultHeaders['Content-Type'];
    }

    const config = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers
        }
    };

    try {
        const response = await fetch(`${API_URL}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        
        return data;
    } catch (error) {
        showAlert(error.message, 'error');
        throw error;
    }
}
