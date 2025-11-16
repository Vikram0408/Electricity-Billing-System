function loadHistory() {
    const table = document.querySelector("#historyTable tbody");
    const history = JSON.parse(localStorage.getItem("billHistory") || "[]");

    table.innerHTML = "";

    history.forEach((bill, index) => {
        const row = `
        <tr>
            <td>${bill.name}</td>
            <td>${bill.units} kWh</td>
            <td>₹${bill.amount.toFixed(2)}</td>
            <td>${bill.date}</td>
            <td>
                <button class="action-btn" onclick="deleteBill(${index})">Delete</button>
            </td>
        </tr>`;

        table.innerHTML += row;
    });
}

function saveBillToHistory(bill) {
    const history = JSON.parse(localStorage.getItem("billHistory") || "[]");
    history.push(bill);
    localStorage.setItem("billHistory", JSON.stringify(history));
    loadHistory();
}

function deleteBill(i) {
    const history = JSON.parse(localStorage.getItem("billHistory") || "[]");
    history.splice(i, 1);
    localStorage.setItem("billHistory", JSON.stringify(history));
    loadHistory();
}
