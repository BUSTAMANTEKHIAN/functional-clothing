const container = document.getElementById("orders-container");

let orders = JSON.parse(localStorage.getItem("orders")) || [];

if (orders.length === 0) {
    container.innerHTML = "<p>No orders yet.</p>";
} else {
    orders.reverse().forEach(order => {

        let itemsHTML = "";

        order.items.forEach(item => {
            let price = parseInt(item.price.toString().replace(/[^0-9]/g, ""));
            itemsHTML += `
                <li>
                    ${item.name} - ${item.quantity} x ₱${price}
                </li>
            `;
        });

        container.innerHTML += `
        <div class="order-card">
            <h3>Order ID: ${order.id}</h3>
            <p>Date: ${order.date}</p>
            <p>Status: ${order.status}</p>
            <ul>${itemsHTML}</ul>
        </div>
        

                ${productsHTML}

                <div class="order-total">
                    Total: ₱${order.total}
                </div>

                <div class="order-buttons">
                    <button class="receipt-btn">
                        View Receipt
                    </button>

                    <button class="buy-btn">
                        Buy Again
                    </button>
                </div>

            </div>
        `;
    });
}