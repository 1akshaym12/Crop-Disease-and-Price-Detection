// JavaScript for admin login page

document.addEventListener('DOMContentLoaded', function() {
    const adminLoginForm = document.getElementById('adminLoginForm');

    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;
            
            // In a real application, you would send these credentials to a server for validation
            // For demo purposes, we'll use a simple check
            if (username === 'admin' && password === 'password') {
                // Redirect to admin dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid credentials. For demo, use: admin / password');
            }
        });
    }
});