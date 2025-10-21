document.getElementById("calculateBtn").addEventListener("click", () => {
    const income = parseFloat(document.getElementById("income").value);
    const expense = parseFloat(document.getElementById("expense").value);
    const result = document.getElementById("result");

    if (isNaN(income) || isNaN(expense)) {
        result.textContent = "Please enter valid numbers.";
        result.style.color = "red";
        return;
    }

    const profit = income - expense;
    result.textContent = `Your Profit is ₱${profit.toFixed(2)}`;
    result.style.color = profit >= 0 ? "green" : "red";
});
