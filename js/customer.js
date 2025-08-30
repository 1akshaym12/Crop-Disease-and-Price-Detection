// JavaScript for customer login page

document.addEventListener('DOMContentLoaded', function() {
    const customerLoginForm = document.getElementById('customerLoginForm');

    if (customerLoginForm) {
        customerLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('customerUsername').value;
            const password = document.getElementById('customerPassword').value;
            
            // In a real application, you would send these credentials to a server for validation
            // For demo purposes, we'll use a simple check
            if (username && password) {
                // Redirect to customer dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Please enter both username and password.');
            }
        });
    }
});