let items = JSON.parse(localStorage.getItem("invoiceItems")) || [];
const taxRate = 0.18;

function addItem() {
    let name = document.getElementById("itemName").value.trim();
    let qty = parseFloat(document.getElementById("quantity").value);
    let price = parseFloat(document.getElementById("price").value);
    let discount = parseFloat(document.getElementById("discount").value) || 0;

 
    if (!name || qty <= 0 || price <= 0) {
        alert("Please enter valid item details.");
        return;
    }

    if (discount < 0 || discount > 100) {
        alert("Discount must be between 0 and 100%");
        return;
    }

    let total = qty * price;
    let discountAmount = (total * discount) / 100;

    items.push({
        name, qty, price, discount, total, discountAmount
    });

    localStorage.setItem("invoiceItems", JSON.stringify(items));

    renderTable();
    clearInputs();
}

function renderTable() {
    const tbody = document.querySelector("#invoiceTable tbody");
    tbody.innerHTML = "";

    let subtotal = 0;
    let totalDiscount = 0;

    items.forEach((item, index) => {
        subtotal += item.total;
        totalDiscount += item.discountAmount;

        let row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>₹ ${item.price}</td>
                <td>${item.discount}%</td>
                <td>₹ ${(item.total - item.discountAmount).toFixed(2)}</td>
                <td><button onclick="deleteItem(${index})">Delete</button></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    let taxableAmount = subtotal - totalDiscount;
    let tax = taxableAmount * taxRate;
    let grandTotal = taxableAmount + tax;

    document.getElementById("subtotal").innerText = subtotal.toFixed(2);
    document.getElementById("totalDiscount").innerText = totalDiscount.toFixed(2);
    document.getElementById("tax").innerText = tax.toFixed(2);
    document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);
}

function deleteItem(index) {
    items.splice(index, 1);
    localStorage.setItem("invoiceItems", JSON.stringify(items));
    renderTable();
}

function resetInvoice() {
    if (confirm("Are you sure to reset invoice?")) {
        items = [];
        localStorage.removeItem("invoiceItems");
        renderTable();
        clearInputs();
    }
}

function clearInputs() {
    document.getElementById("itemName").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";
    document.getElementById("discount").value = "";
}

renderTable();