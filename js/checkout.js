
let cart = JSON.parse(localStorage.getItem("patiVeraCart")) || [];

const checkoutProducts = document.getElementById("checkoutProducts");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");
const orderMessage = document.getElementById("orderMessage");

let total = 0;

function displayCheckout() {

    checkoutProducts.innerHTML = "";
    total = 0;

    if (cart.length === 0) {
        checkoutProducts.textContent = "Sepetiniz henüz boş.";
        checkoutTotal.textContent = "0";
        checkoutForm.querySelector("button[type='submit']").disabled = true;
        return;
    }

    const table = document.createElement("table");
    table.className = "order-table";

    table.innerHTML = `
        <thead>
            <tr>
                <th>Ürün</th>
                <th>Ürün Adı</th>
                <th>Fiyat</th>
                <th>Adet</th>
                <th>Ara Toplam</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    const groupedProducts = {};

    cart.forEach(function(product) {

        const key = product.name + "-" + product.price;

        if (!groupedProducts[key]) {
            groupedProducts[key] = {
                ...product,
                quantity: 0
            };
        }

        groupedProducts[key].quantity++;
    });

    Object.values(groupedProducts).forEach(function(product) {

        const subtotal = Number(product.price) * product.quantity;
        total += subtotal;

        const row = document.createElement("tr");

        const photoCell = document.createElement("td");
        const img = document.createElement("img");

        img.src = product.image;
        img.alt = product.name;
        img.className = "product-photo";

        photoCell.appendChild(img);

        const nameCell = document.createElement("td");
        nameCell.textContent = product.name;

        const priceCell = document.createElement("td");
        priceCell.textContent = product.price + " TL";

        const quantityCell = document.createElement("td");
        quantityCell.textContent = product.quantity;

        const subtotalCell = document.createElement("td");
        subtotalCell.textContent = subtotal + " TL";

        row.append(
            photoCell,
            nameCell,
            priceCell,
            quantityCell,
            subtotalCell
        );

        tbody.appendChild(row);
    });

    checkoutProducts.appendChild(table);
    checkoutTotal.textContent = total;
}

displayCheckout();

// KART ÖDEME ALANINI GÖSTER / GİZLE
const cardDetails = document.getElementById("cardDetails");
const paymentOptions = document.querySelectorAll('input[name="payment"]');

function toggleCardDetails() {
    const selectedPayment =
        document.querySelector('input[name="payment"]:checked').value;

    const isCardPayment =
        selectedPayment === "Kart ile Ödeme (Demo)";

    cardDetails.style.display = isCardPayment ? "block" : "none";

    document.getElementById("cardName").required = isCardPayment;
    document.getElementById("cardNumber").required = isCardPayment;
    document.getElementById("cardExpiry").required = isCardPayment;
    document.getElementById("cardCVV").required = isCardPayment;
}

paymentOptions.forEach(function(option) {
    option.addEventListener("change", toggleCardDetails);
});

toggleCardDetails();


checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Sepetiniz boş!");
        return;
    }

    const name = document.getElementById("customerName").value;
    const payment = document.querySelector(
        'input[name="payment"]:checked'
    ).value;

    const order = {
        customer: name,
        products: cart,
        total: total,
        payment: payment,
        date: new Date().toLocaleString("tr-TR")
    };

    localStorage.setItem(
        "patiVeraLastOrder",
        JSON.stringify(order)
    );

    orderMessage.innerHTML =
        "<h2>🎉 Siparişiniz Alındı!</h2>" +
        "<p>“PatiVera’yı tercih ettiğiniz için teşekkür ederiz! 🐾 Sevimli dostlarınızın mutluluğu için bizi tercih ettiğiniz için çok mutluyuz.Keyifli alışverişler dileriz.” " + name + "!</p>" +
        "<p>Toplam: " + total + " TL</p>" +
        "<p>Ödeme: " + payment + "</p>";

    localStorage.removeItem("patiVeraCart");

    cart = [];
    displayCheckout();

});

