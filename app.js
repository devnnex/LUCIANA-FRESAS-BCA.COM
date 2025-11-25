// app.js — lógica completa para The Boss (con imágenes locales)

// ---------- Config ----------
const BUSINESS_PHONE = '573023640358'; // <- reemplaza por el número real (sin '+')
const DELIVERY_FEE = 0; // tarifa por defecto de domicilio

// ---------- Datos de ejemplo ----------
// ---------- Datos de ejemplo ----------
const products = [
  //FRESAS CON CREMA
  {
    id: "f1",
    category: "fresas",
    title: "Fresas Solas (12 oz)",
    price: 9000,
    desc: "Incluye crema + 1 topping + 1 salsa.",
    image: "images/fresas_solas_12.png",
    ingredients: ["Fresas"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
  },
  {
    id: "f1g",
    category: "fresas",
    title: "Fresas Solas (16 oz)",
    price: 12000,
    desc: "Incluye crema + 2 toppings + 1 salsa.",
    image: "images/fresas_solas_16.png",
    ingredients: ["Fresas"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
    
  },

  {
    id: "f2",
    category: "fresas",
    title: "Fresas con Crema (12 oz)",
    price: 12000,
    desc: "Crema + 1 topping + 1 salsa.",
    image: "images/fresas_crema_12.png",
    ingredients: ["Fresas", "Crema"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "f2g",
    category: "fresas",
    title: "Fresas con Crema (16 oz)",
    price: 16000,
    desc: "Crema + 2 toppings + 1 salsa.",
    image: "images/fresas_crema_16.png",
    ingredients: ["Fresas", "Crema"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
    
  },

  {
    id: "f3",
    category: "fresas",
    title: "Fresas con Chocolate Real (12 oz)",
    price: 16000,
    desc: "Chocolate real + 1 topping + 1 salsa.",
    image: "images/fresas_chocolate_12.png",
    ingredients: ["Fresas", "Chocolate real"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "f3g",
    category: "fresas",
    title: "Fresas con Chocolate Real (16 oz)",
    price: 20000,
    desc: "Chocolate real + 2 toppings + 1 salsa.",
    image: "images/fresas_chocolate_16.png",
    ingredients: ["Fresas", "Chocolate real"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
    
  },

  {
    id: "f4",
    category: "fresas",
    title: "Fresas con Crema Pistacho (12 oz)",
    price: 16000,
    desc: "Crema sabor pistacho + 1 topping + 1 salsa.",
    image: "images/fresas_pistacho_12.png",
    ingredients: ["Fresas", "Crema de pistacho"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "f4g",
    category: "fresas",
    title: "Fresas con Crema Pistacho (16 oz)",
    price: 20000,
    desc: "Crema sabor pistacho + 2 toppings + 1 salsa.",
    image: "images/fresas_pistacho_16.png",
    ingredients: ["Fresas", "Crema de pistacho"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
    
  },

  {
    id: "f5",
    category: "fresas",
    title: "Fresas con Milo Untable (12 oz)",
    price: 15000,
    desc: "Milo untable + 1 topping + 1 salsa.",
    image: "images/fresas_milo_12.png",
    ingredients: ["Fresas", "Milo untable"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "f5g",
    category: "fresas",
    title: "Fresas con Milo Untable (16 oz)",
    price: 19000,
    desc: "Milo untable + 2 toppings + 1 salsa.",
    image: "images/fresas_milo_16.png",
    ingredients: ["Fresas", "Milo untable"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
    
  },

  {
    id: "f6",
    category: "fresas",
    title: "Fresas Luciana (12 oz)",
    price: 12000,
    desc: "Crema + 1 topping + 1 salsa.",
    image: "images/fresas_luciana_12.png",
    ingredients: ["Fresas", "Crema"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "f6g",
    category: "fresas",
    title: "Fresas Luciana (16 oz)",
    price: 16000,
    desc: "Crema + 2 toppings + 1 salsa.",
    image: "images/fresas_luciana_16.png",
    ingredients: ["Fresas", "Crema"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
    
  },

  //CHOCOLATOSAS
    {
    id: "c1",
    category: "chocolatosas",
    title: "Chocolatosa (12 oz)",
    price: 14000,
    desc: "Crema + chococrispi + 1 topping + chocolate real.",
    image: "images/chocolatosa_12.png",
    ingredients: ["Crema", "Chococrispi", "Chocolate real"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 0, max: 0 },
    
  },
  {
    id: "c1g",
    category: "chocolatosas",
    title: "Chocolatosa (16 oz)",
    price: 20000,
    desc: "Crema + chococrispi + 2 toppings + chocolate real.",
    image: "images/chocolatosa_16.png",
    ingredients: ["Crema", "Chococrispi", "Chocolate real"],
    frutas: { min: 0, max: 0 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 0, max: 0 },
    
  },
  //MERENGONES
    {
    id: "m1",
    category: "merengones",
    title: "Merengón (12 oz)",
    price: 12000,
    desc: "2 frutas + crema + 1 topping + merengue + 1 salsa.",
    image: "images/merengon_12.png",
    ingredients: ["Frutas", "Crema", "Merengue"],
    frutas: { min: 2, max: 2 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "m1g",
    category: "merengones",
    title: "Merengón (16 oz)",
    price: 18000,
    desc: "2 frutas + crema + 2 toppings + merengue + 1 salsa.",
    image: "images/merengon_16.png",
    ingredients: ["Frutas", "Crema", "Merengue"],
    frutas: { min: 2, max: 2 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
    
  },
  //PARFAIT
    {
    id: "pf1",
    category: "parfait",
    title: "Parfait Pequeño 12 oz",
    price: 12500,
    desc: "Yogurt griego, granola, salsa frutos rojos, 1 fruta y 1 salsa.",
    image: "images/parfait-pequeno.png",
    ingredients: ["Yogurt griego", "Granola", "Salsa frutos rojos"],
    frutas: { min: 1, max: 1 },
    toppings: { min: 0, max: 0 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "pf2",
    category: "parfait",
    title: "Parfait Grande 16 oz",
    price: 18500,
    desc: "Yogurt griego, granola, salsa frutos rojos, 2 frutas y 1 salsa.",
    image: "images/parfait-grande.png",
    ingredients: ["Yogurt griego", "Granola", "Salsa frutos rojos"],
    frutas: { min: 2, max: 2 },
    toppings: { min: 0, max: 0 },
    salsas: { min: 1, max: 1 },
    
  },
  //MIX DE FRUTAS
    {
    id: "mf1",
    category: "mix-frutas",
    title: "Mix Frutas Pequeño 12 oz",
    price: 12000,
    desc: "2 frutas + crema + 1 topping + 1 salsa.",
    image: "images/mixfrutas-pequeno.png",
    ingredients: ["Frutas", "Crema"],
    frutas: { min: 2, max: 2 },
    toppings: { min: 1, max: 1 },
    salsas: { min: 1, max: 1 },
    
  },
  {
    id: "mf2",
    category: "mix-frutas",
    title: "Mix Frutas Grande 16 oz",
    price: 18000,
    desc: "2 frutas + crema + 2 topping + 1 salsa.",
    image: "images/mixfrutas-grande.png",
    ingredients: ["Frutas", "Crema"],
    frutas: { min: 2, max: 2 },
    toppings: { min: 2, max: 2 },
    salsas: { min: 1, max: 1 },
  },

  //ADICIONALES
  // ADICIONALES (cada item como product con category = "adicionales")
{
  id: "ad_fresa",
  category: "adicionales",
  title: "Fresa (adicional)",
  price: 3000,
  desc: "Adición - Fruta",
  image: "images/fresa.png",
  ingredients: ["Fresa"]
},
{
  id: "ad_mango",
  category: "adicionales",
  title: "Mango (adicional)",
  price: 3000,
  desc: "Adición - Fruta",
  image: "images/mango.png",
  ingredients: ["Mango"]
},
{
  id: "ad_banano",
  category: "adicionales",
  title: "Banano (adicional)",
  price: 2000,
  desc: "Adición - Fruta",
  image: "images/banano.png",
  ingredients: ["Banano"]
},
{
  id: "ad_durazno",
  category: "adicionales",
  title: "Durazno (adicional)",
  price: 3000,
  desc: "Adición - Fruta",
  image: "images/durazno.png",
  ingredients: ["Durazno"]
},
{
  id: "ad_guanabana",
  category: "adicionales",
  title: "Guanábana (adicional)",
  price: 3000,
  desc: "Adición - Fruta",
  image: "images/guanabana.png",
  ingredients: ["Guanábana"]
},

// Toppings
{
  id: "ad_oreo",
  category: "adicionales",
  title: "Oreo triturado",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/oreo.png",
  ingredients: ["Oreo triturado"]
},
{
  id: "ad_brownie",
  category: "adicionales",
  title: "Brownie",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/brownie.png",
  ingredients: ["Brownie"]
},
{
  id: "ad_mani",
  category: "adicionales",
  title: "Maní",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/mani.png",
  ingredients: ["Maní"]
},
{
  id: "ad_galleta_mini_chips",
  category: "adicionales",
  title: "Galleta mini chips",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/galleta_mini_chips.png",
  ingredients: ["Galleta mini chips"]
},
{
  id: "ad_granola",
  category: "adicionales",
  title: "Granola",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/granola.png",
  ingredients: ["Granola"]
},
{
  id: "ad_torta_zanahoria",
  category: "adicionales",
  title: "Torta zanahoria",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/torta_zanahoria.png",
  ingredients: ["Torta zanahoria"]
},
{
  id: "ad_queso_doble_crema",
  category: "adicionales",
  title: "Queso doble crema",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/queso_doble_crema.png",
  ingredients: ["Queso doble crema"]
},
{
  id: "ad_choco_crispi",
  category: "adicionales",
  title: "Choco crispi",
  price: 2000,
  desc: "Adición - Topping",
  image: "images/choco_crispi.png",
  ingredients: ["Choco crispi"]
},
{
  id: "ad_hersheys",
  category: "adicionales",
  title: "Chocolatina Hersheys",
  price: 4000,
  desc: "Adición - Topping (con recargo)",
  image: "images/chocolatina_hersheys.png",
  ingredients: ["Chocolatina Hersheys"]
},

// Untables
{
  id: "ad_milo_untable",
  category: "adicionales",
  title: "Milo untable",
  price: 5500,
  desc: "Adición - Untable",
  image: "images/milo_untable.png",
  ingredients: ["Milo untable"]
},
{
  id: "ad_crema_pistacho",
  category: "adicionales",
  title: "Crema pistacho",
  price: 8000,
  desc: "Adición - Untable",
  image: "images/crema_pistacho.png",
  ingredients: ["Crema pistacho"]
},
{
  id: "ad_chocolate_leche",
  category: "adicionales",
  title: "Chocolate real de leche",
  price: 6000,
  desc: "Adición - Untable",
  image: "images/chocolate_leche.png",
  ingredients: ["Chocolate real de leche"]
},
{
  id: "ad_chocolate_blanco",
  category: "adicionales",
  title: "Chocolate real blanco",
  price: 6000,
  desc: "Adición - Untable",
  image: "images/chocolate_blanco.png",
  ingredients: ["Chocolate real blanco"]
},

// Salsas
{
  id: "ad_arequipe",
  category: "adicionales",
  title: "Arequipe",
  price: 1000,
  desc: "Adición - Salsa",
  image: "images/arequipe.png",
  ingredients: ["Arequipe"]
},
{
  id: "ad_lechera",
  category: "adicionales",
  title: "Lechera",
  price: 1000,
  desc: "Adición - Salsa",
  image: "images/lechera.png",
  ingredients: ["Lechera"]
},
{
  id: "ad_frutos_rojos",
  category: "adicionales",
  title: "Frutos rojos (salsa)",
  price: 1000,
  desc: "Adición - Salsa",
  image: "images/frutos_rojos.png",
  ingredients: ["Frutos rojos"]
}
];


const FRUTAS = [
  "Fresa",
  "Mango",
  "Banano",
  "Durazno",
  "Guanábana"
];

const TOPPINGS = [
  { name: "Oreo triturado", price: 0 },
  { name: "Brownie", price: 0 },
  { name: "Maní", price: 0 },
  { name: "Galleta mini chips", price: 0 },
  { name: "Granola", price: 0 },
  { name: "Torta zanahoria", price: 0 },
  { name: "Queso doble crema", price: 0 },
  { name: "Choco crispi", price: 0 },

  // Con recargo
  { name: "Chocolatina Hersheys", price: 1000 },
  { name: "Milo untable", price: 1000 }
];

const SALSAS = [
  "Arequipe",
  "Lechera",
  "Frutos rojos"
];

const ADICIONALES = {
  frutas: [
    { name: "Fresa", price: 3000 },
    { name: "Mango", price: 3000 },
    { name: "Banano", price: 2000 },
    { name: "Durazno", price: 3000 },
    { name: "Guanábana", price: 3000 }
  ],

  toppings: [
    { name: "Oreo triturado", price: 2000 },
    { name: "Brownie", price: 2000 },
    { name: "Maní", price: 2000 },
    { name: "Galleta mini chips", price: 2000 },
    { name: "Granola", price: 2000 },
    { name: "Torta zanahoria", price: 2000 },
    { name: "Queso doble crema", price: 2000 },
    { name: "Choco crispi", price: 2000 },
    { name: "Chocolatina Hersheys", price: 4000 }
  ],

  untables: [
    { name: "Milo untable", price: 5500 },
    { name: "Crema pistacho", price: 8000 },
    { name: "Chocolate real de leche", price: 6000 },
    { name: "Chocolate real blanco", price: 6000 }
  ],

  salsas: [
    { name: "Arequipe", price: 1000 },
    { name: "Lechera", price: 1000 },
    { name: "Frutos rojos", price: 1000 }
  ]
};


const categories = [...new Set(products.map(p=>p.category))];

// ---------- Estado ----------
let cart = JSON.parse(localStorage.getItem('tb_cart') || '[]');
let activeCategory = 'fresas';

// ---------- DOM refs ----------
const catalogEl = document.getElementById('catalog');
const categoriesEl = document.querySelector('.categories');
const navBtns = document.querySelectorAll('.nav-btn');
const cartCountEl = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsEl = document.getElementById('cart-items');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const cartDeliveryEl = document.getElementById('cart-delivery');
const cartTotalEl = document.getElementById('cart-total');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');
const productModal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutForm = document.getElementById('checkout-form');
const addressLabel = document.getElementById('address-label');
const checkoutClose = document.getElementById('checkout-close');
const backToCartBtn = document.getElementById('back-to-cart');
const clearCartBtn = document.getElementById('clear-cart');
const searchInput = document.getElementById('search');

// ---------- Init ----------
function init(){
  renderCategories();
  setActiveCategory(activeCategory);
  bindEvents();
  refreshCartUI();
}
init();

// ---------- Render categorías ----------
function renderCategories(){
  categoriesEl.innerHTML = '';
  categories.forEach(cat=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = cat === activeCategory ? 'active' : '';
    btn.dataset.cat = cat;
    btn.textContent = capitalize(cat);
    btn.addEventListener('click', ()=> switchCategory(cat));
    categoriesEl.appendChild(btn);
  });
}

// ---------- Cambiar categoría ----------
function setActiveCategory(cat){
  activeCategory = cat;
  Array.from(document.querySelectorAll('.categories button')).forEach(b=> b.classList.toggle('active', b.dataset.cat === cat));
  Array.from(navBtns).forEach(b=> b.classList.toggle('active', b.dataset.cat === cat));
  renderProducts(cat);
}

function switchCategory(cat){
  const ct = catalogEl;
  ct.classList.remove('fade-in');
  ct.classList.add('fade-out');
  setTimeout(()=>{
    setActiveCategory(cat);
    ct.classList.remove('fade-out');
    ct.classList.add('fade-in');
  }, 180);
}
// ---------- Render productos ----------
function renderProducts(cat) { 
  const q = (searchInput.value || '').trim().toLowerCase();
  const items = products.filter(p => 
    p.category === cat && 
    (p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );

  catalogEl.innerHTML = '';

  if (items.length === 0) {
    catalogEl.innerHTML = `<div class="no-results">No hay productos</div>`;
    return;
  }

  items.forEach(p => {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}">
      <div class="title">${escapeHtml(p.title)}</div>
      <div class="desc">${escapeHtml(p.desc)}</div>
      <div class="meta">
        <div class="price">$${numberWithCommas(p.price)}</div>
        <button class="add" data-id="${p.id}">Agregar</button>
      </div>
    `;
    el.querySelector('.add').addEventListener('click', () => openProductModal(p.id));
    catalogEl.appendChild(el);
  });
}


// ---------- MINI MODAL CLEAN ----------
// ---------- FUNCION CORREGIDA: openProductModal ----------
// Enhanced openProductModal with dynamic validation for frutas, toppings, salsas
// NOTE: Integrate FRUTAS, TOPPINGS, SALSAS, and products[] before using this function.

function openProductModal(id, cartIndex = null) {

  // --------------------------------------
  // 1. Cargar producto base
  // --------------------------------------
  const p = products.find(x => x.id === id);
  if (!p) return;

  // --------------------------------------
  // 2. Si viene desde el carrito → recuperar selección previa
  // --------------------------------------
  let previous = null;
  if (cartIndex !== null && cart[cartIndex]) {
    previous = cart[cartIndex];
  }

  // --------------------------------------
  // 3. Crear modal
  // --------------------------------------
  const overlay = document.createElement("div");
  overlay.className = "product-overlay";

  overlay.innerHTML = `
    <div class="product-sheet">
      <div class="modal-header"><span class="close">&times;</span></div>
      <div class="modal-body">

        <div class="image-wrap">
          <img src="${p.image}" alt="${p.title}">
        </div>

        <div class="info">
          <h2>${p.title}</h2>
          <p>${p.desc}</p>

          ${renderSelectors(p)}

          <div class="quantity">
            <button class="minus">−</button>
            <span class="qty">1</span>
            <button class="plus">+</button>
          </div>

          <button class="add-btn">
            Agregar <span class="price">$${numberWithCommas(p.price)}</span>
          </button>

        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector(".close").onclick = () => overlay.remove();
  overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };

  // --------------------------------------
  // 4. Estado de selección actual
  // --------------------------------------
  const selected = {
    frutas: [],
    toppings: [],
    salsas: []
  };

  // --------------------------------------
  // 5. Si es edición de carrito → restaurar selección y qty
  // --------------------------------------
  let qty = 1;

  if (previous) {
    qty = previous.qty;

    if (previous.frutas) selected.frutas = previous.frutas.map(x => x.name);
    if (previous.salsas) selected.salsas = previous.salsas.map(x => x.name);
    if (previous.toppings) selected.toppings = previous.toppings.map(x => x.name);
  }

  overlay.querySelector(".qty").textContent = qty;

  // --------------------------------------
  // 6. **Restaurar UI en el modal según lo seleccionado**
  // --------------------------------------
  function restoreUISelections() {

  // frutas
  selected.frutas.forEach(f => {
    const checkbox = overlay.querySelector(
      `input[data-type="fruta"][value="${f}"]`
    );
    if (checkbox) checkbox.checked = true;
  });

  // salsas
  selected.salsas.forEach(s => {
    const checkbox = overlay.querySelector(
      `input[data-type="salsa"][value="${s}"]`
    );
    if (checkbox) checkbox.checked = true;
  });

  // toppings
  selected.toppings.forEach(t => {
    const checkbox = overlay.querySelector(
      `input[data-type="topping"][value="${t}"]`
    );
    if (checkbox) checkbox.checked = true;
  });
}


  restoreUISelections();

  // --------------------------------------
  // 7. Vincular lógica de selección
  // --------------------------------------
  bindSelectorLogic(overlay, p, selected, updatePrice);

  // --------------------------------------
  // 8. Lógica de cantidad
  // --------------------------------------
  const qtyEl = overlay.querySelector(".qty");
  const priceEl = overlay.querySelector(".price");

  overlay.querySelector(".plus").onclick = () => {
    qty++;
    qtyEl.textContent = qty;
    updatePrice();
  };

  overlay.querySelector(".minus").onclick = () => {
    if (qty > 1) {
      qty--;
      qtyEl.textContent = qty;
      updatePrice();
    }
  };

  // --------------------------------------
  // 9. Calcular precio
  // --------------------------------------
  function updatePrice() {
    let toppingExtra = selected.toppings.reduce((t, nm) => {
      const tp = TOPPINGS.find(x => x.name === nm);
      return t + (tp?.price || 0);
    }, 0);

    const total = (p.price + toppingExtra) * qty;
    priceEl.textContent = `$${numberWithCommas(total)}`;
  }

  updatePrice();

  // --------------------------------------
  // 10. Guardar en carrito
  // --------------------------------------
  overlay.querySelector(".add-btn").onclick = () => {

    if (!validateLimits(p, selected)) {
      alert("Selecciona correctamente según el producto.");
      return;
    }

    const frutas = selected.frutas.map(n => ({ name: n }));
    const salsas = selected.salsas.map(n => ({ name: n }));
    const toppings = selected.toppings.map(n => {
      const tp = TOPPINGS.find(x => x.name === n);
      return { name: n, price: tp.price, qty: 1 };
    });

    const finalUnitPrice = p.price + toppings.reduce((s, t) => s + t.price, 0);

    const item = {
      productId: p.id,
      title: p.title,
      qty,
      price: finalUnitPrice,
      image: p.image,
      frutas,
      salsas,
      toppings
    };

    if (cartIndex !== null) {
      cart[cartIndex] = item;
    } else {
      cart.push(item);
    }

    persistCart();
    refreshCartUI();
    updateCartBadge();
    overlay.remove();
  };

}



function renderSelectors(p){
  const f = p.frutas || {min:0,max:0};
  const t = p.toppings || {min:0,max:0};
  const s = p.salsas || {min:0,max:0};

  return `
    <div class="sel-wrap" id="fruitSel">
      ${f.max>0? `<h3>Frutas (${f.min} - ${f.max})</h3>
      ${FRUTAS.map(f=>`<label><input type='checkbox' data-type='fruta' value='${f}'> ${f}</label>`).join('')}`:''}
    </div>
    <div class="sel-wrap" id="toppingSel">
      ${t.max>0? `<h3>Toppings (${t.min} - ${t.max})</h3>
      ${TOPPINGS.map(tp=>`<label><input type='checkbox' data-type='topping' value='${tp.name}' data-price='${tp.price}'> ${tp.name} ${tp.price>0?`(+${tp.price})`:''}</label>`).join('')}`:''}
    </div>
    <div class="sel-wrap" id="salsaSel">
      ${s.max>0? `<h3>Salsas (${s.min} - ${s.max})</h3>
      ${SALSAS.map(sa=>`<label><input type='checkbox' data-type='salsa' value='${sa}'> ${sa}</label>`).join('')}`:''}
    </div>`;
}

function renderExtras(p){
  if(!p.extras?.length) return "";
  return `<h3>Adiciones</h3><div class='extras-list'>${p.extras.map(e=>`<label><input type='checkbox' data-extra name='${e.name}' data-price='${e.price}'>${e.name} (+${e.price})</label>`).join('')}</div>`;
}

function bindSelectorLogic(overlay, p, selected, updatePrice){
  overlay.querySelectorAll("input[data-type]").forEach(input=>{
    input.addEventListener('change',()=>{
      const type = input.dataset.type;
      const value = input.value;

      if(input.checked){ selected[type+'s'].push(value); }
      else{
        selected[type+'s'] = selected[type+'s'].filter(x=>x!==value);
      }

      enforceLimits(overlay, p, selected);
      updatePrice();
    });
  });
}

function enforceLimits(overlay, p, selected){
  ['frutas','toppings','salsas'].forEach(type=>{
    const lim = p[type] || {min:0,max:999};
    const list = selected[type];
    const boxes = overlay.querySelectorAll(`input[data-type=${type.slice(0,-1)}]`);
    boxes.forEach(b=> b.disabled = false);

    if(list.length >= lim.max){
      boxes.forEach(b=>{ if(!b.checked) b.disabled = true; });
    }
  });
}

function validateLimits(p, selected){
  return ['frutas','toppings','salsas'].every(type=>{
    const lim = p[type] || {min:0,max:0};
    const c = selected[type].length;
    return c>=lim.min && c<=lim.max;
  });
}





// ---------- Carrito ----------

// Agregar producto al carrito
function addToCart(item) {
  // Si ya existe el mismo producto con las mismas adiciones, solo aumentar cantidad
  const existing = cart.find(c => 
    c.productId === item.productId && 
    JSON.stringify(c.extras) === JSON.stringify(item.extras)
  );

  if (existing) {
    existing.qty += item.qty;
  } else {
    cart.push(item);
  }
  persistCart();
  refreshCartUI();
  updateCartBadge();
}

// Guardar en localStorage
function persistCart() {
  localStorage.setItem('tb_cart', JSON.stringify(cart));
}

// Actualizar contador del ícono del carrito
function updateCartBadge() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  cartCountEl.textContent = count;
}

// Renderizar los ítems del carrito
// ---------- Carrito ----------
// ---------- refreshCartUI CORREGIDA PARA REFLEJAR CAMBIOS ----------
function refreshCartUI() {
  cartItemsEl.innerHTML = '';
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="empty">Tu carrito está vacío 🍔</div>';
    cartSubtotalEl.textContent = '$0';
    cartDeliveryEl.textContent = '$0';
    cartTotalEl.textContent = '$0';
    updateCartBadge();
    return;
  }

  let subtotal = 0;

  cart.forEach((item, idx) => {

    // --- CALCULAR TOTAL ---
    const toppingsTotal = item.toppings?.reduce((s, t) => s + (t.price * t.qty), 0) || 0;
    const itemTotal = (item.price + toppingsTotal) * item.qty;
    subtotal += itemTotal;

    // --- TEXTO DE FRUTAS ---
    const frutasText = item.frutas?.length
      ? item.frutas.map(f => `🍓 ${f.name}`).join('<br>')
      : '';

    // --- TEXTO DE SALSAS ---
    const salsasText = item.salsas?.length
      ? item.salsas.map(s => `🥣 ${s.name}`).join('<br>')
      : '';

    // --- TEXTO DE TOPPINGS ---
    const toppingsText = item.toppings?.length
      ? item.toppings.map(t => `+ ${t.name} ($${numberWithCommas(t.price)})`).join('<br>')
      : '';

    // --- UN SOLO BLOQUE ---
    const extrasText = [frutasText, salsasText, toppingsText]
      .filter(x => x !== '')
      .join('<br>');

    // --- ITEM HTML ---
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img class="cart-item-img" src="${item.image}" alt="${item.title}">
      <div class="info">
        <h4>${item.title}</h4>
        ${extrasText ? `<small>${extrasText}</small>` : ''}
        <div class="qty-controls">
          <button class="minus">−</button>
          <span>${item.qty}</span>
          <button class="plus">+</button>
        </div>
      </div>
      <div class="price">
        <span>$${numberWithCommas(itemTotal)}</span>
        <button class="remove-btn">🗑️</button>
      </div>
    `;

    // --- CONTROLES ---
    div.querySelector('.plus').addEventListener('click', () => {
      item.qty++;
      persistCart();
      refreshCartUI();
    });

    div.querySelector('.minus').addEventListener('click', () => {
      if (item.qty > 1) item.qty--;
      else cart.splice(idx, 1);
      persistCart();
      refreshCartUI();
    });

    div.querySelector('.remove-btn').addEventListener('click', () => {
      if (confirm(`¿Eliminar "${item.title}" del carrito?`)) {
        cart.splice(idx, 1);
        persistCart();
        refreshCartUI();
      }
    });

    div.addEventListener('click', (e) => {
      if (!['minus','plus','remove-btn'].some(c => e.target.classList.contains(c))) {
        cartDrawer.classList.add('hidden');
        openProductModal(item.productId, idx);
      }
    });

    cartItemsEl.appendChild(div);
  });

  cartSubtotalEl.textContent = `$${numberWithCommas(subtotal)}`;
  cartDeliveryEl.textContent = `$${numberWithCommas(DELIVERY_FEE)}`;
  cartTotalEl.textContent = `$${numberWithCommas(subtotal + DELIVERY_FEE)}`;
  updateCartBadge();
}















// ---------- Interacciones UI ----------
openCartBtn.addEventListener('click', ()=>{ cartDrawer.classList.remove('hidden'); cartDrawer.setAttribute('aria-hidden','false'); });
closeCartBtn.addEventListener('click', ()=>{ cartDrawer.classList.add('hidden'); cartDrawer.setAttribute('aria-hidden','true'); });
checkoutBtn.addEventListener('click', ()=>{ cartDrawer.classList.add('hidden'); openCheckout(); });
clearCartBtn.addEventListener('click', ()=>{ if(confirm('Vaciar carrito?')){ cart = []; persistCart(); refreshCartUI(); } });

// ---------- Checkout ----------

// ---------- Checkout ----------
function openCheckout() {
  if (cart.length === 0) { 
    alert('El carrito está vacío.'); 
    return; 
  }

  // 🔹 Recalcular subtotal actual (incluyendo extras)
const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);


  const delivery = 0; // por defecto
  const total = subtotal + delivery;

  // 🔹 Actualizar DOM inicial
  document.getElementById('cart-subtotal').textContent = `$${numberWithCommas(subtotal)}`;
  document.getElementById('cart-delivery').textContent = `$${numberWithCommas(delivery)}`;
  document.getElementById('cart-total').textContent = `$${numberWithCommas(total)}`;
  document.getElementById('cart-total-checkout').textContent = `$${numberWithCommas(total)}`;

  // 🔹 Reset formulario
  checkoutForm.reset();
  document.getElementById('address-label').classList.add('hidden');
  document.getElementById('envio-row').classList.add('hidden');

  // 🔹 Mostrar modal
  checkoutModal.classList.remove('hidden');
  checkoutModal.setAttribute('aria-hidden', 'false');

  // 🔹 Recalcular al cambiar método (recoger/domicilio)
  const radios = checkoutForm.querySelectorAll('input[name="method"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      const method = checkoutForm.querySelector('input[name="method"]:checked')?.value || 'recoger';
      const addressLabel = document.getElementById('address-label');
      const envioRow = document.getElementById('envio-row');
      const deliveryEl = document.getElementById('cart-delivery');
      const totalCheckoutEl = document.getElementById('cart-total-checkout');

      const DELIVERY_FEE = 5000;
      const delivery = (method === 'domicilio' && subtotal > 0) ? DELIVERY_FEE : 0;
      const totalUpdated = subtotal + delivery;

      // Mostrar/ocultar campos
      addressLabel.classList.toggle('hidden', method !== 'domicilio');
      envioRow.classList.toggle('hidden', method !== 'domicilio');

      // Actualizar montos
      deliveryEl.textContent = `$${numberWithCommas(delivery)}`;
      totalCheckoutEl.textContent = `$${numberWithCommas(totalUpdated)}`;
    });
  });
}


checkoutClose.addEventListener('click', () => {
  checkoutModal.classList.add('hidden');
  checkoutModal.setAttribute('aria-hidden', 'true');
});

backToCartBtn.addEventListener('click', () => {
  checkoutModal.classList.add('hidden');
  cartDrawer.classList.remove('hidden');
});

// === Calcular totales del checkout ===
function updateCheckoutTotals() {
  const method = checkoutForm.querySelector('input[name="method"]:checked')?.value || 'recoger';
  const envioRow = document.getElementById('envio-row');
  const subtotalEl = document.getElementById('cart-subtotal-checkout');
  const deliveryEl = document.getElementById('cart-delivery-checkout');
  const totalEl = document.getElementById('cart-total-checkout');

  const DELIVERY_FEE = 5000; // mismo valor usado en refreshCartUI

  // Mostrar u ocultar campo de dirección
  addressLabel.classList.toggle('hidden', method !== 'domicilio');

  // 🧾 Heredamos los valores que ya calcula refreshCartUI()
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // 🚚 Si el método es domicilio, se suma el envío
  const delivery = method === 'domicilio' && subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  // Mostrar/ocultar fila de envío
  envioRow.classList.toggle('hidden', method !== 'domicilio');

  // ✅ Actualizar DOM (heredado del refreshCartUI, con ajuste solo si hay envío)
  subtotalEl.textContent = document.getElementById('cart-subtotal').textContent;
  deliveryEl.textContent = document.getElementById('cart-delivery').textContent;
  totalEl.textContent = method === 'domicilio'
    ? `$${numberWithCommas(total)}`
    : document.getElementById('cart-total-checkout').textContent;
}


checkoutForm.addEventListener('change', updateCheckoutTotals);




checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fd = new FormData(checkoutForm);
  const clientName = fd.get('name')?.trim() || '';
  const clientPhone = fd.get('phone')?.trim() || '';
  const method = fd.get('method') || 'recoger';
  const payment = fd.get('payment') || '';
  const address = fd.get('address')?.trim() || '';
  const notes = fd.get('notes')?.trim() || '';

  let textParts = [];

  // Cabecera
  textParts.push('✅ *Nuevo Pedido - Luciana✅*');
  textParts.push(`👤 Cliente: ${clientName}`);
  textParts.push(`📞 Teléfono: ${clientPhone}`);
  textParts.push(`🚚 Tipo: ${method}`);
  if (method === 'domicilio') textParts.push(`🏠 Dirección: ${address}`);
  textParts.push(`💳 Pago: ${payment}`);
  textParts.push('');
  textParts.push('🧾 *Detalle del pedido:*');

  let subtotal = 0;

  cart.forEach(item => {
    // --- FRUTAS ---
    const frutasLines = item.frutas?.length
      ? item.frutas.map(f => `   🍓 ${f.name}`).join('\n')
      : '';

    // --- SALSAS ---
    const salsasLines = item.salsas?.length
      ? item.salsas.map(s => `   🥣 ${s.name}`).join('\n')
      : '';

    // --- TOPPINGS ---
    const toppingsLines = item.toppings?.length
      ? item.toppings.map(t => `   ➕ ${t.qty}x ${t.name} ($${numberWithCommas(t.price * t.qty)})`).join('\n')
      : '';

    // --- COMBINAR EXTRAS ---
    const extrasText = [frutasLines, salsasLines, toppingsLines].filter(x => x).join('\n');

    // --- CALCULAR TOTAL ---
    const extrasSum = (item.toppings?.reduce((sum, t) => sum + t.price * t.qty, 0) || 0);
    const itemTotal = (item.price + extrasSum) * item.qty;
    subtotal += itemTotal;

    // --- AGREGAR AL MENSAJE ---
    textParts.push(`${item.qty}x ${item.title} — *$${numberWithCommas(item.price * item.qty)}*`);
    if (extrasText) textParts.push(extrasText);

    // Toppings removidos
    if (item.removed?.length) {
      textParts.push(`   ⚠️ Toppings removidos: ${item.removed.join(', ')}`);
    }
  });

  const delivery = method === 'domicilio' ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  // Resumen de totales
  textParts.push('');
  textParts.push(`🧮 Subtotal: $${numberWithCommas(subtotal)}`);
  textParts.push(method === 'domicilio'
    ? `🚗 Envío: $${numberWithCommas(delivery)}`
    : '🏪 Envío: Sin costo (recoge en el local)');
  textParts.push(`💰 *Total: $${numberWithCommas(total)}*`);

  if (notes) textParts.push(`📝 Notas: ${notes}`);

  // Construir URL de WhatsApp
  const bp = String(BUSINESS_PHONE || '').replace(/\D/g, '');
  if (!bp || bp.length < 8) {
    alert('Configura BUSINESS_PHONE en app.js con el número del negocio.');
    return;
  }

  const msg = encodeURIComponent(textParts.join('\n'));
  const waUrl = `https://wa.me/${bp}?text=${msg}`;

  window.open(waUrl, '_blank');
});




// ---------- Utilidades ----------
function bindEvents(){
  navBtns.forEach(b=> b.addEventListener('click', ()=> setActiveCategory(b.dataset.cat)));
  cartCountEl.addEventListener('dblclick', ()=> { if(confirm('Vaciar carrito?')){ cart = []; persistCart(); refreshCartUI(); } });
  checkoutModal.addEventListener('click', (e)=> { if(e.target === checkoutModal) checkoutModal.classList.add('hidden'); });
  searchInput.addEventListener('input', ()=> renderProducts(activeCategory));
}

function capitalize(s){ return String(s || '').charAt(0).toUpperCase() + String(s || '').slice(1); }
function numberWithCommas(x){ return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function escapeHtml(s){ return String(s || '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }



// ====== MENÚ LATERAL ======
const menuBtn = document.getElementById('menu-btn');
const sideMenu = document.getElementById('side-menu');
const closeMenu = document.getElementById('close-menu');

menuBtn.addEventListener('click', () => {
  // Primero activamos el menú
  sideMenu.classList.add('show');
  sideMenu.style.opacity = 0;
  sideMenu.style.transform = 'translateX(-20px)'; // empieza desplazado
  sideMenu.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

  // Forzamos el repaint antes de animar
  requestAnimationFrame(() => {
    sideMenu.style.opacity = 1;
    sideMenu.style.transform = 'translateX(0)';
  });
  sideMenu.classList.remove('hidden');
});


closeMenu.addEventListener('click', () => {
  sideMenu.classList.remove('show');
  setTimeout(() => sideMenu.classList.add('hidden'), 350);
});

// Cerrar tocando fuera del panel
sideMenu.addEventListener('click', (e) => {
  if (e.target === sideMenu) {
    sideMenu.classList.remove('show');
    setTimeout(() => sideMenu.classList.add('hidden'), 350);
  }
});




// ====== FORMULARIO DE PAGO ======

document.addEventListener("DOMContentLoaded", () => {
  const paymentSelect = document.getElementById("payment-method");
  const transferInfo = document.getElementById("transfer-info");
  const methodRadios = document.querySelectorAll('input[name="method"]');
  const addressLabel = document.getElementById("address-label");
  const envioRow = document.getElementById("envio-row");
  const cartDelivery = document.getElementById("cart-delivery");
  const DELIVERY_FEE = 5000; // 💰 valor del domicilio
  const accountNumber = document.getElementById("account-number");
  const copyBtn = document.getElementById("copy-account");

  // 🔸 Mostrar u ocultar dirección según método de entrega
  methodRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      if (radio.value === "domicilio" && radio.checked) {
        addressLabel.classList.remove("hidden");
        envioRow.classList.remove("hidden");
        cartDelivery.textContent = `$${DELIVERY_FEE.toLocaleString()}`;
      } else if (radio.value === "recoger" && radio.checked) {
        addressLabel.classList.add("hidden");
        envioRow.classList.add("hidden");
        cartDelivery.textContent = "$0";
      }
    });
  });

  // 🔸 Mostrar info bancaria solo si selecciona transferencia
  paymentSelect.addEventListener("change", () => {
    if (paymentSelect.value === "transferencia") {
      transferInfo.classList.remove("hidden");
    } else {
      transferInfo.classList.add("hidden");
    }
  });

  // 🔸 Copiar número de cuenta
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(accountNumber.textContent.trim())
      .then(() => {
        copyBtn.textContent = "¡Copiado!";
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.textContent = "Copiar";
          copyBtn.classList.remove("copied");
        }, 1800);
      })
      .catch(() => alert("No se pudo copiar"));
  });
});


// --- FORM MULTIPASO (compatible con checkout actual) ---
const form = document.getElementById("checkout-form");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const nextStep1 = document.getElementById("next-step1");
const backStep2 = document.getElementById("back-step2");
const clientSummary = document.getElementById("client-summary");

if (nextStep1) {
  nextStep1.addEventListener("click", () => {
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();

    if (!name || !phone) {
      alert("Por favor completa tu nombre y teléfono.");
      return;
    }

    // Mostrar resumen
    clientSummary.innerHTML = `<strong>${name} </strong><span>${phone}</span>`;

    // Animación de transición
    step1.classList.remove("active");
    step2.classList.add("active");
  });
}

if (backStep2) {
  backStep2.addEventListener("click", () => {
    step2.classList.remove("active");
    step1.classList.add("active");
  });
}



const checkoutOverlay = document.getElementById("checkout-modal");
const btnConfirmOrder = document.getElementById("confirm-order"); // botón en el carrito
const btnBackToCart = document.getElementById("back-to-cart");

btnConfirmOrder?.addEventListener("click", () => {
  checkoutOverlay.classList.remove("hidden");
});

btnBackToCart?.addEventListener("click", () => {
  checkoutOverlay.classList.add("hidden");
});


// También cerrar si se toca fuera del panel
checkoutOverlay.addEventListener("click", (e) => {
  if (e.target === checkoutOverlay) {
    checkoutOverlay.classList.remove("show");
  }
});


// ============Descargar QR=================
document.addEventListener("click", (e) => {
  // Usa closest para soportar clicks sobre el SVG interno de FontAwesome
  const btn = e.target.closest && e.target.closest(".qr-download");
  if (!btn) return;

  const imgPath = btn.dataset.img;
  if (!imgPath) {
    console.warn("qr-download sin data-img");
    return;
  }

  // helper para descargar
  const downloadImage = (url) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = url.split("/").pop();
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Si SweetAlert2 no está disponible, fallback a confirm nativo
  if (typeof Swal === "undefined") {
    console.warn("SweetAlert2 (Swal) no disponible. Usando confirm nativo.");
    const ok = confirm(
      "Puedes pagar escaneando nuestros códigos QR de Nequi o Bancolombia.\n\nTambién puedes descargar los QR. ¿Descargar ahora?"
    );
    if (ok) downloadImage(imgPath);
    return;
  }

  // SweetAlert2 disponible -> mostrar alerta antes de descargar
  Swal.fire({
    icon: "info",
    title: "Pago con QR",
    html: `
      Puedes pagar escaneando nuestros códigos QR de <strong>Nequi</strong> o <strong>Bancolombia</strong>.<br><br>
      También puedes <strong>descargar los QR</strong> dando clic en el icono de descarga.
    `,
    showCancelButton: true,
    confirmButtonText: "Descargar",
    cancelButtonText: "Cancelar",
    background: "#0a0a0a",             // fondo negro
    color: "#ffffff",                   // texto blanco
    confirmButtonColor: "rgb(177 34 62)", // botón amarillo neón
    cancelButtonColor: "#555555",       // cancel gris oscuro
    iconColor: "rgb(177 34 62)"      // icono amarillo neón
  }).then(result => {
    if (result.isConfirmed) downloadImage(imgPath);
  });
});



// ============Fin de codigo de Descarga QR=================
