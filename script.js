
// ===================================
// KERALA FOODS - PRODUCT DATA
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

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const cartCount = document.getElementById("cart-count");
const emptyMessage = document.getElementById("empty-message");
const toast = document.getElementById("toast");

// ===================================
// CART - LOCAL STORAGE
// ===================================

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("keralaFoodsCart")
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart;
    }
} catch (error) {
    cart = [];
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

    localStorage.setItem(
        "keralaFoodsCart",
        JSON.stringify(cart)
    );
}

// ===================================
// CALCULATE DISCOUNT
// ===================================

function calculateDiscount(originalPrice, discountedPrice) {
    return Math.round(
        ((originalPrice - discountedPrice) / originalPrice) * 100
    );
}

// ===================================
// DISPLAY PRODUCTS
// ===================================

function displayProducts(productList) {

    productGrid.innerHTML = "";

    emptyMessage.hidden = productList.length !== 0;

    productList.forEach(product => {

        const discount = calculateDiscount(
            product.originalPrice,
            product.discountedPrice
        );

        const productCard = document.createElement("article");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="discount-badge">
                    ${discount}% OFF
                </span>

                ${!product.inStock
                    ? '<span class="stock-badge">Out of Stock</span>'
                    : ''
                }

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <div class="price-row">

                    <span class="original-price">
                        ₹${product.originalPrice}
                    </span>

                    <span class="discount-price">
                        ₹${product.discountedPrice}
                    </span>

                </div>

                <button
                    class="add-button"
                    data-product-id="${product.id}"
                    ${!product.inStock ? "disabled" : ""}
                >
                    ${product.inStock ? "ADD TO CART +" : "OUT OF STOCK"}
                </button>

            </div>
        `;

        productGrid.appendChild(productCard);
    });
}

// ===================================
// ADD PRODUCT TO CART
// ===================================

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product || !product.inStock) {
        return;
    }

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    updateCartCount();

    showToast(product.name + " added to cart!");
}

// Event delegation for product buttons
productGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-button");

    if (!button || button.disabled) {
        return;
    }

    const productId = Number(button.dataset.productId);

    addToCart(productId);
});

// ===================================
// SEARCH PRODUCTS
// ===================================

function filterProducts() {

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText)
    );

    sortProducts(filteredProducts);
}

// ===================================
// SORT PRODUCTS
// ===================================

function sortProducts(productList) {

    const sortValue = sortSelect.value;

    const sortedProducts = [...productList];

    if (sortValue === "low-high") {

        sortedProducts.sort(
            (a, b) => a.discountedPrice - b.discountedPrice
        );

    } else if (sortValue === "high-low") {

        sortedProducts.sort(
            (a, b) => b.discountedPrice - a.discountedPrice
        );
    }

    displayProducts(sortedProducts);
}

// Search event
searchInput.addEventListener("input", filterProducts);

// Sorting event
sortSelect.addEventListener("change", filterProducts);

// ===================================
// TOAST NOTIFICATION
// ===================================

let toastTimer;

function showToast(message) {

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ===================================
// INITIALIZE WEBSITE
// ===================================

updateCartCount();
displayProducts(products);
