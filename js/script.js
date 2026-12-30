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
    },
    "french-press": {
        name: "French Press",
        category: "Equipment · Glass & Steel",
        price: 48000,
        image: "images/equip-french-press.jpg",
        description: "A simple, durable French press with a fine steel mesh plunger that makes rich, full-bodied coffee without needing paper filters.",
        highlights: [
            "Capacity: 600ml (2 to 3 cups)",
            "Material: Borosilicate glass, steel frame, oak lid",
            "Filter: Reusable double-layer stainless steel mesh",
            "Cleaning: Easy to take apart and rinse"
        ],
        howToUse: "Add coarsely ground coffee, pour in hot water (92°C), stir gently, wait 4 minutes, then press the plunger down slowly."
    },
    "moka-pot": {
        name: "Moka Pot",
        category: "Equipment · Stovetop Brewer",
        price: 52000,
        image: "images/equip-moka-pot.jpg",
        description: "Classic octagonal stovetop brewer that uses gentle steam pressure to make bold, espresso-style coffee right on your kitchen stove.",
        highlights: [
            "Capacity: 3-cup size (about 150ml)",
            "Material: Brushed aluminum with dark wood handle",
            "Heat Source: Safe for gas and electric stoves",
            "Style: Strong, rich coffee for lattes or straight shots"
        ],
        howToUse: "Fill the bottom chamber with warm water below the valve, fill the basket with medium-fine grounds, screw tight, and heat on low."
    }
};

let currentModalProduct = null;

