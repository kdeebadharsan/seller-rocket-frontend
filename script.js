document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop page refresh

    // Clear previous errors
    document.getElementById('emailError').innerText = "";
    document.getElementById('phoneError').innerText = "";

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const platform = document.getElementById('platform').value;
    const message = document.getElementById('message').value;

    let isValid = true;

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('emailError').innerText = "Please enter a valid email.";
        isValid = false;
    }

    // Phone Validation (10 digits)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById('phoneError').innerText = "Phone must be exactly 10 digits.";
        isValid = false;
    }

    if (isValid) {
        // This is where you will eventually call your Backend API
        const payload = { name, email, phone, platform, message };
        console.log("Form Data Ready for API:", payload);

        alert("Success! Data is valid and ready to be sent to the backend.");
        // this.reset(); // Optionally clear the form
    }
});