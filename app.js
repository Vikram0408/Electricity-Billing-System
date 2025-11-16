function calculateBill() {
    const name = document.getElementById("name").value;
    const units = parseFloat(document.getElementById("units").value);
    const result = document.getElementById("result");

    if (!name || !units) {
        result.textContent = "⚠ Please enter valid details.";
        return;
    }

    let charge = 0;

    if (units <= 100) {
        charge = units * tariff.slab1;
    } else if (units <= 200) {
        charge = 100 * tariff.slab1 + (units - 100) * tariff.slab2;
    } else if (units <= 300) {
        charge = 100 * tariff.slab1 + 100 * tariff.slab2 + (units - 200) * tariff.slab3;
    } else {
        charge = 100 * tariff.slab1 + 100 * tariff.slab2 + 100 * tariff.slab3 + (units - 300) * tariff.slab4;
    }

    const fixed = tariff.fixedCharge;
    const tax = charge * tariff.taxRate;
    const total = charge + fixed + tax;

    result.textContent =
        `Bill Summary\n` +
        `----------------------\n` +
        `Consumer: ${name}\n` +
        `Units: ${units} kWh\n\n` +
        `Energy Charge: ₹${charge.toFixed(2)}\n` +
        `Fixed Charges: ₹${fixed}\n` +
        `Electricity Duty (5%): ₹${tax.toFixed(2)}\n\n` +
        `Total Amount: ₹${total.toFixed(2)}\n`;
}

function saveBill() {
    const name = document.getElementById("name").value;
    const units = document.getElementById("units").value;

    if (!name || !units) return;

    const totalLine = document.getElementById("result").textContent.split("Total Amount: ₹")[1];
    const total = parseFloat(totalLine);

    saveBillToHistory({
        name,
        units,
        amount: total,
        date: new Date().toLocaleString()
    });

    alert("Bill saved to history!");
}

function printBill() {
    window.print();
}

function downloadPDF() {
    const text = document.getElementById("result").textContent;
    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Electricity_Bill.txt";
    link.click();
}

document.getElementById("darkToggle").onclick = () => {
    document.body.classList.toggle("dark");
};

loadHistory(); // Load bills on page load
