/* =========================
   STAR INTRO JAVASCRIPT
   ========================= */
const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");
const intro = document.getElementById("intro");
const main = document.getElementById("main");

let stars = [];
let w, h;

function resizeCanvas() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const center = () => ({ x: w / 2, y: h / 2 });

function createStars(count) {
  stars = [];
  const c = center();

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * Math.max(w, h);

    stars.push({
      x: c.x + Math.cos(angle) * radius,
      y: c.y + Math.sin(angle) * radius,
      size: Math.random() * 1.8 + 0.4,
      baseSize: Math.random() * 1.8 + 0.4,
      opacity: Math.random() * 0.4 + 0.1,
      speed: Math.random() * 0.03 + 0.01,
      phase: Math.random() * Math.PI * 2,
      delay: Math.random() * 800
    });
  }
}

createStars(700);

const startTime = performance.now();
const gatherDuration = 2500;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function animate(now) {
  ctx.clearRect(0, 0, w, h);

  const c = center();
  const elapsed = now - startTime;
  const t = Math.min(elapsed / gatherDuration, 1);

  stars.forEach(s => {
    const localT = Math.max(0, elapsed - s.delay) / (gatherDuration - s.delay);
    const localEased = easeOutCubic(Math.min(localT, 1));

    const targetX = c.x + (Math.random() - 0.5) * 30;
    const targetY = c.y + (Math.random() - 0.5) * 30;

    s.x += (targetX - s.x) * (0.02 + s.speed) * localEased;
    s.y += (targetY - s.y) * (0.02 + s.speed) * localEased;

    s.phase += 0.05 + Math.random() * 0.02;
    const twinkle = (Math.sin(s.phase) + 1) / 2;
    const size = s.baseSize + twinkle * 0.8;
    const alpha = s.opacity + twinkle * 0.3;

    ctx.beginPath();
    ctx.shadowBlur = 8 + twinkle * 10;
    ctx.shadowColor = "rgba(129, 140, 248, 0.9)";
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.arc(s.x, s.y, size, 0, Math.PI * 2);
    ctx.fill();
  });

  const gradient = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 160);
  gradient.addColorStop(0, `rgba(129, 140, 248, 0.9)`);
  gradient.addColorStop(0.4, "rgba(37, 99, 235, 0.35)");
  gradient.addColorStop(1, "rgba(15, 23, 42, 0)");

  ctx.beginPath();
  ctx.fillStyle = gradient;
  ctx.arc(c.x, c.y, 180, 0, Math.PI * 2);
  ctx.fill();

  if (elapsed < gatherDuration + 800) {
    requestAnimationFrame(animate);
  }
}

requestAnimationFrame(animate);

// Hide intro & show main content
setTimeout(() => {
  intro.classList.add("hidden");
  setTimeout(() => {
    main.style.display = "block";
    document.body.style.overflow = "auto";
  }, 1000);
}, 3800); // time intro stays (ms)




/* =========================
       E-COMMERCE JAVASCRIPT
   ========================= */
const products = [
  { id: 1, name: "Wireless Headphones", price: 99.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=260&h=150&fit=crop" },
  { id: 2, name: "Smartphone Case", price: 19.99, image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=260&h=150&fit=crop" },
  { id: 3, name: "Laptop Stand", price: 49.99, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=260&h=150&fit=crop" },
  { id: 4, name: "Bluetooth Speaker", price: 79.99, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=260&h=150&fit=crop" },
  { id: 5, name: "Gaming Mouse", price: 39.99, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=260&h=150&fit=crop" },
  { id: 6, name: "USB Charger", price: 14.99, image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=260&h=150&fit=crop" },
  { id: 7, name: "Smartwatch", price: 199.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=260&h=150&fit=crop" },
  { id: 8, name: "Wireless Keyboard", price: 59.99, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=260&h=150&fit=crop" },
  { id: 9, name: "Portable Power Bank", price: 29.99, image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=260&h=150&fit=crop" },
  { id: 10, name: "VR Headset", price: 299.99, image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=260&h=150&fit=crop" },
  { id: 11, name: "Tablet Stand", price: 24.99, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=260&h=150&fit=crop" },
  { id: 12, name: "Noise-Cancelling Earbuds", price: 149.99, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=260&h=150&fit=crop" }
];

let cart = [];
let filteredProducts = [...products];

function displayProducts(prods) {
  const productList = document.getElementById('productList');
  productList.innerHTML = '';
  prods.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/260x150?text=Image+Not+Found'">
      <h2>${product.name}</h2>
      <p class="price">$${product.price}</p>
      <button class="btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
  showCartNotification(); // ✅ trigger popup
}


function increaseQuantity(id) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity++;
    updateCart();
  }
}

function decreaseQuantity(id) {
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity--;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      updateCart();
    }
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById('cartItems');
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p>$${item.price} each</p>
        <div class="quantity-controls">
          <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
          <span>Qty: ${item.quantity}</span>
          <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
        </div>
      </div>
      <button class="btn-delete" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    cartItems.appendChild(itemDiv);
  });
  document.getElementById('cartTotal').textContent = `Total: $${total.toFixed(2)}`;
}

function toggleCart() {
  document.getElementById('cart').classList.toggle('open');
}

function searchProducts() {
  const query = document.getElementById('search').value.toLowerCase();
  filteredProducts = products.filter(p => p.name.toLowerCase().includes(query));
  displayProducts(filteredProducts);
}

function filterByPrice() {
  const min = parseFloat(document.getElementById('minPrice').value) || 0;
  const max = parseFloat(document.getElementById('maxPrice').value) || Infinity;
  filteredProducts = products.filter(p => p.price >= min && p.price <= max);
  displayProducts(filteredProducts);
}



// ⭐ NEW FUNCTION — Notification popup ⭐
function showCartNotification() {
  const notif = document.getElementById("cartNotif");
  notif.classList.add("show");

  setTimeout(() => {
    notif.classList.remove("show");
  }, 1200);
}


// Initial display
displayProducts(products);
