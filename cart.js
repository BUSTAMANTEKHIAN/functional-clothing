const cartItems = document.getElementById("cart-items");
const subtotalBox = document.querySelector("#subtotal table");

let user = JSON.parse(localStorage.getItem("currentUser"));
let cartKey = user ? `cart_${user.email}` : "cart_guest";
let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
let isUpdating = false;

document.addEventListener("DOMContentLoaded", initCart);

function initCart() {
    user = JSON.parse(localStorage.getItem("currentUser"));
    cartKey = user ? `cart_${user.email}` : "cart_guest";

    cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    renderCart();
    updateCartCount();
}

function renderCart() {

    if (cart.length === 0) {
        cartItems.innerHTML = `
        <tr class="empty-cart">
        <td colspan="6">
        🛒 Your cart is empty
        </td>
        </tr>
        `;
        updateTotals(0);
        return;
    }

    cartItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {

        let price = parseInt(item.price.toString().replace(/[^0-9]/g, ""));
        let qty = Number(item.quantity);

        let total = price * qty;
        subtotal += total;

        cartItems.innerHTML += `
        <tr>
            <td>
                <button class="remove-btn" onclick="removeItem(${index})">
                <i class="fas fa-trash"></i>
                </button>

            <td>
                <img src="${item.image}" width="70">
            </td>

            <td>${item.name}</td>

            <td>₱${price.toLocaleString()}</td>

            <td class="qty-box">
            <button onclick="decreaseQty(${index})">−</button>
                
            <span>${qty}</span>
                
            <button onclick="increaseQty(${index})">+</button>
            </td>

            <td>₱${total.toLocaleString()}</td>
        </tr>
        `;
    });

    const emptyBox = document.getElementById("empty-cart-image");

    if(cart.length === 0){
        cartItems.innerHTML = "";
        emptyBox.style.display = "block";
        updateTotals(0);
        return;
    }

    emptyBox.style.display = "none";

        updateTotals(subtotal);
}

function updateTotals(subtotal) {
    subtotalBox.innerHTML = `
        <tr>
            <td>Cart Subtotal</td>
            <td>₱${subtotal.toLocaleString()}</td>
        </tr>
        <tr>
            <td>Shipping</td>
            <td>Free</td>
        </tr>
        <tr>
            <td><strong>Total</strong></td>
            <td><strong>₱${subtotal}</strong></td>
        </tr>
    `;
}

function increaseQty(index) {
    if (isUpdating) return;
    isUpdating = true;

    cart[index].quantity = Number(cart[index].quantity) + 1;
    saveCart();

    setTimeout(() => isUpdating = false, 100);
}

function decreaseQty(index) {
    if (isUpdating) return;
    isUpdating = true;

    cart[index].quantity = Number(cart[index].quantity) - 1;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();

    setTimeout(() => isUpdating = false, 100);
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

function saveCart() {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

/* 🔥 FIXED CART BADGE */
function updateCartCount() {
    let user = JSON.parse(localStorage.getItem("currentUser"));
    let cartKey = user ? `cart_${user.email}` : "cart_guest";

    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    let totalItems = cart.reduce((sum, item) => sum + Number(item.quantity), 0);

    let badge = document.getElementById("cart-count");

    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? "flex" : "none";
    }
}

/* 🔥 CHECKOUT VALIDATION */
function validateCheckout() {
    let user = JSON.parse(localStorage.getItem("currentUser"));
    let key = user ? `cart_${user.email}` : "cart_guest";

    let cartData = JSON.parse(localStorage.getItem(key)) || [];

    if (cartData.length === 0) {
        showCartMessage("Your cart is empty 🛒 Add items before checkout!");
        return;
    }

    window.location.href = "checkout.html";
}

function showCartMessage(message) {
    let box = document.getElementById("cart-message");

    box.textContent = message;
    box.style.display = "block";

    setTimeout(() => {
        box.style.display = "none";
    }, 2500);
}

/* INIT */
document.addEventListener("DOMContentLoaded", initCart);

function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem(cartKey);
    window.location.href = "login.html";
}