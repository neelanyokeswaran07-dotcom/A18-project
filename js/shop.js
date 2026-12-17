
// ======================================
// LANIN SHOP - PRODUCT DATA
// ======================================

const products = [
    {
        id: 1,
        name: "Amber Bud Vase",
        category: "vases",
        price: 35,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600",
        description: "A beautiful decorative vase for your home.",
        material: "Ceramic"
    },
    {
        id: 2,
        name: "Modern Table Lamp",
        category: "lighting",
        price: 65,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        description: "A modern lamp that creates a warm atmosphere.",
        material: "Metal"
    },
    {
        id: 3,
        name: "Minimal Flower Vase",
        category: "vases",
        price: 28,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600",
        description: "A simple and elegant vase.",
        material: "Ceramic"
    },
    {
        id: 4,
        name: "Decorative Living Room",
        category: "decor",
        price: 90,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=600",
        description: "A stylish decorative piece for your living space.",
        material: "Mixed materials"
    },
    {
        id: 5,
        name: "Elegant Pendant Light",
        category: "lighting",
        price: 120,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600",
        description: "A beautiful pendant light for modern interiors.",
        material: "Glass"
    },
    {
        id: 6,
        name: "Classic Ceramic Vase",
        category: "vases",
        price: 45,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1612196808214-b7e1d6145a8c?w=600",
        description: "A timeless ceramic vase.",
        material: "Ceramic"
    },
    {
        id: 7,
        name: "Wooden Home Decor",
        category: "decor",
        price: 55,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
        description: "Natural wooden decoration for your home.",
        material: "Wood"
    },
    {
        id: 8,
        name: "Glass Table Lamp",
        category: "lighting",
        price: 75,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600",
        description: "A stylish glass table lamp.",
        material: "Glass"
    },
    {
        id: 9,
        name: "Artistic Vase",
        category: "vases",
        price: 50,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600",
        description: "An artistic vase for beautiful interiors.",
        material: "Ceramic"
    },
    {
        id: 10,
        name: "Modern Wall Decor",
        category: "decor",
        price: 80,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=600",
        description: "A modern decorative accent.",
        material: "Mixed materials"
    },
    {
        id: 11,
        name: "Natural Ceramic Pot",
        category: "vases",
        price: 40,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600",
        description: "A natural ceramic pot for your favourite plants.",
        material: "Ceramic"
    },
    {
        id: 12,
        name: "Designer Floor Lamp",
        category: "lighting",
        price: 150,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600",
        description: "A designer lamp to complete your interior.",
        material: "Metal and glass"
    }
];


// ======================================
// WISHLIST
// ======================================

let wishlist = JSON.parse(localStorage.getItem("laninWishlist")) || [];


// ======================================
// DISPLAY PRODUCTS
// ======================================

const productGrid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

function displayProducts(items) {

    if (!productGrid) return;

    productGrid.innerHTML = "";

    if (items.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    items.forEach(product => {

        const isFavourite = wishlist.includes(product.id);

        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>$${product.price.toFixed(2)}</p>

            <p>★ ${product.rating}</p>

            <div class="product-actions">
                <button class="wishlist-button"
                    data-wishlist="${product.id}">
                    ${isFavourite ? "♥ Saved" : "♡ Wishlist"}
                </button>

                <button class="quick-view-button"
                    data-quickview="${product.id}">
                    Quick View
                </button>

                <button class="add-to-bag"
                    data-add="${product.id}">
                    Add to Bag
                </button>
            </div>
        `;

        productGrid.appendChild(card);
    });

    resultCount.textContent = `${items.length} products found`;
}


// ======================================
// ADD TO BAG
// ======================================

function addProductToBag(product) {

    let bag = JSON.parse(localStorage.getItem("laninBag")) || [];

    const existingProduct = bag.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        bag.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    localStorage.setItem("laninBag", JSON.stringify(bag));

    // Update the shared bag display on this page
    if (typeof updateBag === "function") {
        shoppingBag = bag;
        updateBag();
    }

    alert(product.name + " added to your bag!");
}


// ======================================
// WISHLIST ACTION
// ======================================

function toggleWishlist(id) {

    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    localStorage.setItem("laninWishlist", JSON.stringify(wishlist));

    applyFilters();
}


// ======================================
// FILTER AND SEARCH
// ======================================

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const wishlistOnly = document.getElementById("wishlistOnly");

function applyFilters() {

    let filtered = [...products];

    const search = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const maxPrice = Number(priceRange.value);

    filtered = filtered.filter(product => {

        return product.name.toLowerCase().includes(search) &&
            (category === "all" || product.category === category) &&
            product.price <= maxPrice &&
            (!wishlistOnly.checked || wishlist.includes(product.id));
    });

    const sort = sortFilter.value;

    if (sort === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filtered);
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);
priceRange.addEventListener("input", () => {
    priceValue.textContent = priceRange.value;
    applyFilters();
});
wishlistOnly.addEventListener("change", applyFilters);


// ======================================
// CLEAR FILTERS
// ======================================

document.getElementById("clearFilters").addEventListener("click", () => {

    searchInput.value = "";
    categoryFilter.value = "all";
    sortFilter.value = "featured";
    priceRange.value = 200;
    priceValue.textContent = "200";
    wishlistOnly.checked = false;

    applyFilters();
});


// ======================================
// PRODUCT BUTTON ACTIONS
// ======================================

productGrid.addEventListener("click", event => {

    const addButton = event.target.closest("[data-add]");
    const wishlistButton = event.target.closest("[data-wishlist]");
    const quickButton = event.target.closest("[data-quickview]");

    if (addButton) {
        const product = products.find(
            item => item.id === Number(addButton.dataset.add)
        );

        addProductToBag(product);
    }

    if (wishlistButton) {
        toggleWishlist(Number(wishlistButton.dataset.wishlist));
    }

    if (quickButton) {
        openQuickView(Number(quickButton.dataset.quickview));
    }
});


// ======================================
// QUICK VIEW
// ======================================

const quickViewOverlay = document.getElementById("quickViewOverlay");
const quickViewContent = document.getElementById("quickViewContent");

function openQuickView(id) {

    const product = products.find(item => item.id === id);

    quickViewContent.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <h2>${product.name}</h2>

        <p>$${product.price.toFixed(2)}</p>

        <p>★ ${product.rating}</p>

        <p>${product.description}</p>

        <p>Material: ${product.material}</p>

        <button id="quickAddButton">Add to Bag</button>
    `;

    quickViewOverlay.classList.add("open");

    document.getElementById("quickAddButton").addEventListener("click", () => {
        addProductToBag(product);
    });
}

function closeQuickView() {
    quickViewOverlay.classList.remove("open");
}

document.getElementById("closeQuickView").addEventListener("click", closeQuickView);

quickViewOverlay.addEventListener("click", event => {
    if (event.target === quickViewOverlay) {
        closeQuickView();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeQuickView();
    }
});


// ======================================
// URL CATEGORY FILTER
// ======================================

const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("cat");

if (selectedCategory) {
    categoryFilter.value = selectedCategory;
}


// ======================================
// INITIAL DISPLAY
// ======================================

applyFilters();
