const STORAGE_KEY = 'autosoft_hw_demo_users';
const SESSION_KEY = 'autosoft_logged_in_user';

const btnLoginMode = document.getElementById('btn-mode-login');
const btnSignupMode = document.getElementById('btn-mode-signup');

const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

const formTitle = document.getElementById('form-title');
const formSubtitle = document.getElementById('form-subtitle');
const statusMsg = document.getElementById('status-msg');

function setStatus(message, type = '') {
  statusMsg.textContent = message;
  statusMsg.className = 'status-msg ' + type;
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function switchMode(mode) {
  const isLogin = mode === 'login';

  btnLoginMode.classList.toggle('active', isLogin);
  btnSignupMode.classList.toggle('active', !isLogin);

  btnLoginMode.setAttribute('aria-selected', String(isLogin));
  btnSignupMode.setAttribute('aria-selected', String(!isLogin));

  loginForm.classList.toggle('active', isLogin);
  signupForm.classList.toggle('active', !isLogin);

  formTitle.textContent = isLogin ? 'Welcome Back' : 'Create Account';

  formSubtitle.textContent = isLogin
    ? 'Login to continue your internship journey.'
    : 'Sign up to start building your homework project.';

  setStatus('');
}

btnLoginMode.addEventListener('click', () => switchMode('login'));
btnSignupMode.addEventListener('click', () => switchMode('signup'));

// Show / Hide Password
document.querySelectorAll('.toggle-pass').forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.target);

    if (!input) return;

    const isHidden = input.type === 'password';

    input.type = isHidden ? 'text' : 'password';
    button.textContent = isHidden ? 'Hide' : 'Show';
    button.setAttribute(
      'aria-label',
      isHidden ? 'Hide password' : 'Show password'
    );
  });
});

// Forgot Password
document.getElementById('forgot-link').addEventListener('click', event => {
  event.preventDefault();

  setStatus(
    'Password recovery is not available in demo mode.',
    'err'
  );
});

// Signup
signupForm.addEventListener('submit', event => {
  event.preventDefault();

  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;

  if (!name || !email || !password || !confirm) {
    return setStatus('Please fill all required fields.', 'err');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return setStatus('Enter a valid email address.', 'err');
  }

  if (password.length < 6) {
    return setStatus('Password must contain at least 6 characters.', 'err');
  }

  if (password !== confirm) {
    return setStatus('Passwords do not match.', 'err');
  }

  const users = getUsers();

  if (users.some(user => user.email === email)) {
    return setStatus('Email already registered. Please login.', 'err');
  }

  users.push({
    name,
    email,
    password,
    createdAt: new Date().toISOString()
  });

  try {
    saveUsers(users);
  } catch {
    return setStatus('Unable to save account in this browser.', 'err');
  }

  signupForm.reset();
  switchMode('login');

  document.getElementById('login-email').value = email;

  setStatus(`Account created successfully! Welcome, ${name}.`, 'ok');
});

// Login
loginForm.addEventListener('submit', event => {
  event.preventDefault();

  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const remember = document.getElementById('remember-me').checked;

  if (!email || !password) {
    return setStatus('Enter both email and password.', 'err');
  }

  const users = getUsers();

  const user = users.find(
    user => user.email === email && user.password === password
  );

  if (!user) {
    return setStatus('Invalid email or password.', 'err');
  }

  try {
    if (remember) {
      localStorage.setItem(SESSION_KEY, user.email);
    } else {
      sessionStorage.setItem(SESSION_KEY, user.email);
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    return setStatus('Unable to save login session.', 'err');
  }

  setStatus(`Login successful! Welcome, ${user.name}.`, 'ok');
});