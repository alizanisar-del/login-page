document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loginToggle = document.getElementById('loginToggle');
    const signupToggle = document.getElementById('signupToggle');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const switchToLogin = document.getElementById('switchToLogin');
    const togglePasswordBtns = document.querySelectorAll('.toggle-password');
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');

    // Toggle between Login and Signup
    function showLogin() {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        loginToggle.classList.add('active');
        signupToggle.classList.remove('active');
        document.title = "Log In";
        clearErrors();
    }

    function showSignup() {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        signupToggle.classList.add('active');
        loginToggle.classList.remove('active');
        document.title = "Sign Up";
        clearErrors();
    }

    loginToggle.addEventListener('click', showLogin);
    signupToggle.addEventListener('click', showSignup);
    if (switchToLogin) switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        showLogin();
    });

    // Password Visibility Toggle
    togglePasswordBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            const eyeIcon = btn.querySelector('.eye-icon');
            const eyeOffIcon = btn.querySelector('.eye-off-icon');

            if (input.type === 'password') {
                input.type = 'text';
                eyeIcon.classList.add('hidden');
                eyeOffIcon.classList.remove('hidden');
            } else {
                input.type = 'password';
                eyeIcon.classList.remove('hidden');
                eyeOffIcon.classList.add('hidden');
            }
        });
    });

    // Form Validation Logic
    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validateInput(input) {
        const group = input.closest('.input-group');
        const value = input.value.trim();
        let isValid = true;

        // Reset state
        group.classList.remove('error', 'success');

        if (input.required && !value) {
            isValid = false;
        } else if (input.type === 'email' && !validateEmail(value)) {
            isValid = false;
        } else if (input.type === 'password' && value.length < 8 && input.id === 'signupPassword') {
            isValid = false; // Simple check for now
        }

        if (!isValid && value !== '') {
            group.classList.add('error');
        } else if (isValid && value !== '') {
            group.classList.add('success');
        }
    }

    // Real-time validation
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateInput(input));
        input.addEventListener('input', () => {
            if (input.closest('.input-group').classList.contains('error')) {
                validateInput(input);
            }
        });
    });

    function clearErrors() {
        document.querySelectorAll('.input-group').forEach(group => {
            group.classList.remove('error', 'success');
        });
        document.querySelectorAll('input').forEach(input => input.value = '');
    }

    // Form Submit Handling
    [loginForm, signupForm].forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Validate all inputs
            let isFormValid = true;
            form.querySelectorAll('input').forEach(input => {
                validateInput(input);
                if (input.closest('.input-group').classList.contains('error') || (input.required && !input.value.trim())) {
                    isFormValid = false;
                    if (input.required && !input.value.trim()) input.closest('.input-group').classList.add('error');
                }
            });

            if (isFormValid) {
                // Shake animation or success feedback could go here
                const btn = form.querySelector('.submit-btn');
                const originalText = btn.innerText;
                btn.innerText = 'Processing...';

                setTimeout(() => {
                    alert('Success! Form submitted.');
                    btn.innerText = originalText;
                    form.reset();
                    clearErrors();
                }, 1500);
            }
        });
    });
});
