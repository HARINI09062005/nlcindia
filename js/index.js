/**
 * Simple Login Handling
 */
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorBox = document.getElementById('loginError');
    const successBox = document.getElementById('loginSuccess');
    const showPasswordCheckbox = document.getElementById('showPassword');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            errorBox.textContent = 'Please enter both username and password.';
            successBox.textContent = '';
            return;
        }

        // Call your backend to validate credentials
        authenticate(username, password);
    });

    showPasswordCheckbox.addEventListener('change', () => {
        passwordInput.type = showPasswordCheckbox.checked ? 'text' : 'password';
    });
    async function authenticate(username, password) {
        errorBox.textContent = '';
        successBox.textContent = '';

        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            if (res.ok) {
                successBox.textContent = 'Login successful.';
                sessionStorage.setItem('cm_logged_in', 'true');
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 600);
            } else {
                const msg = res.status === 401 ? 'Invalid credentials.' : 'Login failed. Try again.';
                errorBox.textContent = msg;
            }
        } catch (err) {
            console.error('Login error', err);
            errorBox.textContent = 'Network error. Please try again.';
        }
    }
});
