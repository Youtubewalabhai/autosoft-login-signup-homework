const STORAGE_KEY = 'autosoft_hw_demo_users';

const btnLoginMode = document.getElementById('btn-mode-login');
const btnSignupMode = document.getElementById('btn-mode-signup');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const formTitle = document.getElementById('form-title');
const formSubtitle = document.getElementById('form-subtitle');
const statusMsg = document.getElementById('status-msg');

function setStatus(text, type = '') {
  statusMsg.textContent = text;
  statusMsg.className = 'status-msg' + (type ? ' ' + type : '');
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

btnLoginMode.addEventListener('click', () => switchMode('login'));
btnSignupMode.addEventListener('click', () => switchMode('signup'));

document.querySelectorAll('.toggle-pass').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    btn.textContent = isHidden ? 'Hide' : 'Show';
  });
});

document.getElementById('forgot-link').addEventListener('click', (e) => {
  e.preventDefault();
  setStatus('Demo mode: Sign up with a new account or check your saved email.', 'ok');
});

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;

  if (!name || !email || !password) {
    return setStatus('Please fill all required fields.', 'err');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return setStatus('Please enter a valid email address.', 'err');
  }
  if (password.length < 6) {
    return setStatus('Password must be at least 6 characters.', 'err');
  }
  if (password !== confirm) {
    return setStatus('Passwords do not match.', 'err');
  }

  const users = getUsers();
  if (users.some((u) => u.email === email)) {
    return setStatus('Account already exists with this email. Try logging in.', 'err');
  }

  users.push({ name, email, password, createdAt: new Date().toISOString() });
  saveUsers(users);
  signupForm.reset();
  switchMode('login');
  document.getElementById('login-email').value = email;
  setStatus(`Account created for ${name}! Please login now.`, 'ok');
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;

  if (!email || !password) {
    return setStatus('Enter both email and password.', 'err');
  }

  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return setStatus('Invalid email or password. Sign up first if you are new.', 'err');
  }

  setStatus(`Login successful! Welcome, ${user.name}.`, 'ok');
});
