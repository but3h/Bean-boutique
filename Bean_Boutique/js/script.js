// Bean Boutique Simple JavaScript
// Saves cart, registrations, and language in localStorage

// 1. Format price in Myanmar Kyat (MMK)
function formatMMK(amount) {
    return Number(amount).toLocaleString("en-US") + " MMK";
}

// 2. Get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("bb_cart_mmk")) || [];
}

// 3. Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem("bb_cart_mmk", JSON.stringify(cart));
    updateCartCount();
}

// 4. Update cart number in navbar
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll(".js-cart-count").forEach((badge) => {
        badge.textContent = totalItems;
    });
}

// 5. Add item to cart (supports optional quantity)
function addToCart(name, price, image, qty) {
    const amountToAdd = qty ? Number(qty) : 1;
    const cart = getCart();
    const existing = cart.find((item) => item.name === name);

    if (existing) {
        existing.qty += amountToAdd;
    } else {
        cart.push({ name: name, price: Number(price), image: image, qty: amountToAdd });
    }

    saveCart(cart);
    showNotice(name + " added to cart!");
}

// 6. Product details shown in the explanation popup modal
const PRODUCT_DETAILS = {
    "house-blend": {
        name: "House Blend",
        category: "Hot Coffee · Medium Roast",
        price: 18000,
        image: "images/coffee1.jpg",
        description: "Our signature everyday coffee bag roasted to a smooth medium finish with gentle cocoa and toasted nut sweetness.",
        highlights: [
            "Size: 250g bag (whole bean or ground)",
            "Roast Level: Medium",
            "Flavor Notes: Milk chocolate, almond, soft caramel",
            "Best For: Drip machine, pour-over, or French press"
        ],
        howToUse: "Use 15g of ground coffee with 250ml of hot water (92°C) and brew for about 3 minutes."
    },
    "dark-espresso": {
        name: "Dark Espresso",
        category: "Espresso · Dark Roast",
        price: 20000,
        image: "images/coffee2.jpg",
        description: "Bold, full-bodied dark roast blended specifically for rich espresso shots with a thick golden crema.",
        highlights: [
            "Size: 250g bag (whole bean or espresso grind)",
            "Roast Level: Dark",
            "Flavor Notes: Dark chocolate, roasted walnut, brown sugar",
            "Best For: Espresso machine or stovetop moka pot"
        ],
        howToUse: "Use 18g of finely ground coffee to extract a 36ml double espresso shot in 25 to 30 seconds."
    },
    "iced-latte": {
        name: "Iced Latte",
        category: "Iced Coffee · Cold Milk",
        price: 6500,
        image: "images/coffee3.jpg",
        description: "Freshly pulled double espresso poured over chilled milk and ice for a smooth, refreshing everyday drink.",
        highlights: [
            "Size: 16oz cold cup",
            "Served: Over clear ice",
            "Milk: Fresh whole milk (oat milk optional)",
            "Sweetness: Unsweetened by default"
        ],
        howToUse: "Stir gently before drinking so the espresso and chilled milk blend evenly. Best enjoyed fresh."
    },
    "morning-roast": {
        name: "Morning Roast",
        category: "Hot Coffee · Light Roast",
        price: 17000,
        image: "images/coffee-morning.jpg",
        description: "Bright and clean light-roast bag crafted for easy morning cups with delicate citrus and honey notes.",
        highlights: [
            "Size: 250g bag (whole bean or ground)",
            "Roast Level: Light",
            "Flavor Notes: Honey, soft citrus, crisp finish",
            "Best For: Pour-over dripper or filter coffee"
        ],
        howToUse: "Rinse your paper filter first, then brew 15g of coffee slowly with 250ml of hot water."
    },
    "cappuccino": {
        name: "Cappuccino",
        category: "Espresso · Steamed Milk",
        price: 6000,
        image: "images/coffee-cappuccino.jpg",
        description: "A balanced classic made with one rich shot of espresso, warm steamed milk, and a thick layer of soft foam.",
        highlights: [
            "Size: 8oz hot cup",
            "Style: Equal parts espresso, milk, and foam",
            "Taste: Creamy, lightly sweet, bold coffee finish",
            "Served: Hot and ready to drink"
        ],
        howToUse: "Drink while warm through the top layer of foam to taste the espresso and creamy milk together."
    },
    "iced-coffee": {
        name: "Iced Coffee",
        category: "Iced Coffee · Chilled",
        price: 5500,
        image: "images/coffee-iced-black.jpg",
        description: "Simple chilled black coffee brewed slowly and poured over ice for a crisp, smooth cup with zero bitterness.",
        highlights: [
            "Size: 16oz cold cup",
            "Style: Chilled black coffee",
            "Caffeine: Medium to high",
            "Extras: Add milk or syrup upon request"
        ],
        howToUse: "Enjoy straight over ice for a crisp coffee flavor, or pour in a splash of cold milk."
    },
    "pour-over-kettle": {
        name: "Pour-Over Kettle",
        category: "Equipment · Stainless Steel",
        price: 65000,
        image: "images/equip-kettle.jpg",
        description: "A balanced stainless steel gooseneck kettle designed to give you a slow, steady stream of hot water for pour-over coffee.",
        highlights: [
            "Capacity: 800ml",
            "Material: Brushed stainless steel with oak handle",
            "Spout: Curved gooseneck for precise pouring",
            "Heat Source: Safe for gas, electric, and induction"
        ],
        howToUse: "Fill with clean water, heat to around 92°C, and pour in gentle circles over your coffee grounds."
    },
    "glass-coffee-maker": {
        name: "Glass Coffee Maker",
        category: "Equipment · Pour-Over Carafe",
        price: 75000,
        image: "images/equip-maker.jpg",
        description: "Classic hourglass glass pour-over carafe with a removable wooden collar that brews clean, flavorful cups for sharing.",
        highlights: [
            "Capacity: 600ml (makes 2 to 4 cups)",
            "Material: Heat-resistant borosilicate glass",
            "Collar: Removable light wood grip with leather tie",
            "Filters: Works with standard cone paper filters"
        ],
        howToUse: "Place a paper filter inside, rinse with hot water, add medium-ground coffee, and pour water slowly in stages."
    },
    "manual-hand-grinder": {
        name: "Manual Hand Grinder",
        category: "Equipment · Adjustable Burr",
        price: 55000,
        image: "images/equip-grinder.jpg",
        description: "Compact steel hand grinder with a walnut knob that grinds fresh coffee beans smoothly without electricity or loud noise.",
        highlights: [
            "Capacity: Up to 25g of whole beans",
            "Burrs: Durable stainless steel conical burrs",
            "Settings: Adjustable dial (fine to coarse grind)",
            "Body: Easy-grip brushed metal cylinder"
        ],
        howToUse: "Turn the bottom dial to choose your grind size, fill with whole beans, and turn the crank evenly."
    },
    "digital-coffee-scale": {
        name: "Digital Coffee Scale",
        category: "Equipment · Built-In Timer",
        price: 42000,
        image: "images/equip-scale.jpg",
        description: "Slim matte-black digital scale with a clear LED readout and built-in brew timer so every cup tastes consistent.",
        highlights: [
            "Accuracy: Measures down to 0.1g (max 2kg)",
            "Timer: Built-in stopwatch for pour-over & espresso",
            "Display: Bright easy-to-read LED numbers",
            "Power: USB rechargeable battery with rubber pad"
        ],
        howToUse: "Place your dripper on the scale, press tare to reset to zero, add coffee grounds, and start the timer as you pour."
    }
};

