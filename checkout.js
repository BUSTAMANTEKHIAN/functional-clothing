let user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
}

const orderItems = document.getElementById("order-items");
const totalPrice = document.getElementById("total-price");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(item => {
    const price = parseInt(
        item.price.replace(/[^0-9]/g, "")
    );

    const subtotal = price * item.quantity;

    total += subtotal;

    orderItems.innerHTML += `
        <div class="order-item">
            <img src="${item.image}">
            <div>
                <h4>${item.name}</h4>
                <p>Qty: ${item.quantity}</p>
                <p>₱${subtotal}</p>
            </div>
        </div>
    `;
});

totalPrice.innerHTML = `₱${total}`;

document.getElementById("checkout-form")
.addEventListener("submit", function(e){
    e.preventDefault();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Create order number FIRST
    const orderId =
        "YKB" + Math.floor(Math.random() * 1000000);

    // Save order
    orders.push({
    orderId: orderId,
    date: new Date().toLocaleDateString(),
    items: cart,
    total: total,
    status: "Processing"
});
    localStorage.setItem("orders", JSON.stringify(orders));

    // Save last order for order-success page
    localStorage.setItem(
        "lastOrder",
        JSON.stringify({
            orderId: orderId
        })
    );

    // Clear cart
    localStorage.removeItem("cart");

    // Go to success page
    alert("Order placed successfully!");
    window.location.href = "order-success.html";
});

function placeOrder() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    let newOrder = {
        id: Date.now(),
        items: cart,
        date: new Date().toLocaleString(),
        status: "Processing"
    };

    orders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    window.location.href = "order-success.html";
}