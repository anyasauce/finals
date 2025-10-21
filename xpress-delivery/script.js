document.getElementById("trackBtn").addEventListener("click", () => {
    const orderId = document.getElementById("orderId").value.trim();
    const status = document.getElementById("status");

    if (!orderId) {
        status.textContent = "Please enter an Order ID.";
        status.style.color = "red";
        return;
    }

    const stages = ["Order Received", "Processing", "Out for Delivery", "Delivered"];
    const randomStage = stages[Math.floor(Math.random() * stages.length)];

    status.textContent = `Order ${orderId}: ${randomStage}`;
    status.style.color = "#333";
});
