
// ===================================
// KERALA FOODS - CHECKOUT
// ===================================

const products = [
    {
        id: 1,
        name: "Kerala Banana Chips",
        category: "Crunchy Snacks",
        originalPrice: 250,
        discountedPrice: 199,
        image: "images/banana-chips.jpg",
        inStock: true
    },
    {
        id: 2,
        name: "Kerala Unniappam",
        category: "Most Favorates",
        originalPrice: 120,
        discountedPrice: 99,
        image: "images/unniappam.jpg",
        inStock: true
    },
    {
        id: 3,
        name: "Jackfruit Chips",
        category: "Traditional Snacks",
        originalPrice: 300,
        discountedPrice: 249,
        image: "images/chakka-chips.jpg",
        inStock: true
    },
    {
        id: 4,
        name: "Malabar Mixture",
        category: "Kerala Spices",
        originalPrice: 400,
        discountedPrice: 320,
        image: "images/mixture.jpg",
        inStock: true
    },
    {
        id: 5,
        name: "Kerala Murukku",
        category: "Hard foods with Taste",
        originalPrice: 350,
        discountedPrice: 299,
        image: "images/murukku.jpg",
        inStock: true
    },
    {
        id: 6,
        name: "Kerala Achappam",
        category: "Traditional Grandma Favs",
        originalPrice: 150,
        discountedPrice: 120,
        image: "images/achappam.jpg",
        inStock: false
    }
];

// ===================================
// DOM ELEMENTS
// ===================================

const productsContainer =
    document.getElementById("checkout-products");

const subtotalElement =
    document.getElementById("subtotal");

const deliveryElement =
    document.getElementById("delivery");

const grandTotalElement =
    document.getElementById("grand-total");

const checkoutForm =
    document.getElementById("checkout-form");

// ===================================
// LOAD CART
// ===================================

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("keralaFoodsCart")
    );

    cart = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {
    cart = [];
}

// Validate cart items
cart = cart.filter(item =>
    products.some(product =>
        product.id === item.id && product.inStock
    ) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
);

// ===================================
// GET CART DETAILS
// ===================================

function getCartDetails() {

    return cart.map(item => {

        const product = products.find(
            p => p.id === item.id
        );

        return {
            ...product,
            quantity: item.quantity,
            total: product.discountedPrice * item.quantity
        };
    });
}

// ===================================
// DISPLAY ORDER SUMMARY
// ===================================

function displayOrder() {

    const items = getCartDetails();

    productsContainer.innerHTML = "";

    if (items.length === 0) {

        document.getElementById("checkout-content").style.display =
            "none";

        const empty = document.getElementById("success-message");

        empty.style.display = "block";

        empty.querySelector("h2").textContent =
            "Your Cart is Empty!";

        empty.querySelector("#order-number").textContent =
            "Please add products before checking out.";

        return null;
    }

    let subtotal = 0;

    items.forEach(item => {

        subtotal += item.total;

        const row = document.createElement("div");
        row.className = "order-product";

        const productInfo = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = item.name;

        const quantity = document.createElement("p");
        quantity.textContent =
            `Quantity: ${item.quantity}`;

        productInfo.append(name, quantity);

        const price = document.createElement("span");
        price.textContent = `₹${item.total}`;

        row.append(productInfo, price);

        productsContainer.appendChild(row);
    });

    // Free delivery above ₹999
    const delivery = subtotal >= 999 ? 0 : 50;

    const grandTotal = subtotal + delivery;

    subtotalElement.textContent = `₹${subtotal}`;

    deliveryElement.textContent =
        delivery === 0 ? "FREE" : `₹${delivery}`;

    grandTotalElement.textContent = `₹${grandTotal}`;

    return grandTotal;
}

// ===================================
// PLACE ORDER
// ===================================

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!checkoutForm.reportValidity()) {
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        window.location.href = "cart.html";
        return;
    }

    const total = displayOrder();

    if (total === null) return;

    // Customer information
    const customer = {
        name: document.getElementById("customer-name")
            .value.trim(),

        phone: document.getElementById("customer-phone")
            .value.trim(),

        email: document.getElementById("customer-email")
            .value.trim(),

        address: document.getElementById("customer-address")
            .value.trim(),

        city: document.getElementById("customer-city")
            .value.trim(),

        pincode: document.getElementById("customer-pincode")
            .value.trim(),

        payment: document.querySelector(
            'input[name="payment"]:checked'
        ).value
    };

    // Create order
    const orderId =
        "KF" + Date.now().toString().slice(-8);

    const order = {
        orderId: orderId,
        customer: customer,
        items: getCartDetails(),
        subtotal: getCartDetails().reduce(
            (sum, item) => sum + item.total, 0
        ),
        delivery: total - getCartDetails().reduce(
            (sum, item) => sum + item.total, 0
        ),
        total: total,
        orderDate: new Date().toISOString()
    };

    // Save demo order
    localStorage.setItem(
        "keralaFoodsLastOrder",
        JSON.stringify(order)
    );

    // Clear cart
    localStorage.removeItem("keralaFoodsCart");

    // Display success
    document.getElementById("checkout-content").style.display =
        "none";

    document.getElementById("order-number").textContent =
        "Your Order ID: " + orderId;

    document.getElementById("success-message").style.display =
        "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ===================================
// INITIALIZE CHECKOUT
// ===================================

displayOrder();
