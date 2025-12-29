// Toggle password visibility
const togglePassword = document.getElementById('togglePassword');
const passwordField = document.getElementById('password');

togglePassword.addEventListener('click', function() {
    const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordField.setAttribute('type', type);
    
    // Optional: Change icon
    this.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
});

// Form validation
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail() {
    const email = emailInput.value.trim();
    
    if (!email) {
        showError(emailInput, emailError, 'Email is required');
        return false;
    } else if (!emailRegex.test(email)) {
        showError(emailInput, emailError, 'Please enter a valid email');
        return false;
    } else {
        clearError(emailInput, emailError);
        return true;
    }
}

function validatePassword() {
    const password = passwordInput.value;
    
    if (!password) {
        showError(passwordInput, passwordError, 'Password is required');
        return false;
    } else if (password.length < 6) {
        showError(passwordInput, passwordError, 'Password must be at least 6 characters');
        return false;
    } else {
        clearError(passwordInput, passwordError);
        return true;
    }
}

function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearError(input, errorElement) {
    input.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// Real-time validation
emailInput.addEventListener('blur', validateEmail);
passwordInput.addEventListener('blur', validatePassword);

// Clear error on input
emailInput.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        clearError(this, emailError);
    }
});

passwordInput.addEventListener('input', function() {
    if (this.classList.contains('error')) {
        clearError(this, passwordError);
    }
});

// Form submit
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    
    if (isEmailValid && isPasswordValid) {
        // Here you would normally send data to server
        const email = emailInput.value;
        const rememberMe = document.getElementById('remember').checked;
        
        console.log('Login attempt:', {
            email: email,
            rememberMe: rememberMe,
            timestamp: new Date().toISOString()
        });
        
        // Show success feedback
        showSuccessMessage();
        
        // Reset form after 2 seconds
        setTimeout(() => {
            form.reset();
            hideSuccessMessage();
        }, 2000);
    }
});

function showSuccessMessage() {
    // Add success state to button
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.textContent = '✓ Login Successful';
    loginBtn.style.background = 'linear-gradient(135deg, #39ff14 0%, #00ff88 100%)';
    loginBtn.style.color = '#000';
    loginBtn.disabled = true;
}

function hideSuccessMessage() {
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.textContent = 'Sign In';
    loginBtn.style.background = '';
    loginBtn.style.color = '';
    loginBtn.disabled = false;
}

// Social login buttons
const socialButtons = document.querySelectorAll('.social-btn');

socialButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const provider = this.classList[1]; // Gets 'google-btn', 'github-btn', etc.
        console.log('Social login attempt with:', provider);
        
        // Add ripple effect
        addRippleEffect(e, this);
    });
});

// Ripple effect for social buttons
function addRippleEffect(event, element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // Enter on email field moves to password
    if (e.key === 'Enter' && document.activeElement === emailInput) {
        e.preventDefault();
        passwordInput.focus();
    }
    // Enter on password field submits form
    else if (e.key === 'Enter' && document.activeElement === passwordInput) {
        e.preventDefault();
        form.dispatchEvent(new Event('submit'));
    }
});

// Forgot password link
document.querySelector('.forgot-password').addEventListener('click', function(e) {
    e.preventDefault();
    console.log('Forgot password clicked');
    alert('Password recovery feature would be implemented here');
});

// Signup link
document.querySelector('.signup-link a').addEventListener('click', function(e) {
    e.preventDefault();
    console.log('Signup clicked');
    alert('Sign up page would be implemented here');
});

// Log when page loads
console.log('Professional Neon Login Form Loaded');
