const productsData = {
  breads: [
    { id: "b1", name: "Fruit Bread", price: 45, image: "fruit-bread.png", desc: "Soft and sweet freshly baked fruit bread loaded with tutti-frutti for a delightful morning tea." },
    { id: "b2", name: "Burger Bun (Pack of 4)", price: 35, image: "burger-bun.png", desc: "Golden-baked, fluffy burger buns crafted with high-grade flour for cafes and home kitchens." },
    { id: "b3", name: "Ladi Pav (Pack of 6)", price: 30, image: "pav.png", desc: "Super soft, hygienically packed ladi pav ideal for vada pav, pav bhaji, and evening snacks." },
    { id: "b4", name: "Classic Burger Base", price: 40, image: "burger.png", desc: "Freshly prepared bakery burger base baked to perfection with rich aroma and soft texture." }
  ],
  rusk: [
    { id: "r1", name: "Premium Elaichi Rusk", price: 60, image: "img-about (1).png", desc: "Crispy double-baked suji and wheat rusk infused with natural cardamom flavour." },
    { id: "r2", name: "Milk Toast Rusk", price: 55, image: "img-about.png", desc: "Crunchy golden-brown toast slices made with pure milk solids and zero compromise on quality." },
    { id: "r3", name: "Fruit Bakery Rusk", price: 65, image: "fruit-bread.png", desc: "Light, crunchy rusks baked daily for maximum crispness and long-lasting freshness." },
    { id: "r4", name: "Family Pack Rusk", price: 95, image: "instagram-2.jpg", desc: "Hygienically sealed family choice rusk pack tailored for your everyday tea-time." }
  ],
  khari: [
    { id: "k1", name: "Ajwain Khari", price: 70, image: "ajwain-khari.png", desc: "Crunchy puff-pastry layers baked with aromatic carom seeds (ajwain) for tea-time." },
    { id: "k2", name: "Jeera Khari", price: 70, image: "jeera-khari.png", desc: "Flaky, golden-baked roasted cumin khari crafted with pure bakery shortening." },
    { id: "k3", name: "Methi Khari", price: 75, image: "methi-khari.png", desc: "Crispy fenugreek-infused puff khari with authentic North Indian bakery taste." },
    { id: "k4", name: "Masala Khari", price: 80, image: "masala-khari.png", desc: "Spiced, crunchy masala khari freshly baked and packed for maximum crispness." }
  ],
  biscuits: [
    { id: "c1", name: "Plain Butter Biscuits", price: 85, image: "coconut-biscuits.png", desc: "Classic melt-in-mouth bakery butter biscuits made with finest flour and sugar." },
    { id: "c2", name: "Jeera Biscuits", price: 90, image: "jeera-biscuits.png", desc: "Sweet and salty roasted cumin biscuits, perfect companion for evening chai." },
    { id: "c3", name: "Coconut Biscuits", price: 95, image: "coconut-biscuits.png", desc: "Crunchy golden cookies loaded with rich desiccated coconut aroma." },
    { id: "c4", name: "Chocolate Chip Biscuits", price: 110, image: "chocolate-biscuit.png", desc: "Rich cocoa cookies generously studded with dark chocolate chips." }
  ]
};

const OWNER_EMAIL = "bhavishaydhankash@gmail.com";
let cart = [];

const productsGrid = document.getElementById("productsGrid");
const tabButtons = document.querySelectorAll(".tab-btn");

