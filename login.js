import {users, storeUsers, loadUsers} from './users.js';

const loginForm = document.querySelector('.login-form');
const registerForm = document.querySelector('.registration-form');

document.querySelector('.register-span').addEventListener('click', function() {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
});

document.querySelector('.login-span').addEventListener('click', function() {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
});

loadUsers();

function handleLogin(event) {
    event.preventDefault();
    const username = loginForm.querySelector('input[name="username"]').value;
    const password = loginForm.querySelector('input[name="password"]').value;
    loadUsers();
    const user = users.find(user => user.username === username && user.password === password);
    if (user) {
        alert('Login successful!');
        window.location.href = 'shop.html';
    } else {
        alert('Invalid username or password. Please try again.');
    }
}

loginForm.querySelector('form').addEventListener('submit', handleLogin);

function handleRegistration(event) {
    event.preventDefault();
    const username = registerForm.querySelector('input[name="new_username"]').value;
    const email = registerForm.querySelector('input[name="new_email"]').value;
    const password = registerForm.querySelector('input[name="new_password"]').value;

    loadUsers();
    const existingUser = users.find(user => user.username === username || user.email === email);
    if (existingUser) {
        alert('Username or email already exists. Please choose a different one.');
    } else {
        users.push({ username, email, password });
        storeUsers();
        alert('Registration successful! You can now log in.');
        window.location.href = 'login.html';
    }
}

registerForm.querySelector('form').addEventListener('submit', handleRegistration);