function openProductDetail(productId) {
    const product = PRODUCT_DETAILS[productId];
    const modalEl = document.getElementById("productDetailModal");
    if (!product || !modalEl) return;

    currentModalProduct = product;

    document.getElementById("pmImage").src = product.image;
    document.getElementById("pmImage").alt = t(product.name);
    document.getElementById("pmCategory").textContent = t(product.category);
    document.getElementById("pmTitle").textContent = t(product.name);
    document.getElementById("pmPrice").textContent = formatMMK(product.price);
    document.getElementById("pmDescription").textContent = t(product.description);
    document.getElementById("pmHowToUse").textContent = t(product.howToUse);
    document.getElementById("pmQty").value = "1";

    const listEl = document.getElementById("pmHighlights");
    listEl.innerHTML = "";
    product.highlights.forEach((line) => {
        const li = document.createElement("li");
        li.className = "mb-1";
        li.textContent = t(line);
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
    const suffix = " added to cart!";
    if (message.endsWith(suffix)) {
        const itemName = message.slice(0, -suffix.length);
        box.textContent = t(itemName) + t(suffix);
    } else {
        box.textContent = t(message);
    }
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
                    <img src="${item.image}" alt="${t(item.name)}" class="bb-cart-img">
                    <span class="fw-semibold">${t(item.name)}</span>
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
                <button type="button" class="btn btn-sm btn-outline-danger" onclick="removeItem(${index})">${t("Remove")}</button>
            </td>
        `;
        body.appendChild(row);
    });

    // Free shipping on orders of 100,000 MMK or more
    const shipping = subtotal >= 100000 ? 0 : 5000;
    const total = subtotal + shipping;

    subtotalEl.textContent = formatMMK(subtotal);
    shippingEl.textContent = shipping === 0 ? t("Free") : formatMMK(shipping);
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

// 9. Coffee & Equipment filter (coffee.html / equipments.html)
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

// 10. Full-Site Language Switcher (English, Español, Français, 日本語, 中文)
const SITE_TRANSLATIONS = {
    // Navbar & Footer
    "Home": { es: "Inicio", fr: "Accueil", ja: "ホーム", zh: "首页" },
    "Coffee": { es: "Café", fr: "Café", ja: "コーヒー", zh: "咖啡" },
    "Equipments": { es: "Equipos", fr: "Équipements", ja: "器具", zh: "器具" },
    "Events": { es: "Eventos", fr: "Événements", ja: "イベント", zh: "活动" },
    "Subscription": { es: "Suscripción", fr: "Abonnement", ja: "定期便", zh: "订阅" },
    "Cart": { es: "Carrito", fr: "Panier", ja: "カート", zh: "购物车" },
    "© 2026 Bean Boutique. All rights reserved.": {
        es: "© 2026 Bean Boutique. Todos los derechos reservados.",
        fr: "© 2026 Bean Boutique. Tous droits réservés.",
        ja: "© 2026 Bean Boutique. 無断転載を禁じます。",
        zh: "© 2026 Bean Boutique. 版权所有。"
    },

    // Page Titles
    "Coffee | Bean Boutique": {
        es: "Café | Bean Boutique",
        fr: "Café | Bean Boutique",
        ja: "コーヒー | Bean Boutique",
        zh: "咖啡 | Bean Boutique"
    },
    "Equipments | Bean Boutique": {
        es: "Equipos | Bean Boutique",
        fr: "Équipements | Bean Boutique",
        ja: "器具 | Bean Boutique",
        zh: "器具 | Bean Boutique"
    },
    "Events | Bean Boutique": {
        es: "Eventos | Bean Boutique",
        fr: "Événements | Bean Boutique",
        ja: "イベント | Bean Boutique",
        zh: "活动 | Bean Boutique"
    },
    "Subscription | Bean Boutique": {
        es: "Suscripción | Bean Boutique",
        fr: "Abonnement | Bean Boutique",
        ja: "定期便 | Bean Boutique",
        zh: "订阅 | Bean Boutique"
    },
    "Shopping Cart | Bean Boutique": {
        es: "Carrito de Compras | Bean Boutique",
        fr: "Panier | Bean Boutique",
        ja: "ショッピングカート | Bean Boutique",
        zh: "购物车 | Bean Boutique"
    },

    // Shared Buttons & Labels
    "Shop Coffee": { es: "Comprar Café", fr: "Voir le Café", ja: "コーヒーを見る", zh: "选购咖啡" },
    "View All": { es: "Ver Todo", fr: "Voir Tout", ja: "すべて見る", zh: "查看全部" },
    "Details": { es: "Detalles", fr: "Détails", ja: "詳細", zh: "详情" },
    "Add to Cart": { es: "Añadir al Carrito", fr: "Ajouter au Panier", ja: "カートに追加", zh: "加入购物车" },
    " added to cart!": {
        es: " añadido al carrito!",
        fr: " ajouté au panier !",
        ja: " をカートに追加しました！",
        zh: " 已加入购物车！"
    },
    "Get Directions": { es: "Cómo Llegar", fr: "Itinéraire", ja: "ルートを見る", zh: "获取路线" },
    "Product Details": { es: "Detalles del Producto", fr: "Détails du Produit", ja: "商品詳細", zh: "商品详情" },
    "How to Enjoy": { es: "Cómo Disfrutarlo", fr: "Comment Déguster", ja: "おいしい楽しみ方", zh: "品尝方式" },
    "How to Use": { es: "Cómo Usar", fr: "Mode d'Emploi", ja: "使い方", zh: "使用方法" },
    "Free": { es: "Gratis", fr: "Gratuit", ja: "無料", zh: "免费" },
    "Remove": { es: "Eliminar", fr: "Supprimer", ja: "削除", zh: "移除" },

    // Home Page (index.html)
    "Crafted slowly. Poured fresh.": {
        es: "Hecho con calma. Servido fresco.",
        fr: "Préparé lentement. Servi frais.",
        ja: "丁寧に焙煎。淹れたての一杯を。",
        zh: "慢工烘焙，新鲜手冲。"
    },
    "Small-batch single-origin coffee, quality brewing equipments, and weekend cupping events at Bean Boutique.": {
        es: "Café de origen único en pequeños lotes, equipos de preparación de calidad y catas de fin de semana en Bean Boutique.",
        fr: "Café d'origine unique en petits lots, équipements de qualité et dégustations le week-end chez Bean Boutique.",
        ja: "少量焙煎のシングルオリジンコーヒー、上質な抽出器具、週末のカッピングイベントをお届けします。",
        zh: "Bean Boutique 为您提供小批量单一产地咖啡、优质冲煮器具及周末杯测活动。"
    },
    "Featured Coffee": { es: "Café Destacado", fr: "Cafés en Vedette", ja: "おすすめコーヒー", zh: "精选咖啡" },
    "Visit Bean Boutique": { es: "Visita Bean Boutique", fr: "Visitez Bean Boutique", ja: "Bean Boutique へようこそ", zh: "造访 Bean Boutique" },
    "Stop by our café bar for freshly poured espresso, pour-over flights, and weekend cupping sessions.": {
        es: "Pasa por nuestra barra de café para disfrutar espresso recién hecho, degustaciones de filtrado y catas de fin de semana.",
        fr: "Passez à notre bar pour un espresso fraîchement préparé, des dégustations et nos séances du week-end.",
        ja: "淹れたてのエスプレッソやハンドドリップ、週末のテイスティング会にぜひお立ち寄りください。",
        zh: "欢迎莅临我们的咖啡吧，品尝新鲜浓缩、手冲咖啡与周末杯测体验。"
    },
    "Location:": { es: "Ubicación:", fr: "Adresse :", ja: "場所:", zh: "地址：" },
    "Yangon, Myanmar": { es: "Yangón, Myanmar", fr: "Rangoun, Myanmar", ja: "ミャンマー・ヤンゴン", zh: "缅甸仰光" },
    "Hours:": { es: "Horario:", fr: "Horaires :", ja: "営業時間:", zh: "营业时间：" },
    "Tue–Sun, 7:00 AM – 6:00 PM": {
        es: "Mar–Dom, 7:00 AM – 6:00 PM",
        fr: "Mar–Dim, 7h00 – 18h00",
        ja: "火〜日 7:00〜18:00",
        zh: "周二至周日 7:00 – 18:00"
    },
    "Email:": { es: "Correo:", fr: "E-mail :", ja: "メール:", zh: "邮箱：" },
    "Phone:": { es: "Teléfono:", fr: "Téléphone :", ja: "電話:", zh: "电话：" },

    // Coffee Page (coffee.html)
    "Coffee Selection": { es: "Selección de Café", fr: "Sélection de Cafés", ja: "コーヒーメニュー", zh: "咖啡精选" },
    "Click any coffee photo or name to read full details before adding it to your cart.": {
        es: "Haz clic en cualquier foto o nombre de café para ver todos los detalles antes de añadirlo al carrito.",
        fr: "Cliquez sur une photo ou un nom de café pour lire tous les détails avant de l'ajouter au panier.",
        ja: "写真や商品名をクリックすると、詳細を確認してからカートに追加できます。",
        zh: "点击任意咖啡图片或名称即可查看详情并加入购物车。"
    },
    "All": { es: "Todos", fr: "Tous", ja: "すべて", zh: "全部" },
    "Hot Coffee": { es: "Café Caliente", fr: "Café Chaud", ja: "ホットコーヒー", zh: "热咖啡" },
    "Espresso": { es: "Espresso", fr: "Espresso", ja: "エスプレッソ", zh: "意式浓缩" },
    "Iced Coffee": { es: "Café Helado", fr: "Café Glacé", ja: "アイスコーヒー", zh: "冰咖啡" },
    "House Blend": { es: "Mezcla de la Casa", fr: "Mélange Maison", ja: "ハウスブレンド", zh: "招牌拼配" },
    "Dark Espresso": { es: "Espresso Oscuro", fr: "Espresso Corsé", ja: "ダークエスプレッソ", zh: "深烘浓缩" },
    "Iced Latte": { es: "Latte Helado", fr: "Latte Glacé", ja: "アイスラテ", zh: "冰拿铁" },
    "Morning Roast": { es: "Tueste de Mañana", fr: "Torréfaction du Matin", ja: "モーニングロースト", zh: "晨间浅烘" },
    "Cappuccino": { es: "Capuchino", fr: "Cappuccino", ja: "カプチーノ", zh: "卡布奇诺" },
    "Medium roast · Smooth and balanced everyday coffee.": {
        es: "Tueste medio · Café suave y equilibrado para todos los días.",
        fr: "Torréfaction moyenne · Café doux et équilibré au quotidien.",
        ja: "中煎り · 毎日飲みやすい、まろやかでバランスの良い一杯。",
        zh: "中度烘焙 · 顺滑均衡的日常咖啡。"
    },
    "Dark roast · Rich, bold flavor with sweet crema.": {
        es: "Tueste oscuro · Sabor intenso y profundo con crema dulce.",
        fr: "Torréfaction foncée · Saveur riche et intense à la crema douce.",
        ja: "深煎り · 甘いクレマとコクのある力強い味わい。",
        zh: "深度烘焙 · 浓郁醇厚，油脂香甜。"
    },
    "Cold drink · Smooth espresso over cold milk and ice.": {
        es: "Bebida fría · Espresso suave sobre leche fría y hielo.",
        fr: "Boisson fraîche · Espresso doux sur lait froid et glaçons.",
        ja: "コールド · 冷たいミルクと氷にエスプレッソを注いだ一杯。",
        zh: "冷饮 · 丝滑浓缩浇于冰牛奶与冰块之上。"
    },
    "Hot Coffee · Medium Roast": { es: "Café Caliente · Tueste Medio", fr: "Café Chaud · Torréfaction Moyenne", ja: "ホットコーヒー · 中煎り", zh: "热咖啡 · 中度烘焙" },
    "Espresso · Dark Roast": { es: "Espresso · Tueste Oscuro", fr: "Espresso · Torréfaction Foncée", ja: "エスプレッソ · 深煎り", zh: "意式浓缩 · 深度烘焙" },
    "Iced Coffee · Cold Milk": { es: "Café Helado · Leche Fría", fr: "Café Glacé · Lait Froid", ja: "アイスコーヒー · コールドミルク", zh: "冰咖啡 · 冰牛奶" },
    "Hot Coffee · Light Roast": { es: "Café Caliente · Tueste Ligero", fr: "Café Chaud · Torréfaction Légère", ja: "ホットコーヒー · 浅煎り", zh: "热咖啡 · 浅度烘焙" },
    "Espresso · Steamed Milk": { es: "Espresso · Leche Vaporizada", fr: "Espresso · Lait Chauffé à la Vapeur", ja: "エスプレッソ · スチームミルク", zh: "意式浓缩 · 蒸牛奶" },
    "Iced Coffee · Chilled": { es: "Café Helado · Frío", fr: "Café Glacé · Frais", ja: "アイスコーヒー · コールド", zh: "冰咖啡 · 冰爽" },
    "Smooth and balanced everyday coffee.": {
        es: "Café suave y equilibrado para todos los días.",
        fr: "Café doux et équilibré au quotidien.",
        ja: "毎日飲みやすい、まろやかでバランスの良いコーヒー。",
        zh: "顺滑均衡，适合每日饮用。"
    },
    "Rich, bold flavor with sweet golden crema.": {
        es: "Sabor intenso y rico con crema dorada y dulce.",
        fr: "Saveur riche et intense avec une crema dorée et douce.",
        ja: "黄金色の甘いクレマと、濃厚で力強い味わい。",
        zh: "风味浓郁醇厚，带金色香甜油脂。"
    },
    "Fresh espresso poured over cold milk and ice.": {
        es: "Espresso fresco servido sobre leche fría y hielo.",
        fr: "Espresso frais versé sur du lait froid et des glaçons.",
        ja: "冷たいミルクと氷に淹れたてエスプレッソを注ぎました。",
        zh: "新鲜萃取浓缩浇于冰牛奶与冰块上。"
    },
    "Light, crisp, and easy to drink every morning.": {
        es: "Ligero, fresco y fácil de disfrutar cada mañana.",
        fr: "Léger, vif et agréable chaque matin.",
        ja: "軽やかで爽やか。毎朝飲みやすい味わい。",
        zh: "轻盈清爽，适合每天早晨享用。"
    },
    "Classic espresso topped with creamy milk foam.": {
        es: "Espresso clásico coronado con espuma de leche cremosa.",
        fr: "Espresso classique garni de mousse de lait crémeuse.",
        ja: "定番エスプレッソにクリーミーなミルクフォームを重ねました。",
        zh: "经典浓缩搭配绵密奶泡。"
    },
    "Smooth chilled black coffee served over ice.": {
        es: "Café negro frío y suave servido con hielo.",
        fr: "Café noir frais et doux servi sur glace.",
        ja: "氷でキリッと冷やした、すっきり飲みやすいブラックコーヒー。",
        zh: "冰爽顺滑的黑咖啡，加冰即饮。"
    },

    // Equipments Page (equipments.html)
    "Brewing Equipments": { es: "Equipos de Preparación", fr: "Équipements de Préparation", ja: "コーヒー抽出器具", zh: "冲煮器具" },
    "Click any item photo or name to see how it works and full details.": {
        es: "Haz clic en cualquier foto o nombre para ver cómo funciona y sus detalles completos.",
        fr: "Cliquez sur une photo ou un nom d'article pour découvrir son fonctionnement et ses détails.",
        ja: "写真や商品名をクリックすると、使い方や詳しい仕様を確認できます。",
        zh: "点击任意器具图片或名称即可了解使用方法及详细参数。"
    },
    "Pour-Over Kettle": { es: "Hervidor Cuello de Cisne", fr: "Bouilloire à Bec Col de Cygne", ja: "ドリップケトル", zh: "手冲细口壶" },
    "Glass Coffee Maker": { es: "Cafetera de Cristal", fr: "Cafetière en Verre", ja: "ガラスコーヒーメーカー", zh: "玻璃手冲壶" },
    "Manual Hand Grinder": { es: "Molinillo Manual", fr: "Moulin à Café Manuel", ja: "手挽きミル", zh: "手摇磨豆机" },
    "Digital Coffee Scale": { es: "Báscula Digital de Café", fr: "Balance à Café Numérique", ja: "デジタルコーヒースケール", zh: "电子咖啡秤" },
    "French Press": { es: "Prensa Francesa", fr: "Cafetière à Piston", ja: "フレンチプレス", zh: "法压壶" },
    "Moka Pot": { es: "Cafetera Moka", fr: "Cafetière Italienne Moka", ja: "マキネッタ (モカポット)", zh: "摩卡壶" },
    "Stainless Steel · Gooseneck Spout": { es: "Acero Inoxidable · Boquilla Fina", fr: "Acier Inoxydable · Bec Verseur Fin", ja: "ステンレス · 細口ノズル", zh: "不锈钢 · 细口壶嘴" },
    "Glass Carafe · Wood Collar": { es: "Jarra de Cristal · Collar de Madera", fr: "Carafe en Verre · Collier en Bois", ja: "ガラスカラフェ · 木製カラー", zh: "玻璃壶身 · 木质隔热环" },
    "Steel Burrs · Adjustable Grind": { es: "Muelas de Acero · Molienda Ajustable", fr: "Meules en Acier · Mouture Réglable", ja: "ステンレス刃 · 挽き目調整可", zh: "不锈钢磨芯 · 粗细可调" },
    "0.1g Precision · Built-In Timer": { es: "Precisión 0.1g · Temporizador Integrado", fr: "Précision 0,1 g · Minuteur Intégré", ja: "0.1g精度 · タイマー内蔵", zh: "0.1g 精度 · 内置计时器" },
    "Glass & Steel · Oak Lid": { es: "Cristal y Acero · Tapa de Roble", fr: "Verre et Acier · Couvercle en Chêne", ja: "ガラス＆スチール · オーク材の蓋", zh: "玻璃与钢 · 橡木壶盖" },
    "Stovetop · Espresso Style": { es: "Para Estufa · Estilo Espresso", fr: "Sur Feu · Style Espresso", ja: "直火式 · エスプレッソ風", zh: "炉灶适用 · 意式风味" },
    "Balanced 800ml kettle with an oak handle for steady hot water pouring.": {
        es: "Hervidor equilibrado de 800 ml con asa de roble para verter agua caliente de forma estable.",
        fr: "Bouilloire équilibrée de 800 ml avec poignée en chêne pour un versement précis.",
        ja: "オーク材のハンドル付き。安定して湯を注げる800mlのドリップケトル。",
        zh: "800ml 均衡壶身搭配橡木手柄，水流稳定易控。"
    },
    "Classic 600ml hourglass carafe for clean, smooth pour-over coffee.": {
        es: "Jarra clásica de 600 ml para preparar un café filtrado limpio y suave.",
        fr: "Carafe sablier classique de 600 ml pour un café filtre net et doux.",
        ja: "すっきりとした味わいを楽しめる、定番の600mlガラスサーバー。",
        zh: "经典 600ml 沙漏型玻璃壶，冲出干净顺滑的手冲咖啡。"
    },
    "Quiet portable grinder with a walnut crank for fresh beans anywhere.": {
        es: "Molinillo portátil y silencioso con manivela de nogal para moler café fresco en cualquier lugar.",
        fr: "Moulin portable et silencieux avec manivelle en noyer pour des grains frais partout.",
        ja: "ウォールナット製ハンドル付き。場所を選ばず静かに豆を挽けます。",
        zh: "胡桃木摇柄便携静音设计，随时随地现磨新鲜咖啡豆。"
    },
    "Slim matte-black scale with LED display and timer for accurate brewing.": {
        es: "Báscula delgada en negro mate con pantalla LED y temporizador para una extracción precisa.",
        fr: "Balance fine noir mat avec écran LED et minuteur pour des extractions précises.",
        ja: "見やすいLED表示とタイマー付き。毎日の抽出を正確にサポート。",
        zh: "纤薄哑光黑机身，配备 LED 显示与计时功能，精准冲煮。"
    },
    "Simple plunger brewer for rich, full-bodied coffee with zero paper filters.": {
        es: "Cafetera de émbolo sencilla para un café con cuerpo sin filtros de papel.",
        fr: "Cafetière à piston simple pour un café riche sans filtre en papier.",
        ja: "ペーパーフィルター不要で、コーヒー本来の豊かなコクを楽しめます。",
        zh: "无需滤纸，简单按压即可萃出醇厚饱满的咖啡。"
    },
    "Classic aluminum stovetop brewer for strong, rich espresso-style coffee at home.": {
        es: "Cafetera italiana clásica de aluminio para preparar café intenso estilo espresso en casa.",
        fr: "Cafetière italienne classique en aluminium pour un café corsé maison.",
        ja: "コンロで手軽に濃いエスプレッソ風コーヒーが淹れられる定番ポット。",
        zh: "经典铝制炉灶摩卡壶，在家轻松煮出浓郁意式风味。"
    },

    // Events Page (events.html)
    "Events & Workshops": { es: "Eventos y Talleres", fr: "Événements et Ateliers", ja: "イベント＆ワークショップ", zh: "活动与工作坊" },
    "Join our roasting team for free tastings and hands-on brewing classes.": {
        es: "Únete a nuestro equipo de tostadores para catas gratuitas y clases prácticas de preparación.",
        fr: "Rejoignez notre équipe pour des dégustations gratuites et des ateliers pratiques.",
        ja: "焙煎チームと一緒に、無料の試飲会や体験レッスンに参加してみませんか。",
        zh: "加入我们的烘焙团队，参与免费品鉴及手冲体验课程。"
    },
    "Coffee Tasting": { es: "Cata de Café", fr: "Dégustation de Café", ja: "コーヒーテイスティング", zh: "咖啡品鉴会" },
    "Saturday, Jan 10 · 10:00 AM · Free": {
        es: "Sábado 10 de ene · 10:00 AM · Gratis",
        fr: "Samedi 10 janv. · 10h00 · Gratuit",
        ja: "1月10日（土）· 10:00 · 無料",
        zh: "1月10日 周六 · 10:00 · 免费"
    },
    "Try four freshly brewed coffees with our team.": {
        es: "Prueba cuatro cafés recién preparados junto a nuestro equipo.",
        fr: "Découvrez quatre cafés fraîchement préparés avec notre équipe.",
        ja: "淹れたての4種類のコーヒーをスタッフと一緒に飲み比べます。",
        zh: "与我们的团队一同品尝四款新鲜冲煮的咖啡。"
    },
    "Brewing Basics": { es: "Fundamentos de Preparación", fr: "Bases de Préparation", ja: "ハンドドリップ基礎講座", zh: "手冲基础课" },
    "Sunday, Jan 18 · 2:00 PM · 25,000 MMK": {
        es: "Domingo 18 de ene · 2:00 PM · 25,000 MMK",
        fr: "Dimanche 18 janv. · 14h00 · 25 000 MMK",
        ja: "1月18日（日）· 14:00 · 25,000 MMK",
        zh: "1月18日 周日 · 14:00 · 25,000 MMK"
    },
    "Simple tips for making better coffee at home.": {
        es: "Consejos sencillos para preparar un mejor café en casa.",
        fr: "Des conseils simples pour réussir votre café à la maison.",
        ja: "おうちで美味しいコーヒーを淹れるための基本を学びます。",
        zh: "轻松掌握在家冲好咖啡的实用技巧。"
    },
    "Latte Art Class": { es: "Clase de Arte Latte", fr: "Atelier Latte Art", ja: "ラテアート体験クラス", zh: "拉花体验课" },
    "Saturday, Jan 24 · 11:00 AM · 35,000 MMK": {
        es: "Sábado 24 de ene · 11:00 AM · 35,000 MMK",
        fr: "Samedi 24 janv. · 11h00 · 35 000 MMK",
        ja: "1月24日（土）· 11:00 · 35,000 MMK",
        zh: "1月24日 周六 · 11:00 · 35,000 MMK"
    },
    "Learn how to steam milk and pour simple latte art.": {
        es: "Aprende a vaporizar leche y servir diseños sencillos de arte latte.",
        fr: "Apprenez à mousser le lait et à réaliser de jolis motifs de latte art.",
        ja: "ミルクのスチーム方法とシンプルなラテアートを練習します。",
        zh: "学习打发牛奶并倾倒简单的咖啡拉花。"
    },
    "Register for an Event": { es: "Registrarse en un Evento", fr: "S'inscrire à un Événement", ja: "イベントに参加登録", zh: "活动报名" },
    "Choose Event": { es: "Elegir Evento", fr: "Choisir un Événement", ja: "イベントを選択", zh: "选择活动" },
    "Coffee Tasting (Free)": { es: "Cata de Café (Gratis)", fr: "Dégustation de Café (Gratuit)", ja: "コーヒーテイスティング（無料）", zh: "咖啡品鉴会（免费）" },
    "Brewing Basics (25,000 MMK)": { es: "Fundamentos de Preparación (25,000 MMK)", fr: "Bases de Préparation (25,000 MMK)", ja: "ハンドドリップ基礎講座（25,000 MMK）", zh: "手冲基础课（25,000 MMK）" },
    "Latte Art Class (35,000 MMK)": { es: "Clase de Arte Latte (35,000 MMK)", fr: "Atelier Latte Art (35,000 MMK)", ja: "ラテアート体験クラス（35,000 MMK）", zh: "拉花体验课（35,000 MMK）" },
    "Full Name": { es: "Nombre Completo", fr: "Nom Complet", ja: "お名前", zh: "姓名" },
    "Your name": { es: "Tu nombre", fr: "Votre nom", ja: "お名前を入力", zh: "请输入姓名" },
    "Email": { es: "Correo", fr: "E-mail", ja: "メールアドレス", zh: "邮箱" },
    "Number of Guests": { es: "Número de Personas", fr: "Nombre de Participants", ja: "参加人数", zh: "参加人数" },
    "Register Now": { es: "Registrarse Ahora", fr: "S'inscrire", ja: "申し込む", zh: "立即报名" },
    "Roastery Location": { es: "Ubicación del Tostador", fr: "Emplacement de la Brûlerie", ja: "店舗アクセス", zh: "门店位置" },
    "Find where our weekend tastings and workshops are hosted in Yangon, Myanmar.": {
        es: "Encuentra dónde organizamos nuestras catas y talleres de fin de semana en Yangón, Myanmar.",
        fr: "Retrouvez nos dégustations et ateliers du week-end à Rangoun, Myanmar.",
        ja: "ミャンマー・ヤンゴンで週末の試飲会やワークショップを開催しています。",
        zh: "查看我们在缅甸仰光举办周末品鉴与工作坊的地点。"
    },

    // Subscription Page (subscription.html)
    "Coffee Subscription": { es: "Suscripción de Café", fr: "Abonnement Café", ja: "コーヒー定期便", zh: "咖啡订阅" },
    "Freshly roasted coffee delivered to your door every month. Free shipping included.": {
        es: "Café recién tostado entregado en tu puerta cada mes. Envío gratis incluido.",
        fr: "Du café fraîchement torréfié livré chez vous chaque mois. Livraison gratuite.",
        ja: "焙煎したてのコーヒーを毎月ご自宅へお届け。送料無料です。",
        zh: "每月为您配送新鲜烘焙咖啡豆，全场包邮。"
    },
    "Starter Plan": { es: "Plan Inicial", fr: "Formule Découverte", ja: "スタータープラン", zh: "入门套餐" },
    "Regular Plan": { es: "Plan Regular", fr: "Formule Classique", ja: "レギュラープラン", zh: "常规套餐" },
    "Family Plan": { es: "Plan Familiar", fr: "Formule Famille", ja: "ファミリープラン", zh: "家庭套餐" },
    "Starter Plan (Monthly)": { es: "Plan Inicial (Mensual)", fr: "Formule Découverte (Mensuel)", ja: "スタータープラン（月額）", zh: "入门套餐（按月）" },
    "Regular Plan (Monthly)": { es: "Plan Regular (Mensual)", fr: "Formule Classique (Mensuel)", ja: "レギュラープラン（月額）", zh: "常规套餐（按月）" },
    "Family Plan (Monthly)": { es: "Plan Familiar (Mensual)", fr: "Formule Famille (Mensuel)", ja: "ファミリープラン（月額）", zh: "家庭套餐（按月）" },
    "/mo": { es: "/mes", fr: "/mois", ja: "/月", zh: "/月" },
    "1 Bag of Coffee / Month": { es: "1 Bolsa de Café / Mes", fr: "1 Paquet de Café / Mois", ja: "コーヒー豆 1袋 / 月", zh: "每月 1 袋咖啡" },
    "2 Bags of Coffee / Month": { es: "2 Bolsas de Café / Mes", fr: "2 Paquets de Café / Mois", ja: "コーヒー豆 2袋 / 月", zh: "每月 2 袋咖啡" },
    "4 Bags of Coffee / Month": { es: "4 Bolsas de Café / Mes", fr: "4 Paquets de Café / Mois", ja: "コーヒー豆 4袋 / 月", zh: "每月 4 袋咖啡" },
    "Whole Bean or Ground": { es: "Grano Entero o Molido", fr: "Grains Entiers ou Moulu", ja: "豆のまま または 挽き豆", zh: "整豆或研磨粉" },
    "Free Shipping": { es: "Envío Gratis", fr: "Livraison Gratuite", ja: "送料無料", zh: "免费配送" },
    "Customize Your Plan": { es: "Personaliza Tu Plan", fr: "Personnalisez Votre Formule", ja: "プランをカスタマイズ", zh: "自定义套餐" },
    "Plan": { es: "Plan", fr: "Formule", ja: "プラン", zh: "套餐" },
    "Grind Type": { es: "Tipo de Molienda", fr: "Type de Mouture", ja: "挽き方", zh: "研磨度" },
    "Whole Bean": { es: "Grano Entero", fr: "Grains Entiers", ja: "豆のまま", zh: "整豆" },
    "Pour Over": { es: "Filtrado", fr: "Filtre", ja: "ペーパードリップ", zh: "手冲" },
    "Starter Plan (25,000 MMK/mo)": { es: "Plan Inicial (25,000 MMK/mes)", fr: "Formule Découverte (25,000 MMK/mois)", ja: "スタータープラン（25,000 MMK/月）", zh: "入门套餐（25,000 MMK/月）" },
    "Regular Plan (45,000 MMK/mo)": { es: "Plan Regular (45,000 MMK/mes)", fr: "Formule Classique (45,000 MMK/mois)", ja: "レギュラープラン（45,000 MMK/月）", zh: "常规套餐（45,000 MMK/月）" },
    "Family Plan (85,000 MMK/mo)": { es: "Plan Familiar (85,000 MMK/mes)", fr: "Formule Famille (85,000 MMK/mois)", ja: "ファミリープラン（85,000 MMK/月）", zh: "家庭套餐（85,000 MMK/月）" },
    "Email Address": { es: "Correo Electrónico", fr: "Adresse E-mail", ja: "メールアドレス", zh: "电子邮箱" },
    "Start Subscription": { es: "Iniciar Suscripción", fr: "Démarrer l'Abonnement", ja: "定期便を始める", zh: "开启订阅" },

    // Cart Page (cart.html)
    "Shopping Cart": { es: "Carrito de Compras", fr: "Panier", ja: "ショッピングカート", zh: "购物车" },
    "Review your items and place your order. Free shipping on orders over 100,000 MMK.": {
        es: "Revisa tus productos y realiza tu pedido. Envío gratis en compras mayores a 100,000 MMK.",
        fr: "Vérifiez vos articles et passez commande. Livraison gratuite dès 100 000 MMK.",
        ja: "ご注文内容をご確認ください。100,000 MMK 以上のご注文で送料無料。",
        zh: "请核对商品并下单。订单满 100,000 MMK 即可免运费。"
    },
    "Your cart is empty": { es: "Tu carrito está vacío", fr: "Votre panier est vide", ja: "カートは空です", zh: "您的购物车为空" },
    "Add coffee, brewing equipments, or a subscription plan to get started.": {
        es: "Añade café, equipos de preparación o un plan de suscripción para empezar.",
        fr: "Ajoutez du café, des équipements ou un abonnement pour commencer.",
        ja: "コーヒーや抽出器具、定期便をカートに追加してください。",
        zh: "添加咖啡、冲煮器具或订阅套餐即可开始购物。"
    },
    "Browse Coffee": { es: "Explorar Café", fr: "Découvrir le Café", ja: "コーヒーを見る", zh: "浏览咖啡" },
    "Product": { es: "Producto", fr: "Produit", ja: "商品", zh: "商品" },
    "Price": { es: "Precio", fr: "Prix", ja: "価格", zh: "价格" },
    "Qty": { es: "Cant.", fr: "Qté", ja: "数量", zh: "数量" },
    "Subtotal": { es: "Subtotal", fr: "Sous-total", ja: "小計", zh: "小计" },
    "Continue Shopping": { es: "Seguir Comprando", fr: "Continuer mes Achats", ja: "買い物を続ける", zh: "继续购物" },
    "Clear Cart": { es: "Vaciar Carrito", fr: "Vider le Panier", ja: "カートを空にする", zh: "清空购物车" },
    "Order Summary": { es: "Resumen del Pedido", fr: "Récapitulatif", ja: "ご注文概要", zh: "订单摘要" },
    "Shipping": { es: "Envío", fr: "Livraison", ja: "送料", zh: "运费" },
    "Total": { es: "Total", fr: "Total", ja: "合計", zh: "总计" },
    "Delivery Address": { es: "Dirección de Entrega", fr: "Adresse de Livraison", ja: "お届け先住所", zh: "收货地址" },
    "Phone": { es: "Teléfono", fr: "Téléphone", ja: "联系电话", zh: "电话" },
    "Place Order": { es: "Realizar Pedido", fr: "Commander", ja: "注文を確定する", zh: "提交订单" },

    // Product Detail Modal Descriptions & Highlights
    "Our signature everyday coffee bag roasted to a smooth medium finish with gentle cocoa and toasted nut sweetness.": {
        es: "Nuestro café de la casa de tueste medio, suave y con notas dulces de cacao y nuez tostada.",
        fr: "Notre café signature torréfié à point, doux avec des notes de cacao et de noisette grillée.",
        ja: "ココアとローストナッツのやさしい甘みが広がる、毎日飲みやすい中煎りの定番ブレンド。",
        zh: "本店招牌中度烘焙咖啡豆，带有柔和可可与烤坚果的甜香。"
    },
    "Bold, full-bodied dark roast blended specifically for rich espresso shots with a thick golden crema.": {
        es: "Tueste oscuro con cuerpo e intensidad, ideal para espresso con crema dorada y espesa.",
        fr: "Torréfaction foncée et corsée, pensée pour un espresso riche à la crema dorée.",
        ja: "濃厚なクレマと深いコクを引き出す、エスプレッソ専用の深煎りブレンド。",
        zh: "醇厚浓郁的深度烘焙拼配，专为丰富油脂的意式浓缩打造。"
    },
    "Freshly pulled double espresso poured over chilled milk and ice for a smooth, refreshing everyday drink.": {
        es: "Espresso doble recién preparado sobre leche fría y hielo para una bebida refrescante.",
        fr: "Double espresso fraîchement extrait versé sur du lait froid et des glaçons.",
        ja: "淹れたてのダブルエスプレッソを冷たいミルクと氷に注いだ爽やかな一杯。",
        zh: "新鲜双份浓缩倒入冰牛奶与冰块中，清爽顺滑。"
    },
    "Bright and clean light-roast bag crafted for easy morning cups with delicate citrus and honey notes.": {
        es: "Café de tueste ligero, limpio y brillante con suaves notas de cítricos y miel.",
        fr: "Torréfaction légère et lumineuse aux notes délicates d'agrumes et de miel.",
        ja: "柑橘とはちみつのほのかな香り。朝にぴったりの軽やかな浅煎り。",
        zh: "明亮干净的浅度烘焙，带柔和柑橘与蜂蜜香气，适合晨间享用。"
    },
    "A balanced classic made with one rich shot of espresso, warm steamed milk, and a thick layer of soft foam.": {
        es: "Un clásico equilibrado con espresso intenso, leche vaporizada y espuma cremosa.",
        fr: "Un grand classique équilibré mêlant espresso, lait chaud et mousse onctueuse.",
        ja: "濃厚なエスプレッソと温かいミルク、ふんわり厚いフォームが調和する定番ドリンク。",
        zh: "一份浓郁浓缩搭配温热蒸奶与绵密奶泡，经典平衡。"
    },
    "Simple chilled black coffee brewed slowly and poured over ice for a crisp, smooth cup with zero bitterness.": {
        es: "Café negro frío preparado lentamente y servido con hielo, suave y sin amargor.",
        fr: "Café noir infusé doucement et servi sur glace, net et sans amertume.",
        ja: "雑味なくすっきり仕上げた、氷たっぷりのコールドブラックコーヒー。",
        zh: "慢萃冰爽黑咖啡，顺滑清爽，几乎无苦涩。"
    },
    "A balanced stainless steel gooseneck kettle designed to give you a slow, steady stream of hot water for pour-over coffee.": {
        es: "Hervidor de acero inoxidable con cuello de cisne equilibrado para verter agua de forma lenta y constante.",
        fr: "Bouilloire col de cygne en acier inoxydable conçue pour un versement lent et régulier.",
        ja: "お湯を細く均一に注げる、バランスの良いステンレス製ドリップケトル。",
        zh: "不锈钢细口壶设计，助您稳定缓慢地注水手冲。"
    },
    "Classic hourglass glass pour-over carafe with a removable wooden collar that brews clean, flavorful cups for sharing.": {
        es: "Jarra clásica de cristal con collar de madera desmontable para preparar un café limpio para compartir.",
        fr: "Carafe sablier en verre avec collier en bois amovible pour un café filtre limpide à partager.",
        ja: "取り外し可能な木製カラー付き。みんなとシェアしやすい澄んだ味わいのガラスサーバー。",
        zh: "经典沙漏型玻璃壶配可拆卸木质隔热环，适合多人分享干净风味。"
    },
    "Compact steel hand grinder with a walnut knob that grinds fresh coffee beans smoothly without electricity or loud noise.": {
        es: "Molinillo manual compacto de acero con pomo de nogal que muele sin electricidad ni ruido.",
        fr: "Moulin manuel compact en acier avec poignée en noyer, silencieux et sans électricité.",
        ja: "電気不要で静かに豆を挽ける、ウォールナット製ノブ付きコンパクトミル。",
        zh: "小巧钢制手摇磨豆机配胡桃木旋钮，无需插电，静音顺畅。"
    },
    "Slim matte-black digital scale with a clear LED readout and built-in brew timer so every cup tastes consistent.": {
        es: "Báscula digital delgada en negro mate con pantalla LED clara y temporizador integrado.",
        fr: "Balance numérique fine noir mat avec écran LED clair et minuteur intégré.",
        ja: "くっきりしたLED表示とタイマーで、毎回安定したレシピ通りに抽出できます。",
        zh: "纤薄哑光黑电子秤，清晰 LED 屏显与内置计时器，保证每杯稳定一致。"
    },
    "A simple, durable French press with a fine steel mesh plunger that makes rich, full-bodied coffee without needing paper filters.": {
        es: "Prensa francesa sencilla y resistente con filtro de malla fina para café con cuerpo sin filtros de papel.",
        fr: "Cafetière à piston simple et durable à filtre fin pour un café corsé sans filtre papier.",
        ja: "細かいスチールメッシュで、紙フィルターなしでもコク豊かなコーヒーが淹れられます。",
        zh: "简约耐用的法压壶配细密钢网滤芯，无需滤纸即可萃出饱满口感。"
    },
    "Classic octagonal stovetop brewer that uses gentle steam pressure to make bold, espresso-style coffee right on your kitchen stove.": {
        es: "Cafetera octagonal clásica que usa presión de vapor para preparar café intenso estilo espresso en la estufa.",
        fr: "Cafetière octogonale classique utilisant la vapeur pour un café corsé directement sur le feu.",
        ja: "蒸気圧で濃厚なエスプレッソ風コーヒーをガス・電熱コンロで手軽に抽出できます。",
        zh: "经典八角炉灶摩卡壶，利用柔和蒸汽压力在家煮出浓郁意式风味。"
    },

    // Product Detail Modal Categories & Highlights
    "Equipment · Stainless Steel": {
        es: "Equipo · Acero Inoxidable",
        fr: "Équipement · Acier Inoxydable",
        ja: "器具 · ステンレススチール",
        zh: "器具 · 不锈钢"
    },
    "Equipment · Pour-Over Carafe": {
        es: "Equipo · Jarra de Filtrado",
        fr: "Équipement · Carafe Filtre",
        ja: "器具 · ドリップカラフェ",
        zh: "器具 · 手冲玻璃壶"
    },
    "Equipment · Adjustable Burr": {
        es: "Equipo · Muelas Ajustables",
        fr: "Équipement · Meules Réglables",
        ja: "器具 · 調整式コニカル刃",
        zh: "器具 · 可调磨芯"
    },
    "Equipment · Built-In Timer": {
        es: "Equipo · Temporizador Integrado",
        fr: "Équipement · Minuteur Intégré",
        ja: "器具 · タイマー内蔵",
        zh: "器具 · 内置计时器"
    },
    "Equipment · Glass & Steel": {
        es: "Equipo · Cristal y Acero",
        fr: "Équipement · Verre et Acier",
        ja: "器具 · ガラス＆スチール",
        zh: "器具 · 玻璃与钢"
    },
    "Equipment · Stovetop Brewer": {
        es: "Equipo · Para Estufa",
        fr: "Équipement · Sur Feu",
        ja: "器具 · 直火式メーカー",
        zh: "器具 · 炉灶咖啡壶"
    },
    "Size: 250g bag (whole bean or ground)": {
        es: "Tamaño: Bolsa de 250 g (grano entero o molido)",
        fr: "Format : Paquet de 250 g (grains entiers ou moulu)",
        ja: "内容量: 250g（豆のまま・挽き豆）",
        zh: "规格：250g 袋装（整豆或咖啡粉）"
    },
    "Size: 250g bag (whole bean or espresso grind)": {
        es: "Tamaño: Bolsa de 250 g (grano entero o molienda espresso)",
        fr: "Format : Paquet de 250 g (grains entiers ou mouture espresso)",
        ja: "内容量: 250g（豆のまま・エスプレッソ挽き）",
        zh: "规格：250g 袋装（整豆或意式细粉）"
    },
    "Size: 16oz cold cup": {
        es: "Tamaño: Vaso frío de 16 oz",
        fr: "Format : Gobelet froid 16 oz",
        ja: "サイズ: 16oz アイスカップ",
        zh: "规格：16oz 冷饮杯"
    },
    "Size: 8oz hot cup": {
        es: "Tamaño: Taza caliente de 8 oz",
        fr: "Format : Tasse chaude 8 oz",
        ja: "サイズ: 8oz ホットカップ",
        zh: "规格：8oz 热饮杯"
    },
    "Roast Level: Medium": {
        es: "Nivel de tueste: Medio",
        fr: "Torréfaction : Moyenne",
        ja: "焙煎度: 中煎り",
        zh: "烘焙度：中度烘焙"
    },
    "Roast Level: Dark": {
        es: "Nivel de tueste: Oscuro",
        fr: "Torréfaction : Foncée",
        ja: "焙煎度: 深煎り",
        zh: "烘焙度：深度烘焙"
    },
    "Roast Level: Light": {
        es: "Nivel de tueste: Ligero",
        fr: "Torréfaction : Légère",
        ja: "焙煎度: 浅煎り",
        zh: "烘焙度：浅度烘焙"
    },
    "Flavor Notes: Milk chocolate, almond, soft caramel": {
        es: "Notas: Chocolate con leche, almendra, caramelo suave",
        fr: "Notes : Chocolat au lait, amande, caramel doux",
        ja: "フレーバー: ミルクチョコレート、アーモンド、やさしいキャラメル",
        zh: "风味：牛奶巧克力、杏仁、柔和焦糖"
    },
    "Flavor Notes: Dark chocolate, roasted walnut, brown sugar": {
        es: "Notas: Chocolate oscuro, nuez tostada, azúcar moreno",
        fr: "Notes : Chocolat noir, noix grillée, cassonade",
        ja: "フレーバー: ダークチョコレート、ローストウォールナッツ、黒糖",
        zh: "风味：黑巧克力、烤核桃、红糖"
    },
    "Flavor Notes: Honey, soft citrus, crisp finish": {
        es: "Notas: Miel, cítricos suaves, final limpio",
        fr: "Notes : Miel, agrumes doux, finale vive",
        ja: "フレーバー: はちみつ、ほのかな柑橘、すっきりした後味",
        zh: "风味：蜂蜜、柔和柑橘、清爽尾韵"
    },
    "Best For: Drip machine, pour-over, or French press": {
        es: "Ideal para: Cafetera de goteo, filtrado o prensa francesa",
        fr: "Idéal pour : Cafetière filtre, pour-over ou piston",
        ja: "おすすめ抽出: コーヒーメーカー、ハンドドリップ、フレンチプレス",
        zh: "适用器具：滴滤机、手冲壶或法压壶"
    },
    "Best For: Espresso machine or stovetop moka pot": {
        es: "Ideal para: Máquina de espresso o cafetera moka",
        fr: "Idéal pour : Machine espresso ou cafetière moka",
        ja: "おすすめ抽出: エスプレッソマシン、モカポット",
        zh: "适用器具：意式咖啡机或摩卡壶"
    },
    "Best For: Pour-over dripper or filter coffee": {
        es: "Ideal para: Método filtrado o café de filtro",
        fr: "Idéal pour : Filtre manuel ou cafetière filtre",
        ja: "おすすめ抽出: ハンドドリップ、フィルターコーヒー",
        zh: "适用器具：手冲滤杯或滴滤咖啡"
    },
    "Served: Over clear ice": {
        es: "Servido: Con hielo cristalino",
        fr: "Servi : Sur glaçons limpides",
        ja: "提供方法: クリアアイス入り",
        zh: "出品方式：加晶莹冰块"
    },
    "Served: Hot and ready to drink": {
        es: "Servido: Caliente y listo para beber",
        fr: "Servi : Chaud et prêt à déguster",
        ja: "提供方法: ホットですぐに飲めます",
        zh: "出品方式：热饮即享"
    },
    "Milk: Fresh whole milk (oat milk optional)": {
        es: "Leche: Entera fresca (leche de avena opcional)",
        fr: "Lait : Lait entier frais (lait d'avoine en option)",
        ja: "ミルク: フレッシュミルク（オーツミルク変更可）",
        zh: "牛奶：新鲜全脂奶（可选燕麦奶）"
    },
    "Sweetness: Unsweetened by default": {
        es: "Dulzor: Sin azúcar por defecto",
        fr: "Sucre : Non sucré par défaut",
        ja: "甘さ: デフォルトは無糖",
        zh: "甜度：默认无糖"
    },
    "Style: Equal parts espresso, milk, and foam": {
        es: "Estilo: Partes iguales de espresso, leche y espuma",
        fr: "Style : Parts égales d'espresso, lait et mousse",
        ja: "スタイル: エスプレッソ・ミルク・フォームを同量",
        zh: "风格：浓缩、牛奶与奶泡等比调和"
    },
    "Taste: Creamy, lightly sweet, bold coffee finish": {
        es: "Sabor: Cremoso, ligeramente dulce y con carácter",
        fr: "Goût : Crémeux, légèrement doux, finale intense",
        ja: "味わい: クリーミーでほんのり甘く、しっかりしたコク",
        zh: "口感：绵密微甜，咖啡余韵醇厚"
    },
    "Style: Chilled black coffee": {
        es: "Estilo: Café negro frío",
        fr: "Style : Café noir frais",
        ja: "スタイル: アイスブラックコーヒー",
        zh: "风格：冰爽黑咖啡"
    },
    "Caffeine: Medium to high": {
        es: "Cafeína: Media a alta",
        fr: "Caféine : Moyenne à élevée",
        ja: "カフェイン: 中〜高",
        zh: "咖啡因：中至偏高"
    },
    "Extras: Add milk or syrup upon request": {
        es: "Extras: Leche o jarabe a petición",
        fr: "Options : Lait ou sirop sur demande",
        ja: "トッピング: ご希望でミルクやシロップを追加可",
        zh: "加料：可按需添加牛奶或糖浆"
    },
    "Capacity: 800ml": {
        es: "Capacidad: 800 ml",
        fr: "Capacité : 800 ml",
        ja: "容量: 800ml",
        zh: "容量：800ml"
    },
    "Capacity: 600ml (makes 2 to 4 cups)": {
        es: "Capacidad: 600 ml (2 a 4 tazas)",
        fr: "Capacité : 600 ml (2 à 4 tasses)",
        ja: "容量: 600ml（2〜4杯分）",
        zh: "容量：600ml（约 2 至 4 杯）"
    },
    "Capacity: Up to 25g of whole beans": {
        es: "Capacidad: Hasta 25 g de grano entero",
        fr: "Capacité : Jusqu'à 25 g de grains entiers",
        ja: "容量: コーヒー豆 最大25g",
        zh: "容量：最多容纳 25g 咖啡豆"
    },
    "Capacity: 600ml (2 to 3 cups)": {
        es: "Capacidad: 600 ml (2 a 3 tazas)",
        fr: "Capacité : 600 ml (2 à 3 tasses)",
        ja: "容量: 600ml（2〜3杯分）",
        zh: "容量：600ml（约 2 至 3 杯）"
    },
    "Capacity: 3-cup size (about 150ml)": {
        es: "Capacidad: 3 tazas (unos 150 ml)",
        fr: "Capacité : 3 tasses (environ 150 ml)",
        ja: "容量: 3カップサイズ（約150ml）",
        zh: "容量：3 杯份（约 150ml）"
    },
    "Material: Brushed stainless steel with oak handle": {
        es: "Material: Acero inoxidable cepillado con asa de roble",
        fr: "Matériau : Acier inoxydable brossé avec poignée en chêne",
        ja: "素材: ヘアラインステンレス・オーク材ハンドル",
        zh: "材质：拉丝不锈钢配橡木手柄"
    },
    "Material: Heat-resistant borosilicate glass": {
        es: "Material: Cristal borosilicato resistente al calor",
        fr: "Matériau : Verre borosilicate résistant à la chaleur",
        ja: "素材: 耐熱ホウケイ酸ガラス",
        zh: "材质：耐热高硼硅玻璃"
    },
    "Material: Borosilicate glass, steel frame, oak lid": {
        es: "Material: Cristal borosilicato, marco de acero y tapa de roble",
        fr: "Matériau : Verre borosilicate, cadre acier et couvercle chêne",
        ja: "素材: 耐熱ガラス、スチールフレーム、オーク材の蓋",
        zh: "材质：高硼硅玻璃、钢制框架、橡木壶盖"
    },
    "Material: Brushed aluminum with dark wood handle": {
        es: "Material: Aluminio cepillado con asa de madera oscura",
        fr: "Matériau : Aluminium brossé avec poignée en bois foncé",
        ja: "素材: ブラッシュドアルミ・ダークウッドハンドル",
        zh: "材质：拉丝铝配深色木柄"
    },
    "Spout: Curved gooseneck for precise pouring": {
        es: "Boquilla: Cuello de cisne curvo para vertido preciso",
        fr: "Bec : Col de cygne courbé pour un versement précis",
        ja: "注ぎ口: 精密に注げるカーブ細口ノズル",
        zh: "壶嘴：弯曲细口设计，控水精准"
    },
    "Heat Source: Safe for gas, electric, and induction": {
        es: "Calor: Apto para gas, eléctrica e inducción",
        fr: "Chauffe : Compatible gaz, électrique et induction",
        ja: "対応熱源: ガス・電気・IH対応",
        zh: "适用热源：燃气、电炉及电磁炉"
    },
    "Heat Source: Safe for gas and electric stoves": {
        es: "Calor: Apto para estufas de gas y eléctricas",
        fr: "Chauffe : Compatible gaz et plaques électriques",
        ja: "対応熱源: ガスコンロ・電熱コンロ対応",
        zh: "适用热源：燃气灶及电炉"
    },
    "Collar: Removable light wood grip with leather tie": {
        es: "Collar: Agarre de madera clara desmontable con lazo de cuero",
        fr: "Collier : Poignée en bois clair amovible avec lien en cuir",
        ja: "カラー: 取り外し可能な木製グリップ（革ひも付き）",
        zh: "隔热环：可拆卸浅木手柄配皮绳"
    },
    "Filters: Works with standard cone paper filters": {
        es: "Filtros: Compatible con filtros de papel cónicos estándar",
        fr: "Filtres : Compatible avec les filtres papier coniques standard",
        ja: "フィルター: 市販の円すいペーパーフィルター対応",
        zh: "滤纸：适配标准锥形滤纸"
    },
    "Burrs: Durable stainless steel conical burrs": {
        es: "Muelas: Cónicas duraderas de acero inoxidable",
        fr: "Meules : Coniques durables en acier inoxydable",
        ja: "刃: 耐久性の高いステンレス製コニカル刃",
        zh: "磨芯：耐用不锈钢锥形刀盘"
    },
    "Settings: Adjustable dial (fine to coarse grind)": {
        es: "Ajustes: Dial regulable (molienda fina a gruesa)",
        fr: "Réglages : Molette réglable (mouture fine à grossière)",
        ja: "調整: 細挽き〜粗挽きの調整ダイヤル付き",
        zh: "调节：旋钮调节细磨至粗磨"
    },
    "Body: Easy-grip brushed metal cylinder": {
        es: "Cuerpo: Cilindro de metal cepillado fácil de sujetar",
        fr: "Corps : Cylindre en métal brossé facile à saisir",
        ja: "本体: 握りやすいブラッシュドメタル製",
        zh: "机身：防滑易握拉丝金属圆筒"
    },
    "Accuracy: Measures down to 0.1g (max 2kg)": {
        es: "Precisión: Mide desde 0.1 g (máx. 2 kg)",
        fr: "Précision : Mesure au 0,1 g (max. 2 kg)",
        ja: "精度: 0.1g単位（最大2kg）",
        zh: "精度：0.1g 起测（最大 2kg）"
    },
    "Timer: Built-in stopwatch for pour-over & espresso": {
        es: "Temporizador: Cronómetro integrado para filtrado y espresso",
        fr: "Minuteur : Chronomètre intégré pour filtre et espresso",
        ja: "タイマー: ドリップ・エスプレッソ用ストップウォッチ内蔵",
        zh: "计时：内置手冲与意式秒表"
    },
    "Display: Bright easy-to-read LED numbers": {
        es: "Pantalla: Números LED brillantes y fáciles de leer",
        fr: "Écran : Chiffres LED lumineux et lisibles",
        ja: "表示: 見やすい高輝度LEDデジタル表示",
        zh: "显示：明亮易读 LED 数字屏"
    },
    "Power: USB rechargeable battery with rubber pad": {
        es: "Energía: Batería recargable USB con base de goma",
        fr: "Alimentation : Batterie rechargeable USB avec tapis en silicone",
        ja: "電源: USB充電式バッテリー（耐熱ゴムパッド付）",
        zh: "供电：USB 充电电池配隔热硅胶垫"
    },
    "Filter: Reusable double-layer stainless steel mesh": {
        es: "Filtro: Malla doble reutilizable de acero inoxidable",
        fr: "Filtre : Double grille inox réutilisable",
        ja: "フィルター: 洗って使える二重ステンレスメッシュ",
        zh: "滤网：可重复使用双层不锈钢滤网"
    },
    "Cleaning: Easy to take apart and rinse": {
        es: "Limpieza: Fácil de desmontar y enjuagar",
        fr: "Entretien : Facile à démonter et à rincer",
        ja: "お手入れ: 分解して簡単に水洗い可能",
        zh: "清洁：易于拆洗冲洗"
    },
    "Style: Strong, rich coffee for lattes or straight shots": {
        es: "Estilo: Café fuerte y rico para lattes o solo",
        fr: "Style : Café fort et riche pour lattes ou pur",
        ja: "スタイル: ラテやそのままに最適な濃厚コーヒー",
        zh: "风格：浓郁咖啡液，适合做拿铁或直饮"
    },

    // Product Detail Modal How to Use / Enjoy
    "Use 15g of ground coffee with 250ml of hot water (92°C) and brew for about 3 minutes.": {
        es: "Usa 15 g de café molido con 250 ml de agua caliente (92°C) y deja infusionar unos 3 minutos.",
        fr: "Utilisez 15 g de café moulu avec 250 ml d'eau chaude (92 °C) et infusez environ 3 minutes.",
        ja: "コーヒー粉15gに92°Cのお湯250mlを注ぎ、約3分かけて抽出してください。",
        zh: "取 15g 咖啡粉，搭配 250ml 92°C 热水冲煮约 3 分钟。"
    },
    "Use 18g of finely ground coffee to extract a 36ml double espresso shot in 25 to 30 seconds.": {
        es: "Usa 18 g de café molido fino para extraer un espresso doble de 36 ml en 25 a 30 segundos.",
        fr: "Utilisez 18 g de café finement moulu pour extraire un double espresso de 36 ml en 25 à 30 secondes.",
        ja: "極細挽きの粉18gを使い、25〜30秒かけて36mlのダブルエスプレッソを抽出してください。",
        zh: "取 18g 细研磨咖啡粉，在 25 至 30 秒内萃取 36ml 双份浓缩。"
    },
    "Stir gently before drinking so the espresso and chilled milk blend evenly. Best enjoyed fresh.": {
        es: "Remueve suavemente antes de beber para mezclar el espresso y la leche fría. Mejor recién hecho.",
        fr: "Mélangez doucement avant de boire pour marier l'espresso et le lait froid. À déguster frais.",
        ja: "よく混ぜてエスプレッソと冷たいミルクをなじませ、淹れたてをお召し上がりください。",
        zh: "饮用前轻搅使浓缩与冰牛奶融合，现做风味最佳。"
    },
    "Rinse your paper filter first, then brew 15g of coffee slowly with 250ml of hot water.": {
        es: "Enjuaga primero el filtro de papel y prepara 15 g de café lentamente con 250 ml de agua caliente.",
        fr: "Rincez d'abord le filtre papier puis infusez lentement 15 g de café avec 250 ml d'eau chaude.",
        ja: "ペーパーフィルターを湯通ししてから、粉15gに250mlのお湯をゆっくり注いでください。",
        zh: "先润湿滤纸，再取 15g 咖啡粉，分次缓慢注入 250ml 热水。"
    },
    "Drink while warm through the top layer of foam to taste the espresso and creamy milk together.": {
        es: "Bébela tibia a través de la espuma para disfrutar juntos el espresso y la leche cremosa.",
        fr: "Dégustez chaud à travers la mousse pour savourer ensemble l'espresso et le lait crémeux.",
        ja: "温かいうちにフォーム越しに飲むと、エスプレッソとミルクの一体感が楽しめます。",
        zh: "趁热穿过绵密奶泡饮用，同时感受浓缩与丝滑牛奶。"
    },
    "Enjoy straight over ice for a crisp coffee flavor, or pour in a splash of cold milk.": {
        es: "Disfrútalo solo con hielo para un sabor limpio, o añade un toque de leche fría.",
        fr: "Savourez-le pur sur glace pour un goût net, ou ajoutez un nuage de lait froid.",
        ja: "そのまま氷でキレのある味わいを楽しむか、お好みで冷たいミルクを少し加えてください。",
        zh: "加冰直饮清爽干净，也可按口味加入少许冰牛奶。"
    },
    "Fill with clean water, heat to around 92°C, and pour in gentle circles over your coffee grounds.": {
        es: "Llena con agua limpia, calienta a unos 92°C y vierte en círculos suaves sobre el café molido.",
        fr: "Remplissez d'eau propre, chauffez vers 92 °C et versez en cercles réguliers sur la mouture.",
        ja: "きれいな水を入れて約92°Cに沸かし、コーヒー粉にゆっくり円を描くように注いでください。",
        zh: "加入清水加热至约 92°C，在咖啡粉上均匀画圈缓慢注水。"
    },
    "Place a paper filter inside, rinse with hot water, add medium-ground coffee, and pour water slowly in stages.": {
        es: "Coloca un filtro de papel, enjuágalo con agua caliente, añade café molido medio y vierte el agua por etapas.",
        fr: "Placez un filtre papier, rincez-le à l'eau chaude, ajoutez une mouture moyenne et versez par étapes.",
        ja: "ペーパーフィルターをセットして湯通しし、中挽きの粉を入れて数回に分けてお湯を注いでください。",
        zh: "放入滤纸并用热水润洗，加入中度研磨咖啡粉，分段缓慢注水。"
    },
    "Turn the bottom dial to choose your grind size, fill with whole beans, and turn the crank evenly.": {
        es: "Gira el dial inferior para elegir la molienda, añade granos enteros y gira la manivela con ritmo constante.",
        fr: "Tournez la molette inférieure pour régler la mouture, ajoutez les grains et tournez la manivelle régulièrement.",
        ja: "底面のダイヤルで挽き目を調整し、豆を入れてハンドルを一定のペースで回してください。",
        zh: "旋转底部刻度盘选择粗细，倒入咖啡豆后匀速摇动手柄。"
    },
    "Place your dripper on the scale, press tare to reset to zero, add coffee grounds, and start the timer as you pour.": {
        es: "Coloca tu gotero en la báscula, pulsa tara para poner a cero, añade el café e inicia el cronómetro al verter.",
        fr: "Posez votre filtre sur la balance, faites la tare, ajoutez la mouture et lancez le minuteur en versant.",
        ja: "ドリッパーを乗せて風袋引き（ゼロリセット）し、粉を入れたら注水と同時にタイマーを開始してください。",
        zh: "将滤杯放上电子秤归零，加入咖啡粉，注水同时开启计时。"
    },
    "Add coarsely ground coffee, pour in hot water (92°C), stir gently, wait 4 minutes, then press the plunger down slowly.": {
        es: "Añade café molido grueso, vierte agua caliente (92°C), remueve, espera 4 minutos y baja el émbolo despacio.",
        fr: "Ajoutez une mouture grossière, versez l'eau à 92 °C, remuez, patientez 4 minutes puis pressez lentement.",
        ja: "粗挽きの粉に92°Cのお湯を注ぎ、軽く混ぜて4分待った後、プランジャーをゆっくり下げてください。",
        zh: "加入粗研磨咖啡粉，倒入 92°C 热水轻搅，静置 4 分钟后缓慢下压滤杆。"
    },
    "Fill the bottom chamber with warm water below the valve, fill the basket with medium-fine grounds, screw tight, and heat on low.": {
        es: "Llena la base con agua tibia bajo la válvula, llena el filtro con molienda media-fina, enrosca bien y calienta a fuego bajo.",
        fr: "Remplissez la base d'eau tiède sous la valve, garnissez le panier de mouture moyenne-fine, vissez et chauffez à feu doux.",
        ja: "下部タンクの安全弁より下までぬるま湯を入れ、中細挽きの粉を詰めてしっかり閉め、弱火で加熱してください。",
        zh: "在下壶安全阀以下注入温水，粉槽装入中细研磨粉，拧紧后小火加热。"
    }
};

function getCurrentLang() {
    return localStorage.getItem("bb_lang") || "en";
}

function t(text) {
    const lang = getCurrentLang();
    if (lang === "en" || !text) return text;
    const entry = SITE_TRANSLATIONS[text];
    return (entry && entry[lang]) ? entry[lang] : text;
}

const _bbOrigTextNodes = new WeakMap();
const _bbOrigPlaceholders = new WeakMap();
const _bbOrigTitle = document.title;

function applyLanguage(lang) {
    const activeLang = ["en", "es", "fr", "ja", "zh"].includes(lang) ? lang : "en";
    document.documentElement.lang = activeLang;

    // Page title
    if (activeLang === "en") {
        document.title = _bbOrigTitle;
    } else {
        const titleEntry = SITE_TRANSLATIONS[_bbOrigTitle];
        document.title = (titleEntry && titleEntry[activeLang]) ? titleEntry[activeLang] : _bbOrigTitle;
    }

    // All visible text nodes on the page (skip script, style, and language switcher itself)
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            const tag = parent.tagName;
            if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
            if (parent.closest("#languageSelect")) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    let node;
    while ((node = walker.nextNode())) {
        if (!_bbOrigTextNodes.has(node)) {
            _bbOrigTextNodes.set(node, node.nodeValue);
        }
        const origRaw = _bbOrigTextNodes.get(node);
        const origTrimmed = origRaw.trim();
        if (!origTrimmed) continue;

        if (activeLang === "en") {
            node.nodeValue = origRaw;
        } else {
            const entry = SITE_TRANSLATIONS[origTrimmed];
            if (entry && entry[activeLang]) {
                const lead = origRaw.match(/^\s*/)[0];
                const trail = origRaw.match(/\s*$/)[0];
                node.nodeValue = lead + entry[activeLang] + trail;
            }
        }
    }

    // Input placeholders
    document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
        if (!_bbOrigPlaceholders.has(el)) {
            _bbOrigPlaceholders.set(el, el.getAttribute("placeholder"));
        }
        const orig = _bbOrigPlaceholders.get(el);
        if (activeLang === "en") {
            el.setAttribute("placeholder", orig);
        } else {
            const entry = SITE_TRANSLATIONS[orig];
            el.setAttribute("placeholder", (entry && entry[activeLang]) ? entry[activeLang] : orig);
        }
    });

    // Re-render dynamic cart text if on cart.html
    renderCartPage();
}

// 11. Run on page load
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();

    // Language select
    const langSelect = document.getElementById("languageSelect");
    const savedLang = getCurrentLang();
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
            const lang = getCurrentLang();
            const templates = {
                en: `Thank you, ${name}! Order ${orderId} is confirmed.`,
                es: `¡Gracias, ${name}! El pedido ${orderId} está confirmado.`,
                fr: `Merci, ${name} ! La commande ${orderId} est confirmée.`,
                ja: `${name}様、ありがとうございます！ご注文 ${orderId} を承りました。`,
                zh: `感谢您，${name}！订单 ${orderId} 已确认。`
            };
            msg.className = "alert alert-success mt-3";
            msg.textContent = templates[lang] || templates.en;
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
            const eventTitle = t(document.getElementById("evSelect").value);
            const msg = document.getElementById("eventMsg");
            const lang = getCurrentLang();
            const templates = {
                en: `Registered ${name} for "${eventTitle}". See you at the roastery!`,
                es: `${name} quedó registrado en "${eventTitle}". ¡Nos vemos en el tostador!`,
                fr: `${name} est inscrit(e) à « ${eventTitle} ». À bientôt à la brûlerie !`,
                ja: `${name}様を「${eventTitle}」に登録しました。当日お会いしましょう！`,
                zh: `已为 ${name} 报名「${eventTitle}」，期待与您见面！`
            };
            msg.className = "alert alert-success mt-3";
            msg.textContent = templates[lang] || templates.en;
            msg.classList.remove("d-none");
            eventForm.reset();
        });
    }

    // Subscription form on subscription.html
    const subForm = document.getElementById("subscriptionForm");
    if (subForm) {
        subForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const plan = t(document.getElementById("subPlan").value);
            const grind = t(document.getElementById("subGrind").value);
            const email = document.getElementById("subEmail").value.trim();
            const msg = document.getElementById("subMsg");
            const lang = getCurrentLang();
            const templates = {
                en: `Subscription saved: ${plan} (${grind}) for ${email}.`,
                es: `Suscripción guardada: ${plan} (${grind}) para ${email}.`,
                fr: `Abonnement enregistré : ${plan} (${grind}) pour ${email}.`,
                ja: `定期便を登録しました: ${plan}（${grind}） / ${email}`,
                zh: `订阅已保存：${plan}（${grind}），邮箱 ${email}。`
            };
            msg.className = "alert alert-success mt-3";
            msg.textContent = templates[lang] || templates.en;
            msg.classList.remove("d-none");
            subForm.reset();
        });
    }
});