function renderProducts(category) {
  const items = productsData[category] || [];
  productsGrid.innerHTML = items
    .map(
      (item, idx) => `
      <div class="product-card" style="animation-delay: ${idx * 0.08}s">
        <div>
          <div class="product-img-box">
            <span class="price-tag">₹${item.price}</span>
            <img src="${item.image}" onerror="this.src='coconut-biscuits.png'" alt="${item.name}" />
          </div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </div>
        <button class="add-to-cart-btn" onclick="addToCart('${item.id}', '${item.name}', ${item.price}, '${item.image}')">
          + Add to Cart
        </button>
      </div>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

renderProducts("biscuits");

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartFooter = document.getElementById("cartFooter");
const cartCount = document.getElementById("cartCount");
const cartTotalAmount = document.getElementById("cartTotalAmount");
const orderSuccessBox = document.getElementById("orderSuccessBox");

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

function showToast(message) {
  const toast = document.getElementById("toastMsg");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function addToCart(id, name, price, image) {
  orderSuccessBox.style.display = "none";
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, name, price, image, qty: 1 });
  updateCartUI();
  showToast(`${name} added to cart!`);
}

function addDealToCart() {
  addToCart("deal1", "Assorted Biscuit Combo Pack", 180, "img-deal-of-the-week.png");
  openCart();
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartTotalAmount.textContent = `₹${totalPrice}`;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Your cart is empty. Add fresh items from our menu!</p>`;
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "block";
  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item-row">
        <img src="${item.image}" onerror="this.src='coconut-biscuits.png'" alt="${item.name}" />
        <div class="cart-item-info">
          <h5>${item.name}</h5>
          <span>₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button>
          <strong>${item.qty}</strong>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

document.getElementById("orderForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (cart.length === 0) return;

  const customerName = document.getElementById("customerName").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const customerAddress = document.getElementById("customerAddress").value.trim();
  const orderNotes = document.getElementById("orderNotes").value.trim() || "None";

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemsSummary = cart
    .map((item, i) => `${i + 1}. ${item.name} (Qty: ${item.qty}) - ₹${item.price * item.qty}`)
    .join("\n");

  const orderId = "DB-" + Math.floor(100000 + Math.random() * 900000);
  const subject = encodeURIComponent(`New Bakery Order #${orderId} from ${customerName}`);
  const body = encodeURIComponent(
    `Order ID: ${orderId}\nCustomer: ${customerName}\nPhone: ${customerPhone}\nAddress: ${customerAddress}\nNote: ${orderNotes}\n\nItems:\n${itemsSummary}\n\nTotal: ₹${totalAmount} (Cash on Delivery)`
  );
  const mailtoUrl = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;

  cart = [];
  updateCartUI();
  cartItemsContainer.innerHTML = "";
  cartFooter.style.display = "none";
  orderSuccessBox.style.display = "block";
  document.getElementById("orderSuccessDetails").innerHTML = `
    Order ID: <strong>#${orderId}</strong><br>
    Total: <strong>₹${totalAmount}</strong><br>
    <a href="${mailtoUrl}" style="color:#e63946;font-weight:600;">Gmail/Email App se Order Bhejein</a>
  `;
  this.reset();
});

document.getElementById("continueShoppingBtn").addEventListener("click", () => {
  orderSuccessBox.style.display = "none";
  updateCartUI();
  closeCart();
});

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle("active", i === index));
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
  currentSlide = index;
}

dots.forEach((dot) => dot.addEventListener("click", () => showSlide(Number(dot.dataset.slide))));
setInterval(() => showSlide((currentSlide + 1) % slides.length), 5000);

const testimonials = [
  { text: '"I must say they offer the best Khari I have ever had. They have good variety of other bakery items too. We even tried biscuits, rusk and all were freshly baked and awesome in taste."', author: "— Rahul Verma, Balrampur" },
  { text: '"Fresh ingredients and super crunchy Jeera Biscuits and Rusk. Delivery is always on time and packaging keeps everything crisp."', author: "— Neha Sharma, Lucknow" }
];

let currentTestimonial = 0;
const testimonialBox = document.getElementById("testimonialBox");
const testimonialText = document.getElementById("testimonialText");
const testimonialAuthor = document.getElementById("testimonialAuthor");
const tDots = document.querySelectorAll(".t-dot");

function updateTestimonial(index) {
  testimonialBox.style.opacity = 0;
  setTimeout(() => {
    currentTestimonial = (index + testimonials.length) % testimonials.length;
    testimonialText.textContent = testimonials[currentTestimonial].text;
    testimonialAuthor.textContent = testimonials[currentTestimonial].author;
    tDots.forEach((d, i) => d.classList.toggle("active", i === currentTestimonial));
    testimonialBox.style.opacity = 1;
  }, 220);
}

document.getElementById("prevTestimonial").addEventListener("click", () => updateTestimonial(currentTestimonial - 1));
document.getElementById("nextTestimonial").addEventListener("click", () => updateTestimonial(currentTestimonial + 1));
tDots.forEach((dot) => dot.addEventListener("click", () => updateTestimonial(Number(dot.dataset.index))));

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("active")),
  { threshold: 0.12 }
);
revealElements.forEach((el) => revealObserver.observe(el));
