document.getElementById('signUpForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const user = {
        userName: name,
        email: email,
        password: password
    };

    const msgElement = document.getElementById('msg');

    try {
        const res = await fetch('http://localhost:8081/users/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(user)
        });

        const data = await res.json();

        if (data.status === "success") {
            // Use localStorage to automatically log the user in
            localStorage.setItem('userEmail', email);

            msgElement.style.color = "#2ecc40";
            msgElement.innerText = data.message;
            // Redirect to the home page after a successful registration
            setTimeout(() => { window.location.href = "index.html"; }, 1200);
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
