document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // ইনপুট ভ্যালু নেওয়া
        const usernameInput = document.getElementById('username').value;
        const passwordInput = document.getElementById('password').value;

        // ডিফল্ট ক্রেডেনশিয়াল চেক
        const defaultAdmin = 'admin';
        const defaultPass = 'admin123';

        if (usernameInput === defaultAdmin && passwordInput === defaultPass) {
            // সফল লগইন হলে মেইন পেজে নিয়ে যাবে
            alert('Login Successful!');
            // বাস্তব প্রজেক্টে এখানে রিডাইরেক্ট হবে:
            // window.location.href = 'dashboard.html';
        } else {
            alert('Invalid Username or Password. Please use the demo credentials provided below.');
        }
    });
});