// Tattoo product data
const tattoos = [
  { id: 1, title: "Tribal Wolf", price: 25, image: "images/design1.jpg" },
  { id: 2, title: "Mandala Flower", price: 30, image: "images/design2.jpg" },
  { id: 3, title: "Dragon Spirit", price: 40, image: "images/design3.jpg" }
];

// ==== SHOP PAGE ====
function loadShop() {
  const gallery = document.getElementById("gallery");
  if (!gallery) return;

  tattoos.forEach(t => {
    const card = document.createElement("div");
    card.classList.add("tattoo-card");
    card.innerHTML = `
      <img src="${t.image}" alt="${t.title}">
      <h4>${t.title}</h4>
      <p>$${t.price}</p>
      <button onclick="addToCart(${t.id})">Add to Cart</button>
    `;
    gallery.appendChild(card);
  });
}

// ==== CART SYSTEM ====
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function addToCart(id) {
  const cart = getCart();
  const found = cart.find(i => i.id === id);
  if (found) found.qty++;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  alert("Added to cart!");
}

// ==== CART PAGE ====
function loadCartPage() {
  const cartContainer = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");
  const clearBtn = document.getElementById("clearCart");
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (!cartContainer) return;

  const cart = getCart();
  cartContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    cartSummary.textContent = "";
    clearBtn.style.display = "none";
    checkoutBtn.style.display = "none";
    return;
  }

  cart.forEach(item => {
    const product = tattoos.find(t => t.id === item.id);
    total += product.price * item.qty;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <div class="info">
        <h4>${product.title}</h4>
        <p>$${product.price} x ${item.qty}</p>
        <div>
          <button onclick="updateQty(${product.id}, -1)">−</button>
          <button onclick="updateQty(${product.id}, 1)">+</button>
          <button onclick="removeFromCart(${product.id})">Remove</button>
        </div>
      </div>
    `;
    cartContainer.appendChild(div);
  });

  cartSummary.textContent = `Total: $${total}`;
  clearBtn.onclick = clearCart;
  checkoutBtn.onclick = () => checkout(total);
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  saveCart(cart);
  loadCartPage();
}

function removeFromCart(id) {
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  loadCartPage();
}

function clearCart() {
  localStorage.removeItem("cart");
  loadCartPage();
}

function checkout(total) {
  if (total === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert(`Checkout successful! You paid $${total}.`);
  clearCart();
  window.location.href = "shop.html";
}

// ==== FORMS ====
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent! (simulated)");
    contactForm.reset();
  });
}

const customForm = document.getElementById("customForm");
if (customForm) {
  customForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Your custom tattoo request has been sent! (simulated)");
    customForm.reset();
  });
}

// Load shop or cart page depending on where you are
document.addEventListener("DOMContentLoaded", () => {
  loadShop();
  loadCartPage();
});
