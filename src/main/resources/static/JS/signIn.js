document.getElementById('signInForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const loginData = { email, password };
    const msgElement = document.getElementById('msg');

    try {
        const res = await fetch('http://localhost:8081/users/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(loginData)
        });

        const data = await res.json();

        if (data.status === "success") {
            // Use localStorage for a persistent session
            localStorage.setItem('userEmail', email);

            msgElement.style.color = "#2ecc40";
            msgElement.innerText = data.message;
            // Redirect to the home page after a successful login
            setTimeout(() => { window.location.href = "index.html"; }, 800);
        } else {
            msgElement.style.color = "red";
            msgElement.innerText = data.message;
        }
    } catch (err) {
        msgElement.style.color = "red";
        msgElement.innerText = "Server error! Try again.";
        console.error(err);
    }
});
