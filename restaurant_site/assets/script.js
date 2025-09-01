document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reservationForm");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      document.body.innerHTML = `
        <div style="display:flex;justify-content:center;align-items:center;height:100vh;flex-direction:column;font-family:sans-serif;">
          <h1 style="color:green;">✅ Booking Confirmed!</h1>
          <p>Thank you for your reservation 🍽️</p>
          <a href="index.html">← Back to Home</a>
        </div>
      `;
    });
  }




// Minimal JS: menu data, filters, and order preview
const menu = [
  { id: 1, name: "Bruschetta", cat: "starters", price: 220, desc: "Tomatoes, basil, olive oil, toasted bread", img: "assets/images/bruschetta.jpeg" },
  { id: 2, name: "Minestrone Soup", cat: "starters", price: 240, desc: "Hearty vegetable broth with pasta", img: "assets/images/minestrone-soup.jpeg" },
  { id: 3, name: "Margherita", cat: "pizza", price: 420, desc: "Tomato, basil, buffalo mozzarella", img: "assets/images/margherita.jpeg" },
  { id: 4, name: "Quattro Formaggi", cat: "pizza", price: 540, desc: "Four cheeses on a creamy base", img: "assets/images/quattro-formaggi.jpeg" },
  { id: 5, name: "Tagliatelle Alfredo", cat: "mains", price: 520, desc: "Creamy parmesan sauce, parsley", img: "assets/images/tagliatelle-alfredo.jpeg" },
  { id: 6, name: "Penne Arrabbiata", cat: "mains", price: 480, desc: "Chili, garlic, tomato sauce", img: "assets/images/penne-arrabbiata.jpeg" },
  { id: 7, name: "Tiramisu", cat: "dessert", price: 260, desc: "Layers of mascarpone, coffee-soaked ladyfingers", img: "assets/images/panna-cotta.jpeg" },
  { id: 8, name: "Panna Cotta", cat: "dessert", price: 240, desc: "Silky vanilla cream, berry coulis", img: "assets/images/panna-cotta.jpeg" },
];

const menuGrid = document.getElementById('menuGrid');
const orderList = document.getElementById('orderList');
const orderTotalEl = document.getElementById('orderTotal');
const clearOrderBtn = document.getElementById('clearOrder');
const chips = document.querySelectorAll('.chip');

let filter = 'all';
let order = [];

function renderMenu() {
  menuGrid.innerHTML = '';
  const items = menu.filter(m => filter === 'all' ? true : m.cat === filter);
  for (const item of items) {
    const card = document.createElement('article');
    card.className = 'menu-card';
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div class="inner">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <div class="price-row">
          <span class="price">₹${item.price}</span>
          <button class="add" data-id="${item.id}">Add</button>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  }
}

function renderOrder() {
  orderList.innerHTML = '';
  let total = 0;
  for (const row of order) {
    const li = document.createElement('li');
    li.innerHTML = `<span>${row.qty}× ${row.name}</span><span>₹${row.qty * row.price}</span>`;
    orderList.appendChild(li);
    total += row.qty * row.price;
  }
  orderTotalEl.textContent = `₹${total}`;
}

document.addEventListener('click', e => {
  if (e.target.classList.contains('add')) {
    const id = Number(e.target.dataset.id);
    const item = menu.find(m => m.id === id);
    const existing = order.find(r => r.id === id);
    if (existing) existing.qty += 1; else order.push({ ...item, qty: 1 });
    renderOrder();
  }
  if (e.target.classList.contains('chip')) {
    chips.forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    filter = e.target.dataset.filter;
    renderMenu();
  }
});

clearOrderBtn.addEventListener('click', () => {
  order = [];
  renderOrder();
});

document.getElementById('year').textContent = new Date().getFullYear();

// initial render
renderMenu();
renderOrder();


});