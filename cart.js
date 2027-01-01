
// ===================================
// KERALA FOODS - CART PRODUCT DATA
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

const cartItems = document.getElementById("cart-items");
const cartSummary = document.getElementById("cart-summary");
const cartTotal = document.getElementById("cart-total");

// ===================================
// LOAD CART FROM LOCAL STORAGE
// ===================================

let cart = [];

function loadCart() {
    try {
        const savedCart = JSON.parse(
            localStorage.getItem("keralaFoodsCart")
        );

        cart = Array.isArray(savedCart) ? savedCart : [];

    } catch (error) {
        cart = [];
    }

    // Remove invalid cart items
    cart = cart.filter(item =>
        products.some(product => product.id === item.id) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );

    saveCart();
    renderCart();
}

// ===================================
// SAVE CART
// ===================================

function saveCart() {
    localStorage.setItem(
        "keralaFoodsCart",
        JSON.stringify(cart)
    );
}

// ===================================
// DISPLAY CART PRODUCTS
// ===================================

function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty!</h2>
                <p>
                    Your favourite Kerala snacks are waiting for you.
                </p>
                <br>
                <a href="index.html" class="primary-button">
                    Start Shopping →
                </a>
            </div>
        `;

        cartSummary.hidden = true;
        return;
    }

    cartSummary.hidden = false;

    let total = 0;

    cart.forEach(item => {

        const product = products.find(
            p => p.id === item.id
        );

        if (!product) return;

        const itemTotal = product.discountedPrice * item.quantity;

        total += itemTotal;

        const div = document.createElement("div");
        div.className = "cart-item";

        // Product image
        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        // Product details
        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.innerHTML = `
            <del>₹${product.originalPrice}</del>
            <strong> ₹${product.discountedPrice}</strong>
        `;

        // Quantity controls
        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.setAttribute("aria-label", "Decrease quantity");

        minus.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase quantity");

        plus.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        controls.append(minus, quantity, plus);

        // Remove button
        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.className = "remove-button";

        remove.addEventListener("click", () => {
            removeItem(item.id);
        });

        details.append(
            heading,
            category,
            price,
            controls,
            remove
        );

        // Item total
        const itemPrice = document.createElement("strong");
        itemPrice.className = "cart-item-price";
        itemPrice.textContent = `₹${itemTotal}`;

        div.append(img, details, itemPrice);

        cartItems.appendChild(div);
    });

    cartTotal.textContent = `₹${total}`;
}

// ===================================
// CHANGE PRODUCT QUANTITY
// ===================================

function changeQuantity(id, amount) {

    const item = cart.find(
        item => item.id === id
    );

    if (!item) return;

    const product = products.find(
        p => p.id === id
    );

    if (!product) return;

    // Prevent adding unavailable products
    if (amount > 0 && !product.inStock) {
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(
            item => item.id !== id
        );
    }

    saveCart();
    renderCart();
}

// ===================================
// REMOVE PRODUCT
// ===================================

function removeItem(id) {

    cart = cart.filter(
        item => item.id !== id
    );

    saveCart();
    renderCart();
}

// ===================================
// CHECKOUT NAVIGATION
// ===================================

document.getElementById("checkout-button")
    .addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        window.location.href = "checkout.html";
    });

// ===================================
// INITIALIZE CART
// ===================================

loadCart();