let currentModalProduct = null;

function openProductDetail(productId) {
    const product = PRODUCT_DETAILS[productId];
    const modalEl = document.getElementById("productDetailModal");
    if (!product || !modalEl) return;

    currentModalProduct = product;

    document.getElementById("pmImage").src = product.image;
    document.getElementById("pmImage").alt = product.name;
    document.getElementById("pmCategory").textContent = product.category;
    document.getElementById("pmTitle").textContent = product.name;
    document.getElementById("pmPrice").textContent = formatMMK(product.price);
    document.getElementById("pmDescription").textContent = product.description;
    document.getElementById("pmHowToUse").textContent = product.howToUse;
    document.getElementById("pmQty").value = "1";

    const listEl = document.getElementById("pmHighlights");
    listEl.innerHTML = "";
    product.highlights.forEach((line) => {
        const li = document.createElement("li");
        li.className = "mb-1";
        li.textContent = line;
        listEl.appendChild(li);
    });

    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
}

function changeModalQty(delta) {
    const qtyInput = document.getElementById("pmQty");
    if (!qtyInput) return;
    const next = Math.min(20, Math.max(1, (parseInt(qtyInput.value, 10) || 1) + delta));
    qtyInput.value = String(next);
}

function addModalProductToCart() {
    if (!currentModalProduct) return;
    const qtyInput = document.getElementById("pmQty");
    const qty = Math.min(20, Math.max(1, parseInt(qtyInput ? qtyInput.value : "1", 10) || 1));
    addToCart(currentModalProduct.name, currentModalProduct.price, currentModalProduct.image, qty);

    const modalEl = document.getElementById("productDetailModal");
    if (modalEl) {
        const modal = bootstrap.Modal.getInstance(modalEl);
        if (modal) modal.hide();
    }
}

