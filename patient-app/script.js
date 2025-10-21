document.getElementById("bookBtn").addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const confirmation = document.getElementById("confirmation");

    if (!name || !date) {
        confirmation.textContent = "Please fill in all fields.";
        confirmation.style.color = "red";
        return;
    }

    confirmation.textContent = `Appointment booked for ${name} on ${date}.`;
    confirmation.style.color = "green";
});