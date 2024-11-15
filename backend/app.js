

const registerButton = document.getElementById('register-button');
const usernameInput = document.getElementById('username-input');
const passwordInput = document.getElementById('password-input');

const loginButton = document.getElementById('login-button');
const usernameLoginInput = document.getElementById('username-login-input');
const passwordLoginInput = document.getElementById('password-login-input');

registerButton.addEventListener('click', async () => {
    console.log('registering');
    const response = await fetch('http:/127.0.0.1:4000/register', {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({
        username: usernameInput.value,
        password: passwordInput.value,
        }),
    });
    const data = await response.text();
    alert(data);
});

loginButton.addEventListener('click', async () => {
    console.log('logging in');
    const response = await fetch('http:/127.0.0.1:4000/login', {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify({
        username: usernameLoginInput.value,
        password: passwordLoginInput.value,
        }),
    });
    const data = await response.text();
    alert(data);
});
