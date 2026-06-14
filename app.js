// ==========================================================================
// PRODUCT CATALOG DATA
// ==========================================================================
const PRODUCTS = [
    {
        id: 1,
        title: "كوب سيراميك يدوي أنيق",
        category: "kitchen",
        categoryName: "أدوات المطبخ",
        price: 10,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80",
        description: "كوب سيراميك مصنوع يدوياً بتصميم عصري وألوان ترابية دافئة. مثالي للقهوة المختصة والشاي، ويتحمل درجات الحرارة العالية بأمان في الميكروويف وغسالة الأطباق.",
        specs: ["السعة: 320 مل", "المادة: سيراميك فاخر", "صنع يدوي بالكامل", "آمن للميكروويف"]
    },
    {
        id: 2,
        title: "سماعات أذن سلكية HD مع ميكروفون",
        category: "electronics",
        categoryName: "إكسسوارات الجوال",
        price: 10,
        rating: 4.5,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
        description: "سماعة أذن سلكية تقدم جودة صوت استثنائية ونقية مع عزل ممتاز للضوضاء الخارجية. تحتوي على ميكروفون مدمج عالي الوضوح للمكالمات وأزرار للتحكم بالصوت والموسيقى.",
        specs: ["منفذ التوصيل: AUX 3.5mm", "طول السلك: 1.2 متر", "صوت ستيريو عالي الدقة", "ميكروفون مدمج للمكالمات"]
    },
    {
        id: 3,
        title: "حامل جوال مغناطيسي للسيارة",
        category: "electronics",
        categoryName: "إكسسوارات الجوال",
        price: 10,
        rating: 4.7,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=600&auto=format&fit=crop&q=80",
        description: "قاعدة تثبيت مغناطيسية قوية للغاية ومقاومة للاهتزازات، يتم تركيبها على فتحة مكيف السيارة بسهولة. تدور بزاوية 360 درجة لتوفر لك أفضل زاوية رؤية أثناء القيادة.",
        specs: ["قوة الجذب: مغناطيس نيوديميوم N52", "دوران 360 درجة", "حجم مدمج لا يعيق تدفق الهواء", "يتضمن قطعتين معدنيتين للجوال"]
    },
    {
        id: 4,
        title: "منظم مكتب خشبي صديق للبيئة",
        category: "stationery",
        categoryName: "القرطاسية والمكتب",
        price: 10,
        rating: 4.6,
        reviews: 84,
        image: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?w=600&auto=format&fit=crop&q=80",
        description: "منظم مكتبي مصنوع من خشب الخيزران الطبيعي. يحتوي على عدة أقسام لتنظيم الأقلام، البطاقات، الملاحظات اللاصقة والملحقات المكتبية الصغيرة بشكل مرتب وجذاب.",
        specs: ["المادة: خشب الخيزران الطبيعي", "عدد الأقسام: 4 أقسام", "الوزن خفيف ومتين", "الأبعاد: 12 × 10 × 8 سم"]
    },
    {
        id: 5,
        title: "دفتر ملاحظات جلدي كلاسيكي فاخر",
        category: "stationery",
        categoryName: "القرطاسية والمكتب",
        price: 10,
        rating: 4.9,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&auto=format&fit=crop&q=80",
        description: "دفتر ملاحظات بغلاف جلدي ناعم ومقاوم للماء، يحتوي على أوراق مسطرة سميكة عالية الجودة تمنع تسرب حبر القلم. مناسب للكتابة اليومية، الرسم، أو كهدية أنيقة.",
        specs: ["الحجم: A5 (14.8 × 21 سم)", "عدد الصفحات: 100 ورقة (200 صفحة)", "سمك الورق: 100 جرام لكل متر مربع", "شريط مرن للإغلاق"]
    },
    {
        id: 6,
        title: "مرطب شفاه مغذي بزبدة الشيا وجوز الهند",
        category: "personal-care",
        categoryName: "العناية الشخصية",
        price: 10,
        rating: 4.4,
        reviews: 73,
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&auto=format&fit=crop&q=80",
        description: "مرطب شفاه طبيعي 100% غني ب زبدة الشيا العضوية، زيت جوز الهند وفيتامين E. يمنح شفتيك ترطيباً عميقاً يدوم طوال اليوم ويحميهما من الجفاف والتشقق.",
        specs: ["الحجم: 15 جرام", "المكونات: طبيعية وعضوية", "خالٍ من البارابين والعطور الاصطناعية", "رائحة جوز الهند اللطيفة"]
    },
    {
        id: 7,
        title: "كريم مغذي ومرطب لليدين بخلاصة الصبار",
        category: "personal-care",
        categoryName: "العناية الشخصية",
        price: 10,
        rating: 4.7,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&auto=format&fit=crop&q=80",
        description: "كريم ترطيب فائق السرعة لليدين يحتوي على هلام الصبار النقي وفيتامين B5. يمتصه الجلد بسرعة دون ترك أي ملمس دهني، مما يترك يديك ناعمتين ومحميتين.",
        specs: ["الحجم: 75 مل", "خلاصة الصبار الطبيعية", "امتصاص سريع ورطوبة عميقة", "مناسب لجميع أنواع البشرة"]
    },
    {
        id: 8,
        title: "كابل شحن سريع USB-C مقاوم للقطع",
        category: "electronics",
        categoryName: "إكسسوارات الجوال",
        price: 10,
        rating: 4.6,
        reviews: 185,
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
        description: "كابل شحن ونقل بيانات من نوع Type-C مغطى بالنايلون المجدول عالي المتانة لمقاومة الثني والقطع. يدعم الشحن السريع ونقل البيانات الآمن بسرعة عالية.",
        specs: ["الطول: 1.5 متر", "المادة: نايلون مجدول شديد التحمل", "سرعة نقل البيانات: 480Mbps", "قوة الشحن: حتى 3 أمبير"]
    },
    {
        id: 9,
        title: "إضاءة مكتبية LED مرنة USB",
        category: "electronics",
        categoryName: "إكسسوارات الجوال",
        price: 10,
        rating: 4.3,
        reviews: 64,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
        description: "مصباح مكتبي LED صغير الحجم يعمل بمنفذ USB مع عنق مرن قابل للتعديل والتدوير في أي اتجاه. يوفر إضاءة مريحة للعين وخالية من الوميض للقراءة أو العمل الليلي.",
        specs: ["مصدر الطاقة: منفذ USB (5 فولت)", "عدد لمبات LED: 14 لمبة موفرة للطاقة", "ثلاث مستويات سطوع تفاعلية بلمسة واحدة", "عنق مرن بطول 30 سم"]
    },
    {
        id: 10,
        title: "علبة حفظ طعام زجاجية محكمة الإغلاق",
        category: "kitchen",
        categoryName: "أدوات المطبخ",
        price: 10,
        rating: 4.7,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=80",
        description: "حافظة طعام مصنوعة من زجاج البوروسيليكات المقاوم للحرارة العالية والبرودة. تأتي بغطاء بلاستيكي خالٍ من BPA وصمام هواء مانع للتسريب تماماً للمحافظة على طزاجة الأكل.",
        specs: ["السعة: 640 مل", "الزجاج: مقاوم للحرارة حتى 400 درجة مئوية", "غطاء محكم مانع للتسريب 100%", "آمنة لغسالة الصحون والفريزر"]
    },
    {
        id: 11,
        title: "مجموعة مكعبات بناء تفاعلية للأطفال",
        category: "toys",
        categoryName: "ألعاب وهدايا",
        price: 10,
        rating: 4.5,
        reviews: 58,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&auto=format&fit=crop&q=80",
        description: "مجموعة مكعبات بناء ملونة تساعد في تنمية مهارات التفكير الإبداعي والتركيز والتنسيق الحركي لدى الأطفال. مصنوعة من مواد آمنة وغير سامة وصديقة للبيئة.",
        specs: ["عدد القطع: 50 قطعة ملونة", "المادة: بلاستيك ABS آمن وغير سام", "الفئة العمرية: 3 سنوات فما فوق", "تتضمن حقيبة حفظ صغيرة للقطع"]
    },
    {
        id: 12,
        title: "طقم أقلام حبر جاف فاخرة (5 قطع)",
        category: "stationery",
        categoryName: "القرطاسية والمكتب",
        price: 10,
        rating: 4.8,
        reviews: 142,
        image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80",
        description: "مجموعة من خمسة أقلام حبر جاف بتصميم معدني أنيق ومريح في الكتابة. خط رفيع 0.5 مم وحبر ياباني غامق وسلس يتدفق بنعومة دون أي انقطاع.",
        specs: ["عدد الأقلام: 5 أقلام", "سمك السن: 0.5 مم", "لون الحبر: أزرق ملكي غامق", "ملمس ناعم مضاد للانزلاق"]
    },
    {
        id: 13,
        title: "عطر جان ميس (Jean Miss) نسائي فاخر",
        category: "personal-care",
        categoryName: "العناية الشخصية",
        price: 10,
        originalPrice: 140,
        rating: 4.4,
        reviews: 255,
        image: "perfume.jpg",
        description: "عطر جان ميس (Jean Miss) الفاخر بعبوة زجاجية مربعة أنيقة سعة 55 مل (سائل برتقالي عنبري دافئ) مع غطاء معدني مزيّن بسلسلة راقية. يتميز برائحة جذابة ومثيرة تدوم طويلاً، مما يجعله مثالياً للاستخدام اليومي، المناسبات، أو كهدية فاخرة. متوفر الآن بسعر 10 ر.س فقط كعرض ترويجي استثنائي بدلاً من السعر الأصلي!",
        specs: ["السعة: 55 مل تقريباً", "العبوة: زجاجية مربعة بغطاء معدني مزين بسلسلة", "اللون والسائل: برتقالي / عنبري", "الفئة: نسائي (مناسب للإهداء والمناسبات)"]
    },
    {
        id: 14,
        title: "طقم العناية والتشذيب المتكامل للرجال (4 قطع) من WEEME",
        category: "personal-care",
        categoryName: "العناية الشخصية",
        price: 10,
        originalPrice: 269.49,
        rating: 4.6,
        reviews: 5998,
        image: "shaver.jpg",
        description: "طقم العناية باللحية والشعر المتكامل للرجال من العلامة التجارية المرموقة WEEME. تتضمن المجموعة 4 أجهزة كهربائية ذهبية فاخرة: ماكينة قص شعر كهربائية + ماكينة حلاقة كهربائية + أداة تشذيب شعر الأنف الكهربائية + أداة تشذيب دقيقة للتحديد، بالإضافة لجميع ملحقاتها وأمشاط التدريج. مثالية للعناية اليومية في المنزل وللإهداء.",
        specs: ["الماركة: WEEME (المتجر الرسمي)", "محتويات الطقم: 4 أدوات حلاقة وتشذيب كهربائية + ملحقات الشحن والتنظيف", "اللون والتصميم: ذهبي معدني فاخر ومقاوم للانزلاق", "البطارية: قابلة لإعادة الشحن بمنفذ USB"]
    },
    {
        id: 15,
        title: "راوتر وموزع شبكة WiFi 6 لاسلكي AX3000M من TROLINKTEK",
        category: "electronics",
        categoryName: "إكسسوارات الجوال",
        price: 10,
        originalPrice: 325.49,
        rating: 4.7,
        reviews: 1420,
        image: "router.jpg",
        description: "موزع ومقوي شبكة WiFi 6 لاسلكي فائق السرعة AX3000M من العلامة التجارية TROLINKTEK. يدعم بث التردد الثنائي 2.4G و 5.8G بسرعات نقل بيانات خيالية تصل إلى 3000Mbps ومزود بـ 4 هوائيات خارجية قوية لمدى تغطية أوسع، مع تقنية Bluetooth 5.2 وتصميم مجوف احترافي لتبريد الجهاز وتشتيت الحرارة بفعالية.",
        specs: ["الماركة: TROLINKTEK", "التقنية: يدعم WiFi 6 + Bluetooth 5.2", "الترددات: 2.4GHz + 5.8GHz", "السرعة: سرعة نقل بيانات تصل إلى 3000Mbps", "الهوائيات: 4 هوائيات خارجية لتغطية شاملة", "التبريد: تصميم مجوف لتشتيت الحرارة بفعالية"]
    }
];

