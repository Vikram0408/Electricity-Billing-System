// Default tariff slabs & charges
let tariff = {
    slab1: 4.50,
    slab2: 5.00,
    slab3: 6.00,
    slab4: 7.00,
    fixedCharge: 75,
    taxRate: 0.05
};

// Save editable tariffs
function updateTariff(newTariff) {
    tariff = newTariff;
    localStorage.setItem("tariff", JSON.stringify(newTariff));
}

// Load saved tariffs
if (localStorage.getItem("tariff")) {
    tariff = JSON.parse(localStorage.getItem("tariff"));
}
