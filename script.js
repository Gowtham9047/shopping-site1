document.addEventListener('DOMContentLoaded', init);

const products = [
  { id: 1, name: "Product 1", price: 20, img: "images/product1.jpg" },
  { id: 2, name: "Product 2", price: 35, img: "images/product2.jpg" },
  { id: 3, name: "Product 3", price: 50, img: "images/product3.jpg" }
];


let cart = [];

function init() {
  loadCart();
  renderProducts();
  renderCart();
  setupCartButtons();
  setupCheckout();
}

function renderProducts() {
  const container = document.getElementById('products');
  container.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button class="primary add-btn" data-id="${p.id}">Add to Cart</button>
    `;
    container.appendChild(card);
  });

  // Attach add-to-cart listeners
  container.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(Number(btn.dataset.id));
    });
  });
}

function addToCart(productId) {
  const p = products.find(x => x.id === productId);
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty++;
  else cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  saveCart();
  renderCart();
}

function renderCart() {
  const ul = document.getElementById('cart');
  ul.innerHTML = '';
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price * item.qty;
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.name} — $${item.price} × ${item.qty}</span>
      <span>
        <button class="small" data-idx="${i}" data-act="minus">-</button>
        <button class="small" data-idx="${i}" data-act="plus">+</button>
        <button class="small" data-idx="${i}" data-act="remove">Remove</button>
      </span>
    `;
    ul.appendChild(li);
  });
  document.getElementById('total').textContent = 'Total: $' + total.toFixed(2);
}

function setupCartButtons() {
  const ul = document.getElementById('cart');
  ul.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const act = btn.dataset.act;
    if (act === 'plus') changeQty(idx, 1);
    else if (act === 'minus') changeQty(idx, -1);
    else if (act === 'remove') removeFromCart(idx);
  });

  document.getElementById('clearCart').addEventListener('click', () => {
    if (!confirm('Clear the cart?')) return;
    cart = [];
    saveCart();
    renderCart();
  });
}

function changeQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty < 1) cart.splice(index, 1);
  saveCart();
  renderCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

/* Local storage */
function saveCart() {
  localStorage.setItem('simple_shop_cart', JSON.stringify(cart));
}
function loadCart() {
  const saved = localStorage.getItem('simple_shop_cart');
  cart = saved ? JSON.parse(saved) : [];
}

/* Checkout */
function setupCheckout() {
  const checkoutBtn = document.getElementById('checkoutBtn');
  const form = document.getElementById('checkoutForm');
  const cancel = document.getElementById('cancelCheckout');

  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) { alert('Your cart is empty'); return; }
    form.classList.remove('hidden');
  });

  cancel.addEventListener('click', () => form.classList.add('hidden'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Basic validation
    const name = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    if (!name || !email || !address) { alert('Please fill all fields'); return; }

    // Simulate order placement
    alert(`Thanks ${name}! Your order of ${cart.length} items is placed.`);
    cart = [];
    saveCart();
    renderCart();
    form.reset();
    form.classList.add('hidden');
  });
}
