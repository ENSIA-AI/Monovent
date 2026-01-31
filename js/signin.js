document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('loginForm');

    if (!form) return;

    form.addEventListener('submit', function (e) {
        const email = form.querySelector('input[name="email"]');
        const password = form.querySelector('input[name="password"]');

        let valid = true;

        if (!email.value.trim()) {
            alert("Email is required");
            valid = false;
        }

        if (!password.value.trim()) {
            alert("Password is required");
            valid = false;
        }

        if (!valid) {
           // e.preventDefault();
        }
        // else → form submits to PHP normally
    });
});
