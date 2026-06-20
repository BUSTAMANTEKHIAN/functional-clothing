const addCartBtn = document.getElementById("add-cart");

addCartBtn.addEventListener("click", () => {

    let user = JSON.parse(localStorage.getItem("currentUser"));

    let cartKey = user ? `cart_${user.email}` : "cart_guest";

    const product = {
        name: document.getElementById("product-name").innerText,
        price: document.getElementById("product-price").innerText,
        image: document.getElementById("MainImg").src,
        quantity: Number(document.getElementById("quantity").value)
    };

    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    const existingProduct = cart.find(item => item.name === product.name);

    if (existingProduct) {
        existingProduct.quantity += product.quantity;
    } else {
        cart.push(product);
    }

    localStorage.setItem(cartKey, JSON.stringify(cart));

    window.location.href = "cart.html";
});