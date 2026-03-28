/* --- Sidebar Logic (Index Page) --- */
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
        sidebar.style.left = sidebar.style.left === "0px" ? "-260px" : "0px";
    }
}

/* --- Universal Form Logic --- */
document.addEventListener('DOMContentLoaded', () => {
    // Select elements for both Login and Signup forms
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    const emailInput = document.getElementById('userEmail');
    const emailError = document.getElementById('emailError');
    const passInput = document.getElementById('userPassword');
    const showPassBtn = document.getElementById('showPass');
    
    // Signup specific elements
    const fullNameInput = document.getElementById('fullName');
    const nameError = document.getElementById('nameError');
    const confirmPassInput = document.getElementById('confirmPassword');
    const confirmPassError = document.getElementById('confirmPassError');

    // 1. Live Email Validation (Works for both forms)
    if (emailInput && emailError) {
        emailInput.addEventListener('input', () => {
            const emailValue = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailValue === "") {
                emailError.textContent = "";
                emailInput.classList.remove('invalid', 'valid');
            } else if (!emailPattern.test(emailValue)) {
                emailError.textContent = "Please enter a valid email.";
                emailInput.classList.add('invalid');
                emailInput.classList.remove('valid');
            } else {
                emailError.textContent = "";
                emailInput.classList.add('valid');
                emailInput.classList.remove('invalid');
            }
        });
    }

    // 2. Live Password Match Validation (Signup only)
    if (confirmPassInput && passInput) {
        const validateMatch = () => {
            if (confirmPassInput.value === "") {
                confirmPassError.textContent = "";
                confirmPassInput.classList.remove('invalid', 'valid');
            } else if (confirmPassInput.value !== passInput.value) {
                confirmPassError.textContent = "Passwords do not match.";
                confirmPassInput.classList.add('invalid');
                confirmPassInput.classList.remove('valid');
            } else {
                confirmPassError.textContent = "";
                confirmPassInput.classList.add('valid');
                confirmPassInput.classList.remove('invalid');
            }
        };
        confirmPassInput.addEventListener('input', validateMatch);
        passInput.addEventListener('input', validateMatch);
    }

    // 3. Password Visibility Toggle
    if (showPassBtn && passInput) {
        showPassBtn.addEventListener('click', function() {
            const isPassword = passInput.type === 'password';
            passInput.type = isPassword ? 'text' : 'password';
            
            // If signup page has confirm field, toggle that too
            if (confirmPassInput) confirmPassInput.type = passInput.type;
            
            this.textContent = isPassword ? '🙈' : '👁️';
        });
    }

    // 4. Login Form Submission
    // Inside the loginForm submission:
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            // If valid, don't preventDefault, let it submit to Flask!
            if (!(emailInput.classList.contains('valid') && passInput.value.length > 0)) {
            e.preventDefault();
            alert("Please fill in all fields correctly.");
            }
        });
    }

    // 5. Signup Form Submission
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isEmailValid = emailInput.classList.contains('valid');
            const isPassMatch = confirmPassInput.value === passInput.value;
            const isNameFilled = fullNameInput.value.trim().length > 0;

            if (isEmailValid && isPassMatch && isNameFilled) {
                alert("Welcome to the family! Account created.");
                window.location.href = "index.html";
            } else {
                if (!isNameFilled) nameError.textContent = "Name is required.";
                alert("Please correct the errors before continuing.");
            }
        });
    }
});