// ==========================================================================
// APP STATE & CONSTANTS
// ==========================================================================
let cart = JSON.parse(localStorage.getItem('ashara_cart')) || [];
let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'default';
const SHIPPING_COST = 15;

// DOM Selectors
const productsGrid = document.getElementById('products-grid');
const productsCountVal = document.getElementById('products-count-val');
const categoriesList = document.getElementById('categories-list');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');

// Cart Drawer Selectors
const cartDrawer = document.getElementById('cart-drawer');
const cartToggleBtn = document.getElementById('cart-toggle');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartDrawerItems = document.getElementById('cart-drawer-items');
const cartDrawerFooter = document.getElementById('cart-drawer-footer');
const cartBadge = document.getElementById('cart-badge');
const cartTextVal = document.querySelector('.cart-text-val');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartShipping = document.getElementById('cart-shipping');
const cartTotal = document.getElementById('cart-total');

// Views & Routing
const homeView = document.getElementById('home-view');
const productView = document.getElementById('product-view');
const heroSection = document.querySelector('.hero-section');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutModalClose = document.getElementById('checkout-modal-close');
const checkoutTriggerBtn = document.getElementById('checkout-trigger-btn');

// Checkout Wizard Form
const shippingForm = document.getElementById('shipping-form');
const paymentMethods = document.querySelectorAll('.payment-card');
const cardFieldsContainer = document.getElementById('card-fields-container');
const confirmOrderBtn = document.getElementById('confirm-order-btn');
const paymentBackBtn = document.getElementById('payment-back-btn');
const printReceiptBtn = document.getElementById('print-receipt-btn');
const successDoneBtn = document.getElementById('success-done-btn');

