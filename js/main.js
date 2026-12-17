
// ===================================
// 1. CURRENT YEAR
// ===================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ===================================
// 2. MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");
    });
}


// ===================================
// 3. SHOPPING BAG
// ===================================

let shoppingBag = JSON.parse(localStorage.getItem("laninBag")) || [];

const openBag = document.getElementById("openBag");
const closeBag = document.getElementById("closeBag");
const bagDrawer = document.getElementById("bagDrawer");
const bagOverlay = document.getElementById("bagOverlay");

function showBag() {
    bagDrawer.classList.add("open");
    bagOverlay.classList.add("open");
}

function hideBag() {
    bagDrawer.classList.remove("open");
    bagOverlay.classList.remove("open");
}

if (openBag) {
    openBag.addEventListener("click", showBag);
}

if (closeBag) {
    closeBag.addEventListener("click", hideBag);
}

if (bagOverlay) {
    bagOverlay.addEventListener("click", hideBag);
}


// ===================================
// 4. UPDATE BAG DISPLAY
// ===================================

function updateBag() {
    const bagCount = document.getElementById("bagCount");
    const bagItems = document.getElementById("bagItems");
    const bagSubtotal = document.getElementById("bagSubtotal");

    if (!bagCount || !bagItems || !bagSubtotal) return;

    const totalItems = shoppingBag.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = shoppingBag.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    bagCount.textContent = totalItems;
    bagSubtotal.textContent = "$" + subtotal.toFixed(2);

    if (shoppingBag.length === 0) {
        bagItems.innerHTML = "<p>Your bag is empty.</p>";
    } else {
        bagItems.innerHTML = shoppingBag.map(item => `
            <div class="bag-item">
                <p>${item.name}</p>
                <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
            </div>
        `).join("");
    }

    localStorage.setItem("laninBag", JSON.stringify(shoppingBag));
}

updateBag();


// ===================================
// 5. NEWSLETTER VALIDATION
// ===================================

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value.trim();

        if (!email) {
            newsletterMessage.textContent = "Please enter your email.";
            return;
        }

        const savedEmails = JSON.parse(
            localStorage.getItem("laninEmails")
        ) || [];

        if (savedEmails.includes(email)) {
            newsletterMessage.textContent =
                "This email is already subscribed.";
            return;
        }

        savedEmails.push(email);

        localStorage.setItem(
            "laninEmails",
            JSON.stringify(savedEmails)
        );

        newsletterMessage.textContent =
            "Thank you for subscribing!";

        newsletterForm.reset();
    });
}


// ===================================
// 6. BACK TO TOP BUTTON
// ===================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (backToTop) {
        backToTop.classList.toggle("show", window.scrollY > 300);
    }
});

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ===================================
// 7. CHECKOUT
// ===================================

const checkoutButton = document.getElementById("checkoutButton");

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
        if (shoppingBag.length === 0) {
            alert("Your shopping bag is empty!");
            return;
        }

        shoppingBag = [];
        updateBag();

        alert("Thank you for shopping with LANIN!");

        hideBag();
    });
}