// 7. Simple notification toast (no popup alert)
function showNotice(message) {
    let box = document.getElementById("bbNotice");
    if (!box) {
        box = document.createElement("div");
        box.id = "bbNotice";
        box.className = "position-fixed bottom-0 end-0 m-3 px-3 py-2 rounded text-white small shadow";
        box.style.backgroundColor = "#16281d";
        box.style.zIndex = "1090";
        document.body.appendChild(box);
    }
    box.textContent = message;
    box.style.display = "block";
    clearTimeout(window._bbTimer);
    window._bbTimer = setTimeout(() => {
        box.style.display = "none";
    }, 2200);
}

// 8. Render cart table on cart.html
function renderCartPage() {
    const body = document.getElementById("cartTableBody");
    const emptyBox = document.getElementById("cartEmpty");
    const contentBox = document.getElementById("cartContent");
    const subtotalEl = document.getElementById("cartSubtotal");
    const shippingEl = document.getElementById("cartShipping");
    const totalEl = document.getElementById("cartTotal");

    if (!body) return; // Only runs on cart.html

    const cart = getCart();

    if (cart.length === 0) {
        emptyBox.classList.remove("d-none");
        contentBox.classList.add("d-none");
        return;
    }

    emptyBox.classList.add("d-none");
    contentBox.classList.remove("d-none");

    let subtotal = 0;
    body.innerHTML = "";

    cart.forEach((item, index) => {
        const lineTotal = item.price * item.qty;
        subtotal += lineTotal;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="d-flex align-items-center gap-3">
                    <img src="${item.image}" alt="${item.name}" class="bb-cart-img">
                    <span class="fw-semibold">${item.name}</span>
                </div>
            </td>
            <td>${formatMMK(item.price)}</td>
            <td>
                <div class="btn-group btn-group-sm" role="group">
                    <button type="button" class="btn btn-outline-secondary" onclick="changeQty(${index}, -1)">-</button>
                    <span class="btn btn-outline-secondary disabled text-dark">${item.qty}</span>
                    <button type="button" class="btn btn-outline-secondary" onclick="changeQty(${index}, 1)">+</button>
                </div>
            </td>
            <td class="fw-semibold">${formatMMK(lineTotal)}</td>
            <td>
                <button type="button" class="btn btn-sm btn-outline-danger" onclick="removeItem(${index})">Remove</button>
            </td>
        `;
        body.appendChild(row);
    });

    // Free shipping on orders of 100,000 MMK or more
    const shipping = subtotal >= 100000 ? 0 : 5000;
    const total = subtotal + shipping;

    subtotalEl.textContent = formatMMK(subtotal);
    shippingEl.textContent = shipping === 0 ? "Free" : formatMMK(shipping);
    totalEl.textContent = formatMMK(total);
}

function changeQty(index, delta) {
    const cart = getCart();
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
    renderCartPage();
}

function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCartPage();
}

function clearCart() {
    saveCart([]);
    renderCartPage();
}

// 7. Coffee & Equipment filter (coffee.html / equipments.html)
function filterCards(category) {
    document.querySelectorAll(".js-filter-item").forEach((col) => {
        const itemCat = col.getAttribute("data-category");
        if (category === "all" || itemCat === category) {
            col.classList.remove("d-none");
        } else {
            col.classList.add("d-none");
        }
    });
}

// 8. Simple Language Switcher (navbar dropdown)
const LANG_TEXT = {
    en: {
        home: "Home",
        coffee: "Coffee",
        equipments: "Equipments",
        events: "Events",
        subscription: "Subscription",
    },
    es: {
        home: "Inicio",
        coffee: "Café",
        equipments: "Equipos",
        events: "Eventos",
        subscription: "Suscripción",
    },
    fr: {
        home: "Accueil",
        coffee: "Café",
        equipments: "Équipements",
        events: "Événements",
        subscription: "Abonnement",
    },
};

function applyLanguage(lang) {
    const dict = LANG_TEXT[lang] || LANG_TEXT.en;
    document.querySelectorAll("[data-nav-key]").forEach((el) => {
        const key = el.getAttribute("data-nav-key");
        if (dict[key]) el.textContent = dict[key];
    });
}

// 9. Run on page load
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderCartPage();

    // Language select
    const langSelect = document.getElementById("languageSelect");
    const savedLang = localStorage.getItem("bb_lang") || "en";
    if (langSelect) {
        langSelect.value = savedLang;
        langSelect.addEventListener("change", () => {
            localStorage.setItem("bb_lang", langSelect.value);
            applyLanguage(langSelect.value);
        });
    }
    applyLanguage(savedLang);

    // Checkout form on cart.html
    const checkoutForm = document.getElementById("checkoutForm");
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("coName").value.trim();
            const msg = document.getElementById("checkoutMsg");
            const orderId = "BB-" + Math.floor(1000 + Math.random() * 9000);
            msg.className = "alert alert-success mt-3";
            msg.textContent = `Thank you, ${name}! Order ${orderId} is confirmed.`;
            msg.classList.remove("d-none");
            clearCart();
            checkoutForm.reset();
        });
    }

    // Event registration form on events.html
    const eventForm = document.getElementById("eventForm");
    if (eventForm) {
        eventForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("evName").value.trim();
            const eventTitle = document.getElementById("evSelect").value;
            const msg = document.getElementById("eventMsg");
            msg.className = "alert alert-success mt-3";
            msg.textContent = `Registered ${name} for "${eventTitle}". See you at the roastery!`;
            msg.classList.remove("d-none");
            eventForm.reset();
        });
    }

    // Subscription form on subscription.html
    const subForm = document.getElementById("subscriptionForm");
    if (subForm) {
        subForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const plan = document.getElementById("subPlan").value;
            const grind = document.getElementById("subGrind").value;
            const email = document.getElementById("subEmail").value.trim();
            const msg = document.getElementById("subMsg");
            msg.className = "alert alert-success mt-3";
            msg.textContent = `Subscription saved: ${plan} (${grind}) for ${email}.`;
            msg.classList.remove("d-none");
            subForm.reset();
        });
    }
});