// Theme Switcher
const themeToggleBtn = document.getElementById('theme-toggle');

// Toast Container
const toastContainer = document.getElementById('toast-container');

// ==========================================================================
// THEME & INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderProducts();
    updateCartUI();
    setupEventListeners();
    
    // Hash Routing
    window.addEventListener('hashchange', handleRoute);
    handleRoute();
});

// Initialize Theme
function initTheme() {
    const savedTheme = localStorage.getItem('ashara_theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.body.setAttribute('data-theme', 'dark');
    } else {
        document.body.removeAttribute('data-theme');
    }
}

// Toggle Theme
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('ashara_theme', 'light');
        showToast('تم تفعيل الوضع المضيء ✨', 'info');
    } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('ashara_theme', 'dark');
        showToast('تم تفعيل الوضع الداكن 🌙', 'info');
    }
});

// ==========================================================================
// TOAST NOTIFICATIONS
// ==========================================================================
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Choose icon based on type
    let icon = '✔️';
    if (type === 'danger') icon = '❌';
    if (type === 'warning') icon = '⚠️';
    if (type === 'info') icon = '💡';

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    // Slide in, wait, fade out, remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 2500);
}

// ==========================================================================
// PRODUCT RENDERING, FILTERING & SORTING
// ==========================================================================
function renderProducts() {
    // 1. Filter products by category and search query
    let filtered = PRODUCTS.filter(p => {
        const matchesCategory = (currentCategory === 'all' || p.category === currentCategory);
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              p.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // 2. Sort products
    if (currentSort === 'name-asc') {
        filtered.sort((a, b) => a.title.localeCompare(b.title, 'ar'));
    } else if (currentSort === 'rating-desc') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // 3. Render
    productsGrid.innerHTML = '';
    productsCountVal.textContent = filtered.length;

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div class="loading-spinner">
                <span style="font-size: 2.5rem; display: block; margin-bottom: 15px;">🔍</span>
                لا توجد منتجات تطابق بحثك حالياً. حاول استخدام كلمات أخرى.
            </div>
        `;
        return;
    }

    filtered.forEach(p => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-badge-flat">موحد 10 ر.س</div>
            <div class="product-media" onclick="openProductDetails(${p.id})">
                <img src="${p.image}" alt="${p.title}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-cat-tag">${p.categoryName}</span>
                <h3 class="product-title" onclick="openProductDetails(${p.id})">${p.title}</h3>
                <div class="product-rating">
                    <span class="stars">★ ★ ★ ★ ★</span>
                    <span class="rating-val">${p.rating} (${p.reviews} تقييم)</span>
                </div>
                <div class="product-footer">
                    <div class="product-price-box">
                        <span class="price-label">السعر</span>
                        <div class="price-value-container" style="display: flex; align-items: baseline; gap: 4px;">
                            <span class="price-value">${p.price}</span>
                            <span class="price-currency">ر.س</span>
                            ${p.originalPrice ? `<span class="price-original" style="text-decoration: line-through; color: var(--text-muted); font-size: 0.8rem; margin-right: 6px; font-family: var(--font-secondary);">${p.originalPrice} ر.س</span>` : ''}
                        </div>
                    </div>
                    <button class="add-to-cart-btn" onclick="handleAddToCartClick(event, ${p.id})" aria-label="أضف إلى السلة">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Category Filtering handler
categoriesList.addEventListener('click', (e) => {
    if (e.target.classList.contains('category-chip')) {
        // Toggle active status
        document.querySelectorAll('.category-chip').forEach(chip => chip.classList.remove('active'));
        e.target.classList.add('active');
        
        currentCategory = e.target.getAttribute('data-category');
        renderProducts();
    }
});

// Search input handler
let searchTimeout;
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        searchQuery = e.target.value.trim();
        renderProducts();
    }, 300);
});

// Sort select handler
sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
});

// Add to Cart handler directly from catalog cards
function handleAddToCartClick(event, productId) {
    event.stopPropagation(); // Avoid opening details modal
    addToCart(productId, 1);
}

// ==========================================================================
// CART LOGIC & UI UPDATING
// ==========================================================================
function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.product.id === productId);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += qty;
    } else {
        cart.push({ product, quantity: qty });
    }

    saveCart();
    updateCartUI();
    showToast(`تم إضافة "${product.title}" إلى السلة 🛍️`, 'success');
}

function removeFromCart(productId) {
    const index = cart.findIndex(item => item.product.id === productId);
    if (index > -1) {
        const title = cart[index].product.title;
        cart.splice(index, 1);
        saveCart();
        updateCartUI();
        showToast(`تم حذف "${title}" من السلة`, 'warning');
    }
}

function updateCartQuantity(productId, delta) {
    const index = cart.findIndex(item => item.product.id === productId);
    if (index > -1) {
        const newQty = cart[index].quantity + delta;
        if (newQty <= 0) {
            removeFromCart(productId);
        } else {
            cart[index].quantity = newQty;
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('ashara_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Calculate total count and total price
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalPrice = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const hasItems = totalCount > 0;
    const finalTotalPrice = hasItems ? (subtotalPrice + SHIPPING_COST) : 0;

    // Header badge
    cartBadge.textContent = totalCount;
    cartBadge.style.display = hasItems ? 'flex' : 'none';
    cartTextVal.textContent = `السلة (${subtotalPrice} ر.س)`;

    // Drawer list items
    cartDrawerItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartDrawerItems.innerHTML = `
            <div class="empty-cart-message">
                <span class="empty-cart-icon">🛒</span>
                <p>سلة التسوق فارغة حالياً</p>
                <button class="btn btn-secondary btn-sm" onclick="toggleCartDrawer(false)">ابدأ التسوق</button>
            </div>
        `;
        cartDrawerFooter.style.display = 'none';
        return;
    }

    cartDrawerFooter.style.display = 'block';

    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <img src="${item.product.image}" alt="${item.product.title}" class="cart-item-img">
            <div class="cart-item-details">
                <h4>${item.product.title}</h4>
                <div class="cart-item-price">${item.product.price} ر.س</div>
                <div class="cart-item-actions">
                    <div class="qty-controller">
                        <button class="qty-btn minus" onclick="updateCartQuantity(${item.product.id}, -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn plus" onclick="updateCartQuantity(${item.product.id}, 1)">+</button>
                    </div>
                    <button class="item-delete-btn" onclick="removeFromCart(${item.product.id})">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        حذف
                    </button>
                </div>
            </div>
        `;
        cartDrawerItems.appendChild(itemEl);
    });

    // Subtotals and totals
    cartSubtotal.textContent = `${subtotalPrice} ر.س`;
    cartShipping.textContent = `${SHIPPING_COST} ر.س`;
    cartTotal.textContent = `${finalTotalPrice} ر.س`;

    // Checkout Summary Boxes updates
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryShipping = document.getElementById('summary-shipping');
    const summaryTotal = document.getElementById('summary-total');
    
    if (summarySubtotal) summarySubtotal.textContent = `${subtotalPrice} ر.س`;
    if (summaryShipping) summaryShipping.textContent = `${SHIPPING_COST} ر.س`;
    if (summaryTotal) summaryTotal.textContent = `${finalTotalPrice} ر.s`;
}

