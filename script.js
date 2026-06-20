const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");


if(bar){

bar.addEventListener("click",()=>{

nav.classList.add("active");

document.body.style.overflow="hidden";

});

}


if(close){

close.addEventListener("click",()=>{

nav.classList.remove("active");

document.body.style.overflow="auto";

});

}



// mobile close

document.querySelectorAll("#navbar a")
.forEach(link=>{

link.addEventListener("click",()=>{

nav.classList.remove("active");

document.body.style.overflow="auto";

});

});




const sections = document.querySelectorAll(
"section:not(#header)"
);


// show animation on page load

window.addEventListener("load",()=>{

sections.forEach((section,index)=>{

setTimeout(()=>{

section.classList.add("show");

}, index * 150);


});

});




// keep scroll animation

window.addEventListener("scroll",()=>{


sections.forEach(section=>{


const top =
section.getBoundingClientRect().top;


if(top < window.innerHeight - 120){

section.classList.add("show");

}


});


});

window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("section").forEach(section => {
        section.classList.add("show");
    });
});

function getCartKey() {
    let user = JSON.parse(localStorage.getItem("currentUser"));
    return user ? `cart_${user.email}` : "cart_guest";
}

let cartKey = getCartKey();

let cart = JSON.parse(localStorage.getItem(getCartKey())) || [];

cart.push(product);

localStorage.setItem(cartKey, JSON.stringify(cart));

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

document.addEventListener("DOMContentLoaded", updateCartCount);

document.addEventListener("DOMContentLoaded", () => {
    let user = JSON.parse(localStorage.getItem("currentUser"));

    if (user) {
        console.log("Logged in as:", user.username);
    }
});