// ==========================================================================
// DRAWER & MODALS EVENT HANDLERS
// ==========================================================================
function toggleCartDrawer(open) {
    if (open) {
        cartDrawer.parentElement.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        cartDrawer.parentElement.classList.remove('active');
        document.body.style.overflow = '';
    }
}

cartToggleBtn.addEventListener('click', () => toggleCartDrawer(true));
cartCloseBtn.addEventListener('click', () => toggleCartDrawer(false));
cartDrawer.parentElement.addEventListener('click', (e) => {
    if (e.target === cartDrawer.parentElement) toggleCartDrawer(false);
});

// Hash Routing Handlers
function handleRoute() {
    const hash = window.location.hash;
    
    if (hash.startsWith('#product/')) {
        const productId = parseInt(hash.split('/')[1]);
        showProductPage(productId);
    } else {
        showHomePage();
    }
}

function showHomePage() {
    homeView.style.display = 'block';
    productView.style.display = 'none';
    if (heroSection) heroSection.style.display = 'block';
    document.body.style.overflow = '';
}

function openProductDetails(productId) {
    window.location.hash = '#product/' + productId;
}

function showProductPage(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) {
        window.location.hash = '#';
        return;
    }

    if (heroSection) heroSection.style.display = 'none';
    homeView.style.display = 'none';
    productView.style.display = 'block';
    
    // Build lists of specs
    const specsList = product.specs.map(spec => `<li>${spec}</li>`).join('');

    productView.innerHTML = `
        <div class="product-page-card">
            <div class="back-to-store-nav">
                <a href="#" class="btn btn-secondary btn-sm back-btn">
                    <!-- Right arrow for RTL layout back navigation -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    <span>العودة للرئيسية</span>
                </a>
            </div>
            
            <div class="product-details-grid">
                <div class="product-details-gallery">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-details-info">
                    <span class="product-cat-tag">${product.categoryName}</span>
                    <h1 class="product-title">${product.title}</h1>
                    <div class="product-rating" style="margin-bottom:10px;">
                        <span class="stars" style="font-size:1.1rem">★ ★ ★ ★ ★</span>
                        <span class="rating-val">${product.rating} (${product.reviews} تقييم للعملاء)</span>
                    </div>
                    
                    <div class="details-price-badge">
                        <span class="price-val">${product.price} ر.س</span>
                        ${product.originalPrice ? `<span class="price-original" style="text-decoration: line-through; color: var(--text-muted); font-size: 1.1rem; margin-right: 8px; font-family: var(--font-secondary); margin-left: 8px;">${product.originalPrice} ر.س</span>` : ''}
                        <span class="price-tag">سعر موحد</span>
                        <span class="price-tag" style="background:#ccfbf1; color:#0f766e;">شامل الضريبة 🇸🇦</span>
                    </div>

                    <p class="details-desc">${product.description}</p>
                    
                    <div class="details-specs">
                        <h4>مواصفات وتفاصيل المنتج:</h4>
                        <ul>
                            ${specsList}
                        </ul>
                    </div>

                    <div class="details-actions-row">
                        <div class="quantity-picker">
                            <button class="qty-btn" id="page-qty-minus">-</button>
                            <span class="qty-val" id="page-qty-val">1</span>
                            <button class="qty-btn" id="page-qty-plus">+</button>
                        </div>
                        <button class="btn btn-primary" style="flex-grow: 1;" id="page-add-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            <span>إضافة إلى السلة</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Quantity controls logic
    let pageQty = 1;
    const qtyValEl = document.getElementById('page-qty-val');
    
    document.getElementById('page-qty-minus').addEventListener('click', () => {
        if (pageQty > 1) {
            pageQty--;
            qtyValEl.textContent = pageQty;
        }
    });
    
    document.getElementById('page-qty-plus').addEventListener('click', () => {
        pageQty++;
        qtyValEl.textContent = pageQty;
    });

    document.getElementById('page-add-btn').addEventListener('click', () => {
        addToCart(product.id, pageQty);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}



// ==========================================================================
// CHECKOUT WIZARD FLOW
// ==========================================================================
let checkoutStep = 1;

function toggleCheckoutModal(open) {
    if (open) {
        // Validation: Must have items in cart to checkout
        if (cart.length === 0) {
            showToast('سلة التسوق فارغة! الرجاء إضافة منتج أولاً', 'danger');
            return;
        }
        
        checkoutModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setCheckoutStep(1); // Reset to first step
    } else {
        checkoutModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

checkoutTriggerBtn.addEventListener('click', () => {
    toggleCartDrawer(false); // Close cart drawer
    toggleCheckoutModal(true);
});

checkoutModalClose.addEventListener('click', () => {
    if (checkoutStep !== 3) { // Prevent closing during final screen by accident, or allow it
        toggleCheckoutModal(false);
    }
});

// Close triggers inside modal
document.querySelectorAll('.modal-close-trigger').forEach(btn => {
    btn.addEventListener('click', () => toggleCheckoutModal(false));
});

checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal && checkoutStep !== 3) toggleCheckoutModal(false);
});

// Wizard Navigation function
function setCheckoutStep(step) {
    checkoutStep = step;
    
    // Hide all step contents
    document.querySelectorAll('.wizard-step-content').forEach(el => el.classList.remove('active'));
    // Show current step content
    document.getElementById(`wizard-step-${step}`).classList.add('active');

    // Update Progress Bar UI
    for (let i = 1; i <= 3; i++) {
        const dot = document.getElementById(`step-dot-${i}`);
        const line = document.getElementById(`progress-line-${i-1}`); // line behind

        if (i < step) {
            dot.className = 'progress-step completed';
            if (line) line.className = 'progress-line completed';
        } else if (i === step) {
            dot.className = 'progress-step active';
            if (line) line.className = 'progress-line';
        } else {
            dot.className = 'progress-step';
            if (line) line.className = 'progress-line';
        }
    }
}

// Step 1: Submit Shipping details
shippingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Valid inputs
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const city = document.getElementById('cust-city').value;
    const address = document.getElementById('cust-address').value.trim();

    if (!name || !phone || !city || !address) {
        showToast('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'danger');
        return;
    }

    // Move to payment step
    setCheckoutStep(2);
});

// Step 2: Payment method selection
paymentMethods.forEach(card => {
    card.addEventListener('click', () => {
        paymentMethods.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        
        const radio = card.querySelector('input[type="radio"]');
        radio.checked = true;

        // Toggle card details fields
        const payVal = radio.value;
        if (payVal === 'mada' || payVal === 'card') {
            cardFieldsContainer.style.display = 'flex';
        } else {
            cardFieldsContainer.style.display = 'none';
        }
    });
});

// Back from payment method to shipping
paymentBackBtn.addEventListener('click', () => {
    setCheckoutStep(1);
});

// Step 2: Confirm Order & Place Purchase
confirmOrderBtn.addEventListener('click', () => {
    // 1. Gather all data
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const city = document.getElementById('cust-city').value;
    
    const selectedPayRadio = document.querySelector('input[name="payment-method"]:checked');
    const paymentVal = selectedPayRadio ? selectedPayRadio.value : 'cod';
    
    // Validate card if selected
    if ((paymentVal === 'mada' || paymentVal === 'card')) {
        const cardNum = document.getElementById('card-num').value.trim();
        const cardExpiry = document.getElementById('card-expiry').value.trim();
        const cardCvv = document.getElementById('card-cvv').value.trim();

        if (!cardNum || !cardExpiry || !cardCvv) {
            showToast('الرجاء إدخال بيانات البطاقة البنكية لإتمام الدفع', 'danger');
            return;
        }
    }

    // 2. Mock payment loading state
    confirmOrderBtn.disabled = true;
    const originalText = confirmOrderBtn.innerHTML;
    confirmOrderBtn.innerHTML = `<span>جاري معالجة الطلب بأمان...</span>`;

    setTimeout(() => {
        // Generate Order Id
        const randomId = 'ASH-' + Math.floor(10000 + Math.random() * 90000);
        
        // Translate Payment Method for Receipt
        let paymentName = 'الدفع عند الاستلام (COD)';
        if (paymentVal === 'mada') paymentName = 'بطاقة مدى البنكية';
        if (paymentVal === 'applepay') paymentName = 'Apple Pay';
        if (paymentVal === 'card') paymentName = 'بطاقة ائتمانية';

        // Calculate Totals
        const subtotalVal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        const totalVal = subtotalVal + SHIPPING_COST;

        // Fill receipt
        document.getElementById('receipt-order-id').textContent = `#${randomId}`;
        document.getElementById('receipt-name').textContent = name;
        document.getElementById('receipt-city').textContent = city;
        document.getElementById('receipt-phone').textContent = `+966 ${phone}`;
        document.getElementById('receipt-payment').textContent = paymentName;
        document.getElementById('receipt-total').textContent = `${totalVal} ر.س`;

        // Clear Cart
        cart = [];
        saveCart();
        updateCartUI();

        // Release buttons
        confirmOrderBtn.disabled = false;
        confirmOrderBtn.innerHTML = originalText;

        // Move to Step 3 (Success Screen)
        setCheckoutStep(3);
        showToast('تم إرسال طلبك بنجاح! ⚡🎉', 'success');
        
    }, 1500); // 1.5 seconds delay for realism
});

// Close checkout modal when order finished
successDoneBtn.addEventListener('click', () => {
    toggleCheckoutModal(false);
});

// Print Receipt logic
printReceiptBtn.addEventListener('click', () => {
    window.print();
});

// ==========================================================================
// ADDITIONAL WORKFLOWS & INTERACTIONS
// ==========================================================================
function setupEventListeners() {
    // Scroll link within hero to catalog
    const scrollLink = document.querySelector('a[href="#store-catalog"]');
    if (scrollLink) {
        scrollLink.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById('store-catalog');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // Link in cart header drawer to close it and scroll
    document.querySelectorAll('.close-cart-link').forEach(link => {
        link.addEventListener('click', () => {
            toggleCartDrawer(false);
        });
    });

    // Cart trigger in footer bottom
    const footerCartLink = document.querySelector('.cart-trigger-link');
    if (footerCartLink) {
        footerCartLink.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCartDrawer(true);
        });
    }
}
