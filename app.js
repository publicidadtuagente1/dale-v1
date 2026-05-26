/* -------------------------------------------------------------
 * Motor de Simulación e Interactividad - Dale! Delivery App
 * Lógica en JavaScript para Prototipo Interactivo Premium
 * ------------------------------------------------------------- */

// Variable de estado que heredará del archivo data.js
let state = window.DALE_DATA ? window.DALE_DATA.SIM_STATE : {};
const partners = window.DALE_DATA ? window.DALE_DATA.PARTNERS : [];
const domiciliarios = window.DALE_DATA ? window.DALE_DATA.DOMICILIARIOS : [];

// Estado local de la interfaz de la simulación
let currentRole = "client"; // client | merchant | driver
let activeModule = "restaurante"; // restaurante | farmacia
let selectedPartner = null;
let searchQuery = "";
let selectedPaymentMethod = "pago_movil";
let selectedCashPreset = 20.00;
let activeDeliveryOrder = null;
let ratingStars = 5;
let currentPreparingOrder = null;

// Inicialización de la Aplicación
document.addEventListener("DOMContentLoaded", () => {
  log("Inicializando paneles...");
  
  // Enlazar los controles globales
  setupGlobalControls();
  
  // Renderizar las vistas iniciales
  renderAll();
  
  // Agregar oyente de teclado para buscador
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderPartnersList();
    });
  }
  
  log("Ecosistema Dale! en Lara listo para demostración.");
});

// =============================================================
// SISTEMA DE LOGS Y NOTIFICACIONES
// =============================================================
function log(text) {
  const timestamp = new Date().toLocaleTimeString();
  state.logs.unshift({ timestamp, text });
  
  // Limitar logs a 40 para evitar sobrecarga de memoria
  if (state.logs.length > 40) state.logs.pop();
  
  renderLogs();
}

function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) return;
  
  const toast = document.createElement("div");
  toast.className = `toast-notification ${type === "success" ? "toast-success" : ""}`;
  toast.innerHTML = `
    <span>${type === "success" ? "🎉" : "🔔"}</span>
    <div>${message}</div>
  `;
  
  toastContainer.appendChild(toast);
  
  // Sonido leve simulado (silencioso, pero despierta el notch)
  triggerDynamicIslandNotification(message);
  
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 400);
  }, 4500);
}

function triggerDynamicIslandNotification(message) {
  const island = document.getElementById("dynamic-island");
  if (!island) return;
  
  const originalWidth = island.style.width;
  const originalHeight = island.style.height;
  
  island.innerHTML = `
    <span class="camera"></span>
    <span style="font-size:0.65rem; color:#FF5A1F; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:180px;">
      ${message}
    </span>
    <span class="camera" style="width:6px; height:6px; background:#2ED573;"></span>
  `;
  
  island.style.width = "250px";
  island.style.height = "36px";
  
  setTimeout(() => {
    island.style.width = "";
    island.style.height = "";
    island.innerHTML = `
      <span class="camera"></span>
      <span id="island-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
      <span class="camera"></span>
    `;
  }, 4000);
}

// =============================================================
// CONTROLADORES GLOBALES
// =============================================================
function setupGlobalControls() {
  // Cambio de Rol
  const tabs = document.querySelectorAll(".role-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentRole = tab.dataset.role;
      log(`Cambiando rol de simulación a: ${currentRole.toUpperCase()}`);
      renderAll();
    });
  });

  // Cambio de Tema Claro/Oscuro
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", newTheme);
      themeToggle.innerHTML = newTheme === "dark" ? "☀️" : "🌙";
      log(`Tema visual cambiado a: ${newTheme.toUpperCase()}`);
    });
  }

  // Tasa del BCV
  const bcvInput = document.getElementById("bcv-rate-input");
  if (bcvInput) {
    bcvInput.value = state.bcvRate;
    bcvInput.addEventListener("change", (e) => {
      const newRate = parseFloat(e.target.value);
      if (newRate > 0) {
        state.bcvRate = newRate;
        log(`Tasa del BCV actualizada por Administrador: ${newRate.toFixed(2)} Bs/USD`);
        renderAll();
      }
    });
  }
}

// =============================================================
// LOGICA DE RENDERIZADO CENTRAL
// =============================================================
function renderAll() {
  // 1. Renderizar Controles de Admin (Derecha)
  renderAdminPanel();
  
  // 2. Renderizar Contenido del Teléfono (Izquierda) según el Rol
  renderPhoneScreen();
}

function renderAdminPanel() {
  // Calcular métricas
  const totalSalesUSD = state.orders
    .filter(o => o.status === "entregado")
    .reduce((sum, o) => sum + o.totalUSD, 0);
  
  const totalSalesBs = totalSalesUSD * state.bcvRate;
  
  const activeOrdersCount = state.orders.filter(o => o.status !== "entregado" && o.status !== "cancelado").length;
  
  // Actualizar valores de métricas en el DOM
  document.getElementById("metric-sales-usd").innerText = `$${totalSalesUSD.toFixed(2)}`;
  document.getElementById("metric-sales-bs").innerText = `${totalSalesBs.toLocaleString("es-VE", {minimumFractionDigits: 2, maximumFractionDigits: 2})} Bs`;
  document.getElementById("metric-active-orders").innerText = activeOrdersCount;
  document.getElementById("metric-active-drivers").innerText = domiciliarios.length;
  
  // Renderizar la cola de pedidos de Admin
  renderAdminOrdersList();
  
  // Renderizar logs
  renderLogs();
}

function renderAdminOrdersList() {
  const container = document.getElementById("admin-orders-list");
  if (!container) return;
  
  if (state.orders.length === 0) {
    container.innerHTML = `<div style="color:var(--text-muted); font-size:0.8rem; text-align:center;">No hay pedidos en la plataforma</div>`;
    return;
  }
  
  container.innerHTML = state.orders.map(order => {
    let statusClass = "badge-pending";
    if (order.status === "preparando") statusClass = "badge-preparing";
    if (order.status === "despachado") statusClass = "badge-delivering";
    if (order.status === "entregado") statusClass = "badge-delivered";
    
    const paymentLabel = order.paymentMethod === "pago_movil" ? "Pago Móvil" : `Efectivo ($${order.cashPaid ? order.cashPaid.toFixed(2) : order.totalUSD.toFixed(2)})`;
    
    return `
      <div class="order-admin-card">
        <div>
          <strong style="color:#FF5A1F;">${order.id}</strong><br>
          <span style="font-size:0.7rem; color:var(--text-muted);">${order.partnerName}</span><br>
          <span>Total: $${order.totalUSD.toFixed(2)} (${(order.totalUSD * order.bcvRateUsed).toFixed(2)} Bs)</span>
        </div>
        <div style="text-align: right;">
          <span class="order-badge ${statusClass}">${order.status}</span><br>
          <span style="font-size:0.65rem; color:var(--text-muted);">${paymentLabel}</span>
        </div>
      </div>
    `;
  }).join("");
}

function renderLogs() {
  const feed = document.getElementById("logs-feed");
  if (!feed) return;
  
  feed.innerHTML = state.logs.map(log => `
    <div class="log-item">
      <span class="log-time">[${log.timestamp}]</span><span>${log.text}</span>
    </div>
  `).join("");
}

function renderPhoneScreen() {
  const container = document.getElementById("phone-content-area");
  if (!container) return;
  
  // Limpiar buscador si cambiamos de rol
  if (currentRole !== "client") {
    document.getElementById("phone-search-wrapper").style.display = "none";
  } else {
    document.getElementById("phone-search-wrapper").style.display = "block";
  }

  // Actualizar hora del notch
  const islandTime = document.getElementById("island-time");
  if (islandTime) {
    islandTime.innerText = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  }

  // Generar contenido basado en rol
  if (currentRole === "client") {
    renderClientView(container);
  } else if (currentRole === "merchant") {
    renderMerchantView(container);
  } else if (currentRole === "driver") {
    renderDriverView(container);
  }
}

// =============================================================
// VISTA CLIENTE
// =============================================================
function renderClientView(container) {
  // Si hay un pedido activo que está siendo entregado, mostrar el estatus de rastreo
  const activeOrder = state.orders.find(o => o.status !== "entregado" && o.status !== "cancelado");
  
  if (activeOrder) {
    renderClientTrackingView(container, activeOrder);
    renderPhoneNavbar("tracking");
    return;
  }

  if (selectedPartner) {
    renderPartnerDetailView(container);
    renderPhoneNavbar("detail");
    return;
  }

  // Vista de Inicio Principal
  container.innerHTML = `
    <div class="view-container">
      <!-- Encabezado Cliente -->
      <div class="client-header">
        <div class="user-welcome">
          <span class="user-avatar">${state.currentUser.avatar}</span>
          <div class="welcome-text">
            <h3>¡Hola, ${state.currentUser.name.split(" ")[0]}!</h3>
            <p>📍 Lara: ${state.currentUser.address.substring(0, 22)}...</p>
          </div>
        </div>
        <div class="bolsillo-pill" onclick="showBolsilloModal()">
          <span>🎒 Bolsillo:</span>
          <strong>$${state.currentUser.bolsillo.toFixed(2)}</strong>
        </div>
      </div>
      
      <!-- Banners de Promoción -->
      <div class="promo-slider">
        <div class="promo-card">
          <span class="promo-tag">Cultura Guara</span>
          <span class="promo-title">¡Pepitos Gigantes con 15% de Descuento!</span>
          <span class="promo-subtitle">En Pepitos El Guaro pagando con Pago Móvil</span>
        </div>
        <div class="promo-card" style="background: linear-gradient(135deg, #2ED573 0%, #1B9E52 100%);">
          <span class="promo-tag">Salud Exprés</span>
          <span class="promo-title">FarmaVida Lara: Envíos Gratis 24/7</span>
          <span class="promo-subtitle">Palavecino e Iribarren cubierto al 100%</span>
        </div>
      </div>
      
      <!-- Selector de Módulo (Comida / Farmacia) -->
      <div class="module-selector">
        <div class="module-card ${activeModule === 'restaurante' ? 'active' : ''}" onclick="toggleModule('restaurante')">
          <span class="module-icon">🍔</span>
          <span class="module-name">Restaurantes</span>
          <span class="module-desc">Pepitos, Hamburguesas, Arepas</span>
        </div>
        <div class="module-card ${activeModule === 'farmacia' ? 'active' : ''}" onclick="toggleModule('farmacia')">
          <span class="module-icon">💊</span>
          <span class="module-name">Farmacias</span>
          <span class="module-desc">Medicinas y Cuidado Personal</span>
        </div>
      </div>
      
      <!-- Lista de Socios -->
      <div class="section-title-wrapper">
        <span class="section-title">${activeModule === 'restaurante' ? 'Establecimientos de Comida' : 'Farmacias Disponibles'}</span>
        <a href="#" class="section-link">Ver todos</a>
      </div>
      
      <div class="partners-vertical-list" id="partners-list-container">
        <!-- Renderizado dinámico de asociados -->
      </div>
    </div>
  `;
  
  renderPartnersList();
  renderPhoneNavbar("home");
  renderFloatingCartPill();
}

function toggleModule(moduleType) {
  activeModule = moduleType;
  log(`Cambiando módulo del cliente a: ${moduleType.toUpperCase()}`);
  renderPhoneScreen();
}

function renderPartnersList() {
  const listContainer = document.getElementById("partners-list-container");
  if (!listContainer) return;
  
  // Filtrar socios por tipo y búsqueda
  let filtered = partners.filter(p => p.type === activeModule);
  
  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase().trim();
    filtered = partners.filter(p => {
      // Coincide con nombre del local
      const nameMatch = p.name.toLowerCase().includes(q);
      // Coincide con platos/productos
      const productMatch = p.products.some(prod => 
        prod.name.toLowerCase().includes(q) || prod.description.toLowerCase().includes(q)
      );
      return nameMatch || productMatch;
    });
  }
  
  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">🔍</span>
        <div class="empty-text">No encontramos asociados o platos para "${searchQuery}"</div>
      </div>
    `;
    return;
  }
  
  listContainer.innerHTML = filtered.map(partner => {
    const priceRange = partner.type === "restaurante" ? "Comida" : "Salud";
    return `
      <div class="partner-card" onclick="selectPartner('${partner.id}')">
        <div class="partner-img-wrapper">
          <img class="partner-img" src="${partner.image}" alt="${partner.name}">
          ${partner.featured ? '<span class="partner-featured-badge">Destacado</span>' : ''}
        </div>
        <div class="partner-info">
          <div class="partner-meta-top">
            <div>
              <div class="partner-name">${partner.name}</div>
              <div class="partner-cuisine">${partner.cuisine} • ${partner.zone}</div>
            </div>
            <div class="partner-rating">⭐ ${partner.rating}</div>
          </div>
          <div class="partner-meta-bottom">
            <div class="partner-stat-item">🕒 ${partner.deliveryTime}</div>
            <div class="partner-stat-item">🛵 $${partner.deliveryFee.toFixed(2)} delivery</div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function selectPartner(partnerId) {
  selectedPartner = partners.find(p => p.id === partnerId);
  log(`Cliente seleccionó local: ${selectedPartner.name}`);
  renderPhoneScreen();
}

function renderPartnerDetailView(container) {
  const p = selectedPartner;
  const bcv = state.bcvRate;
  
  container.innerHTML = `
    <div class="view-container partner-detail-view">
      <button class="back-btn-header" onclick="goBackToHome()">
        <span>⬅️ volver a la lista</span>
      </button>
      
      <div class="partner-banner">
        <img src="${p.image}" alt="${p.name}">
        <div class="partner-banner-overlay">
          <div class="partner-banner-title">${p.name}</div>
          <div class="partner-banner-desc">${p.description}</div>
        </div>
      </div>
      
      <div class="section-title-wrapper" style="margin-bottom: 0.5rem;">
        <span class="section-title">Catálogo / Menú</span>
        <span style="font-size:0.65rem; color:var(--text-muted); font-weight:700;">Tasa BCV: ${bcv} Bs</span>
      </div>
      
      <div class="products-menu-grid">
        ${p.products.map(prod => {
          const priceBs = prod.price * bcv;
          return `
            <div class="product-item-card">
              <div class="product-details">
                <div>
                  <div class="product-title">${prod.name}</div>
                  <div class="product-desc">${prod.description}</div>
                </div>
                <div class="product-price-row">
                  <span class="price-usd">$${prod.price.toFixed(2)}</span>
                  <span class="price-bs">${priceBs.toLocaleString("es-VE", {minimumFractionDigits: 2})} Bs</span>
                </div>
              </div>
              <div class="product-img-add">
                <img class="product-thumb" src="${prod.photos[0]}" alt="${prod.name}" onclick="openProductPhotosModal('${p.id}', '${prod.id}')">
                <button class="add-to-cart-btn" onclick="addToCart('${p.id}', '${prod.id}')">+</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
  
  renderFloatingCartPill();
}

function goBackToHome() {
  selectedPartner = null;
  renderPhoneScreen();
}

// =============================================================
// CARRITO DE COMPRAS Y LOGICA CHECKOUT
// =============================================================
function addToCart(partnerId, productId) {
  const p = partners.find(x => x.id === partnerId);
  const prod = p.products.find(y => y.id === productId);
  
  // Limpiar carrito si compra de otro local
  if (state.cart.length > 0 && state.cart[0].partnerId !== partnerId) {
    state.cart = [];
    log("Carrito limpiado por cambiar de establecimiento.");
  }
  
  const existing = state.cart.find(item => item.productId === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      partnerId,
      partnerName: p.name,
      deliveryFee: p.deliveryFee,
      productId,
      name: prod.name,
      price: prod.price,
      quantity: 1
    });
  }
  
  log(`Agregado al carrito: ${prod.name} ($${prod.price.toFixed(2)})`);
  showToast(`Agregaste ${prod.name} al carrito`, "info");
  renderAll();
}

function removeFromCart(productId) {
  const itemIndex = state.cart.findIndex(item => item.productId === productId);
  if (itemIndex > -1) {
    const item = state.cart[itemIndex];
    item.quantity -= 1;
    if (item.quantity === 0) {
      state.cart.splice(itemIndex, 1);
    }
    log(`Reducido en carrito: ${item.name}`);
    renderAll();
    
    // Si el modal del carrito sigue abierto, refrescarlo
    if (document.getElementById("cart-modal-overlay")) {
      openCartModal();
    }
  }
}

function renderFloatingCartPill() {
  // Eliminar pill existente si hay uno
  const oldPill = document.querySelector(".floating-cart-pill");
  if (oldPill) oldPill.remove();
  
  if (state.cart.length === 0) return;
  
  const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalUSD = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const pill = document.createElement("div");
  pill.className = "floating-cart-pill";
  pill.onclick = openCartModal;
  pill.innerHTML = `
    <span class="cart-summary-text">🛒 Ver Pedido (${totalQty})</span>
    <span class="cart-summary-total">$${totalUSD.toFixed(2)}</span>
  `;
  
  document.getElementById("phone-screen").appendChild(pill);
}

function openCartModal() {
  const phoneScreen = document.getElementById("phone-screen");
  if (!phoneScreen) return;
  
  // Remover modal previo si existe
  const oldModal = document.getElementById("cart-modal-overlay");
  if (oldModal) oldModal.remove();
  
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = state.cart[0].deliveryFee;
  const total = subtotal + delivery;
  const bcv = state.bcvRate;
  
  const modal = document.createElement("div");
  modal.id = "cart-modal-overlay";
  modal.className = "modal-overlay";
  
  modal.innerHTML = `
    <div class="modal-sheet" id="cart-modal-sheet">
      <div class="modal-header">
        <span class="modal-title">Tu Pedido</span>
        <button class="modal-close" onclick="closeCartModal()">✕</button>
      </div>
      
      <div class="cart-items-list">
        ${state.cart.map(item => `
          <div class="cart-item">
            <div>
              <div class="cart-item-name">${item.name}</div>
              <div style="font-size:0.7rem; color:#FF5A1F; font-weight:700;">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
              <button class="qty-btn" onclick="removeFromCart('${item.productId}')">-</button>
              <span class="cart-qty">${item.quantity}</span>
              <button class="qty-btn" onclick="addToCart('${state.cart[0].partnerId}', '${item.productId}')">+</button>
            </div>
          </div>
        `).join("")}
      </div>
      
      <div class="checkout-breakdown">
        <div class="breakdown-row">
          <span>Subtotal:</span>
          <strong>$${subtotal.toFixed(2)}</strong>
        </div>
        <div class="breakdown-row">
          <span>Delivery en Lara:</span>
          <strong>$${delivery.toFixed(2)}</strong>
        </div>
        <div class="breakdown-row total">
          <span>Total en USD:</span>
          <strong>$${total.toFixed(2)}</strong>
        </div>
        <div class="breakdown-row" style="color:var(--text-main); font-weight:700;">
          <span>Total en Bs (BCV):</span>
          <strong>${(total * bcv).toLocaleString("es-VE", {minimumFractionDigits: 2})} Bs</strong>
        </div>
      </div>
      
      <div class="payment-selector">
        <span class="payment-title">MÉTODO DE PAGO</span>
        
        <div class="payment-option-card ${selectedPaymentMethod === 'pago_movil' ? 'selected' : ''}" onclick="selectPaymentMethod('pago_movil')">
          <div class="radio-circle"></div>
          <div class="payment-option-info">
            <span class="payment-option-title">Pago Móvil Automatizado (Recomendado)</span>
            <span class="payment-option-desc">Tasa del día: ${bcv} Bs/USD. Instantáneo y sin comisiones.</span>
          </div>
        </div>
        
        <div class="payment-option-card ${selectedPaymentMethod === 'efectivo' ? 'selected' : ''}" onclick="selectPaymentMethod('efectivo')">
          <div class="radio-circle"></div>
          <div class="payment-option-info">
            <span class="payment-option-title">Efectivo en Dólares ($)</span>
            <span class="payment-option-desc">Se requiere cambio exacto o el vuelto se va al Bolsillo.</span>
          </div>
        </div>
      </div>
      
      <div id="cash-calculator-container">
        <!-- Calculadora de vuelto si selecciona efectivo -->
      </div>
      
      <button class="btn-primary-action" onclick="processCheckout()">Confirmar Pedido</button>
    </div>
  `;
  
  phoneScreen.appendChild(modal);
  
  // Renderizar la calculadora si está en efectivo
  renderCashCalculator();
}

function closeCartModal() {
  const modal = document.getElementById("cart-modal-overlay");
  if (modal) modal.remove();
}

function selectPaymentMethod(method) {
  selectedPaymentMethod = method;
  log(`Cliente cambió método de pago a: ${method.toUpperCase()}`);
  
  // Refrescar tarjetas de pago en el modal
  const cards = document.querySelectorAll(".payment-option-card");
  cards.forEach((card, idx) => {
    if ((idx === 0 && method === "pago_movil") || (idx === 1 && method === "efectivo")) {
      card.classList.add("selected");
    } else {
      card.classList.remove("selected");
    }
  });
  
  renderCashCalculator();
}

function renderCashCalculator() {
  const container = document.getElementById("cash-calculator-container");
  if (!container) return;
  
  if (selectedPaymentMethod !== "efectivo") {
    container.innerHTML = "";
    return;
  }
  
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = state.cart[0].deliveryFee;
  const total = subtotal + delivery;
  
  // Calcular vuelto inicial para el preset seleccionado
  const change = selectedCashPreset - total;
  const changeBs = change * state.bcvRate;
  
  container.innerHTML = `
    <div class="cash-change-calculator">
      <div class="payment-title">¿Con qué billete vas a pagar?</div>
      <div class="cash-options-grid">
        <button class="btn-cash-preset ${selectedCashPreset === 5 ? 'active' : ''}" onclick="setCashPreset(5)" ${5 < total ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>$5</button>
        <button class="btn-cash-preset ${selectedCashPreset === 10 ? 'active' : ''}" onclick="setCashPreset(10)" ${10 < total ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>$10</button>
        <button class="btn-cash-preset ${selectedCashPreset === 20 ? 'active' : ''}" onclick="setCashPreset(20)" ${20 < total ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>$20</button>
        <button class="btn-cash-preset ${selectedCashPreset === 50 ? 'active' : ''}" onclick="setCashPreset(50)" ${50 < total ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>$50</button>
        <button class="btn-cash-preset ${selectedCashPreset === 100 ? 'active' : ''}" onclick="setCashPreset(100)" ${100 < total ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : ''}>$100</button>
        <button class="btn-cash-preset" style="border:1px solid #FF5A1F; color:#FF5A1F; font-size:0.6rem;">Vuelto al Bolsillo</button>
      </div>
      <div class="vuelto-feedback" id="vuelto-feedback-text">
        ${change >= 0 
          ? `Vuelto estimado: $${change.toFixed(2)} (${changeBs.toFixed(2)} Bs)<br><span style="font-size:0.6rem; color:var(--text-muted);">Puedes guardarlo en el monedero digital "Bolsillo Dale!" si el repartidor no tiene cambio exacto.</span>`
          : `<span style="color:#FF1F6D;">Monto insuficiente para pagar el pedido.</span>`}
      </div>
    </div>
  `;
}

function setCashPreset(amount) {
  selectedCashPreset = amount;
  renderCashCalculator();
}

function processCheckout() {
  if (state.cart.length === 0) return;
  
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = state.cart[0].deliveryFee;
  const total = subtotal + delivery;
  
  // Si paga en efectivo y el billete es menor al total
  if (selectedPaymentMethod === "efectivo" && selectedCashPreset < total) {
    showToast("Por favor selecciona un billete que cubra el costo total.", "error");
    return;
  }
  
  const orderId = `DALE-${Math.floor(1000 + Math.random() * 9000)}`;
  
  const newOrder = {
    id: orderId,
    createdAt: new Date().toISOString(),
    partnerId: state.cart[0].partnerId,
    partnerName: state.cart[0].partnerName,
    items: state.cart.map(i => ({ productId: i.productId, name: i.name, price: i.price, quantity: i.quantity })),
    subtotalUSD: subtotal,
    deliveryUSD: delivery,
    totalUSD: total,
    paymentMethod: selectedPaymentMethod,
    bcvRateUsed: state.bcvRate,
    status: "pendiente", // pendiente | preparando | despachado | entregado
    deliveryId: null,
    rating: null
  };
  
  if (selectedPaymentMethod === "efectivo") {
    newOrder.cashPaid = selectedCashPreset;
    newOrder.changeDue = selectedCashPreset - total;
  }
  
  // Agregar pedido al estado global
  state.orders.unshift(newOrder);
  
  // Limpiar carrito
  state.cart = [];
  selectedPartner = null;
  
  closeCartModal();
  
  log(`Nuevo pedido creado: ${orderId} en ${newOrder.partnerName} por $${total.toFixed(2)}`);
  showToast(`¡Pedido ${orderId} recibido! Enviando a cocina.`, "success");
  
  // Notificar en consola de Admin
  log(`Alerta de cocina: Pedido ${orderId} recibido en la bandeja del asociado.`);
  
  renderAll();
}

// =============================================================
// SEGUIMIENTO DE PEDIDOS (CLIENTE TRACKING)
// =============================================================
function renderClientTrackingView(container, order) {
  const delivery = domiciliarios.find(d => d.id === order.deliveryId) || { name: "Buscando repartidor...", vehicle: "-", rating: "-" };
  const bcv = state.bcvRate;
  
  let statusText = "Esperando que el restaurante confirme...";
  let progressPercent = 15;
  
  if (order.status === "preparando") {
    statusText = "El restaurante está preparando tu orden...";
    progressPercent = 50;
  } else if (order.status === "despachado") {
    statusText = "¡Tu pedido está en camino a tu dirección!";
    progressPercent = 80;
  } else if (order.status === "entregado") {
    statusText = "Entregado. ¡Buen provecho!";
    progressPercent = 100;
  }
  
  container.innerHTML = `
    <div class="view-container active-delivery-route">
      <div style="text-align: center; margin-bottom: 0.5rem;">
        <span style="font-size:0.7rem; color:var(--text-muted); font-weight:700;">PEDIDO EN CURSO</span>
        <h3 style="font-family:var(--font-display); font-weight:800; color:#FF5A1F; font-size:1.3rem;">${order.id}</h3>
        <p style="font-size:0.75rem; font-weight:600; color:var(--text-muted);">${order.partnerName}</p>
      </div>
      
      <!-- Barra de progreso premium -->
      <div style="background:var(--bg-card-hover); height:8px; border-radius:10px; width:100%; overflow:hidden; position:relative;">
        <div style="background:var(--primary-gradient); width:${progressPercent}%; height:100%; transition:var(--transition-smooth);"></div>
      </div>
      
      <div style="display:flex; justify-content:space-between; font-size:0.65rem; font-weight:700; color:var(--text-muted);">
        <span style="${progressPercent >= 15 ? 'color:#FF5A1F;' : ''}">Confirmado</span>
        <span style="${progressPercent >= 50 ? 'color:#FF5A1F;' : ''}">Cocina</span>
        <span style="${progressPercent >= 80 ? 'color:#FF5A1F;' : ''}">En Camino</span>
        <span style="${progressPercent >= 100 ? 'color:#FF5A1F;' : ''}">Entregado</span>
      </div>
      
      <div class="merchant-mini-metric" style="background:rgba(255, 90, 31, 0.03); border:1px solid rgba(255, 90, 31, 0.15);">
        <div style="font-size:0.75rem; font-weight:700; color:var(--text-main);">${statusText}</div>
        <div style="font-size:0.6rem; color:var(--text-muted); margin-top:2px;">Latencia de red simulada en Lara: 1-3 minutos</div>
      </div>
      
      <!-- Datos del domiciliario -->
      <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-card-hover); padding:0.8rem; border-radius:var(--radius-md); border:1px solid var(--border-color);">
        <div style="display:flex; gap:0.5rem; align-items:center;">
          <span style="font-size:1.8rem;">🛵</span>
          <div>
            <div style="font-size:0.8rem; font-weight:700;">${delivery.name}</div>
            <div style="font-size:0.65rem; color:var(--text-muted);">${delivery.vehicle}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <span style="font-size:0.75rem; font-weight:700; color:#FFB300;">⭐ ${delivery.rating || 'N/A'}</span>
        </div>
      </div>
      
      <!-- Detalle financiero -->
      <div class="checkout-breakdown" style="margin-bottom:0;">
        <div class="breakdown-row">
          <span>Método de Pago:</span>
          <strong>${order.paymentMethod === 'pago_movil' ? 'Pago Móvil' : 'Efectivo'}</strong>
        </div>
        ${order.paymentMethod === 'efectivo' ? `
          <div class="breakdown-row">
            <span>Pagas con:</span>
            <strong>$${order.cashPaid.toFixed(2)}</strong>
          </div>
          <div class="breakdown-row" style="color:#FF5A1F; font-weight:700;">
            <span>Vuelto Pendiente:</span>
            <strong>$${order.changeDue.toFixed(2)} (${(order.changeDue * bcv).toFixed(2)} Bs)</strong>
          </div>
        ` : ''}
        <div class="breakdown-row total">
          <span>Total a cobrar:</span>
          <strong>$${order.totalUSD.toFixed(2)} (${(order.totalUSD * bcv).toFixed(2)} Bs)</strong>
        </div>
      </div>
      
      <p style="font-size:0.6rem; color:var(--text-muted); text-align:center; font-style:italic;">
        💡 Puedes alternar al rol de <strong>Asociado</strong> para cocinar el pedido, o al rol de <strong>Domiciliario</strong> para despacharlo y entregarlo.
      </p>
    </div>
  `;
}

// =============================================================
// VISTA ASOCIADO (MERCHANT / TIENDA)
// =============================================================
function renderMerchantView(container) {
  // Encontrar restaurante asociado para la simulación
  const merchantStore = partners[0]; // Pepitos El Guaro
  
  // Filtrar pedidos que pertenecen a este establecimiento
  const queue = state.orders.filter(o => o.partnerId === merchantStore.id && o.status !== "entregado" && o.status !== "cancelado");
  const salesUSD = state.orders.filter(o => o.partnerId === merchantStore.id && o.status === "entregado").reduce((sum, o) => sum + o.totalUSD, 0);
  
  container.innerHTML = `
    <div class="view-container merchant-dashboard-view">
      <div class="merchant-header-info">
        <div>
          <div class="merchant-name-title">${merchantStore.name}</div>
          <div style="font-size:0.65rem; color:var(--text-muted);">${merchantStore.cuisine} • ${merchantStore.zone}</div>
        </div>
        <span class="merchant-status-badge">Abierto</span>
      </div>
      
      <div class="merchant-metrics">
        <div class="merchant-mini-metric">
          <div class="metric-title">Pedidos Activos</div>
          <div class="merchant-mini-value" style="color:#FF5A1F;">${queue.length}</div>
        </div>
        <div class="merchant-mini-metric">
          <div class="metric-title">Ventas Totales</div>
          <div class="merchant-mini-value">${salesUSD > 0 ? `$${salesUSD.toFixed(2)}` : '$0.00'}</div>
        </div>
      </div>
      
      <div class="section-title-wrapper" style="margin-bottom:0.2rem;">
        <span class="section-title">Cola de Pedidos</span>
        <span class="order-badge badge-pending" style="font-size:0.6rem;">Cocina Activa</span>
      </div>
      
      <div class="merchant-orders-queue">
        ${queue.length === 0 ? `
          <div class="empty-state">
            <span class="empty-icon">🍳</span>
            <div class="empty-text">No tienes pedidos pendientes por preparar en este momento.</div>
          </div>
        ` : queue.map(order => {
          let actionBtnLabel = "Aceptar Pedido e Iniciar Cocina";
          let actionFunction = `acceptOrder('${order.id}')`;
          
          if (order.status === "preparando") {
            actionBtnLabel = "Completar Cocción y Despachar";
            actionFunction = `dispatchOrder('${order.id}')`;
          } else if (order.status === "despachado") {
            actionBtnLabel = "Esperando que Domiciliario entregue...";
            actionFunction = "#";
          }
          
          return `
            <div class="merchant-order-card">
              <div class="merchant-order-top">
                <span style="color:#FF5A1F; font-weight:800;">${order.id}</span>
                <span class="order-badge ${order.status === 'preparando' ? 'badge-preparing' : 'badge-pending'}">${order.status}</span>
              </div>
              <div class="merchant-order-items">
                ${order.items.map(item => `• ${item.quantity}x ${item.name}`).join("<br>")}
              </div>
              <div style="font-size:0.75rem; font-weight:700; display:flex; justify-content:space-between;">
                <span>Total a recibir:</span>
                <span style="color:#2ED573;">$${order.subtotalUSD.toFixed(2)}</span>
              </div>
              <div class="merchant-order-actions">
                ${order.status === "despachado" 
                  ? `<div style="text-align:center; font-size:0.7rem; color:var(--text-muted); font-weight:700; padding:0.5rem; border:1px dashed var(--border-color); border-radius:8px;">🛵 El motorizado va en ruta de entrega</div>`
                  : `<button class="btn-merchant-action" onclick="${actionFunction}">${actionBtnLabel}</button>`
                }
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
  renderPhoneNavbar("merchant");
}

function acceptOrder(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (order) {
    order.status = "preparando";
    log(`Establecimiento ${order.partnerName} comenzó a cocinar el pedido ${orderId}`);
    showToast(`Pedido ${orderId} en preparación`, "info");
    renderAll();
  }
}

function dispatchOrder(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (order) {
    order.status = "despachado";
    log(`Pedido ${orderId} despachado de cocina. Buscando repartidores Dale! más cercanos.`);
    showToast(`Pedido ${orderId} listo y despachado`, "info");
    
    // Simular que un domiciliario recibe la oferta inmediatamente en Lara
    const randomDriver = domiciliarios[Math.floor(Math.random() * domiciliarios.length)];
    order.deliveryId = randomDriver.id;
    
    log(`Sistema Dale!: Asignando oferta de delivery del pedido ${orderId} a domiciliario ${randomDriver.name}`);
    
    renderAll();
  }
}

// =============================================================
// VISTA DOMICILIARIO (MOTORIZADO)
// =============================================================
function renderDriverView(container) {
  // Escoger conductor activo para la simulación
  const driver = domiciliarios[0]; // José Gregorio Colmenares
  
  // Buscar si tiene un pedido activo asignado a él
  const activeDelivery = state.orders.find(o => o.deliveryId === driver.id && o.status !== "entregado");
  
  // Buscar si hay ofertas disponibles (pedidos despachados que aún no tienen chofer asignado)
  // O pedidos "despachados" asignados a él pero que requiere aceptar la oferta
  
  container.innerHTML = `
    <div class="view-container delivery-dashboard-view">
      <div class="delivery-profile-card">
        <div class="delivery-profile-info">
          <span class="delivery-avatar">${driver.avatar}</span>
          <div class="delivery-details">
            <h4>${driver.name}</h4>
            <p>🛵 ${driver.vehicle}</p>
          </div>
        </div>
        <div class="delivery-wallet">
          <div class="delivery-wallet-title">Comisiones Hoy</div>
          <div class="delivery-wallet-val">$${driver.wallet.toFixed(2)}</div>
        </div>
      </div>
      
      ${activeDelivery 
        ? renderActiveDriverDelivery(activeDelivery, driver)
        : renderDriverOffersFeed(driver)
      }
    </div>
  `;
  renderPhoneNavbar("driver");
}

function renderDriverOffersFeed(driver) {
  // Buscar pedidos despachados sin domiciliario o asignados que estén en fase "despachado" pero no entregados
  const offers = state.orders.filter(o => o.status === "despachado" && (!o.deliveryId || o.deliveryId === driver.id));
  
  return `
    <div class="section-title-wrapper" style="margin-bottom:0.2rem;">
      <span class="section-title">Ofertas de Delivery en Lara</span>
      <span class="order-badge badge-pending" style="font-size:0.6rem; background:#FF5A1F; color:#FFFFFF;">${offers.length} Nuevas</span>
    </div>
    
    <div class="delivery-offers-feed">
      ${offers.length === 0 ? `
        <div class="empty-state">
          <span class="empty-icon">📍</span>
          <div class="empty-text">No hay ofertas de delivery en Barquisimeto/Cabudare en este momento.</div>
        </div>
      ` : offers.map(order => {
        // Comisión calculada en base al fee del delivery
        const commission = order.deliveryUSD * 0.90; // 90% para el motorizado
        const payoutBs = commission * state.bcvRate;
        
        return `
          <div class="delivery-offer-card">
            <div class="delivery-commission-pill">
              Comisión: $${commission.toFixed(2)} (${payoutBs.toFixed(2)} Bs)
            </div>
            
            <div class="delivery-route-info">
              <div class="route-stop pickup">
                🛒 <strong>Retiro:</strong> ${order.partnerName}
              </div>
              <div class="route-stop destination">
                📍 <strong>Destino:</strong> ${state.currentUser.address.substring(0, 35)}...
              </div>
            </div>
            
            <div class="route-details-row">
              <span>Distancia: 3.8 km</span>
              <span>Distrito: Iribarren</span>
            </div>
            
            <div style="font-size:0.75rem; margin-top:2px;">
              Método de Pago: <strong style="color:#FF5A1F;">${order.paymentMethod === 'pago_movil' ? 'Pago Móvil' : 'Efectivo'}</strong>
              ${order.paymentMethod === 'efectivo' ? `<br><span style="color:#FF1F6D; font-weight:700;">⚠️ Llevar vuelto de $${order.changeDue.toFixed(2)}</span>` : ''}
            </div>
            
            <button class="btn-accept-delivery" onclick="acceptDeliveryOffer('${order.id}', '${driver.id}')">Aceptar Entrega</button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function acceptDeliveryOffer(orderId, driverId) {
  const order = state.orders.find(o => o.id === orderId);
  const driver = domiciliarios.find(d => d.id === driverId);
  if (order && driver) {
    order.deliveryId = driver.id;
    order.status = "despachado"; // en camino
    log(`Domiciliario ${driver.name} aceptó la entrega del pedido ${orderId}`);
    showToast(`Entrega ${orderId} aceptada. ¡En camino al comercio!`, "success");
    renderAll();
  }
}

function renderActiveDriverDelivery(order, driver) {
  const bcv = state.bcvRate;
  const commission = order.deliveryUSD * 0.90;
  
  // Simulador de estados internos del motorizado
  let currentStepText = "Ir al comercio a retirar el pedido";
  let stepActionFunction = `markOrderAsPickedUp('${order.id}')`;
  let stepActionLabel = "Marcar como Recibido en Establecimiento";
  
  if (order.driverPickedUp) {
    currentStepText = "Entregar el pedido en la dirección del cliente";
    stepActionFunction = `markOrderAsDelivered('${order.id}', '${driver.id}')`;
    stepActionLabel = "Confirmar Entrega y Cobro al Cliente";
  }
  
  return `
    <div class="active-delivery-route">
      <div style="text-align: center; margin-bottom: 0.2rem;">
        <span style="font-size:0.6rem; color:#FF5A1F; font-weight:800; letter-spacing:1px; text-transform:uppercase;">RUTA ACTIVA</span>
        <h4 style="font-family:var(--font-display); font-weight:800; font-size:1.1rem; color:var(--text-main);">${order.id}</h4>
      </div>
      
      <!-- Mini mapa dinámico -->
      <div class="simulated-map" id="delivery-mini-map">
        <div class="map-line"></div>
        <span class="map-marker pickup" title="Establecimiento">🏪</span>
        <span class="map-marker moto" title="Tu posición">🛵</span>
        <span class="map-marker destination" title="Cliente">🏠</span>
      </div>
      
      <div class="merchant-mini-metric" style="background:rgba(255,90,31,0.03); border:1px solid rgba(255,90,31,0.15); padding:0.6rem;">
        <div style="font-size:0.75rem; font-weight:700;">${currentStepText}</div>
        <div style="font-size:0.6rem; color:var(--text-muted);">Comisión asegurada: $${commission.toFixed(2)} (${(commission*bcv).toFixed(2)} Bs)</div>
      </div>
      
      <div class="checkout-breakdown" style="padding:0.7rem; font-size:0.7rem; gap:0.3rem;">
        <div class="breakdown-row">
          <span>Establecimiento:</span>
          <strong>${order.partnerName}</strong>
        </div>
        <div class="breakdown-row">
          <span>Dirección Cliente:</span>
          <strong style="max-width:180px; text-align:right;">${state.currentUser.address}</strong>
        </div>
        <div class="breakdown-row">
          <span>Método de Pago:</span>
          <strong style="text-transform:uppercase; color:#FF5A1F;">${order.paymentMethod === 'pago_movil' ? 'Pago Móvil' : 'Efectivo'}</strong>
        </div>
        ${order.paymentMethod === 'efectivo' ? `
          <div class="breakdown-row" style="background:rgba(255, 31, 109, 0.08); padding:0.3rem; border-radius:6px; border:1px dashed #FF1F6D;">
            <span style="color:#FF1F6D; font-weight:700;">Cobrar al cliente:</span>
            <strong style="color:#FF1F6D;">$${order.cashPaid.toFixed(2)}</strong>
          </div>
          <div class="breakdown-row" style="background:rgba(46, 213, 115, 0.08); padding:0.3rem; border-radius:6px; border:1px dashed #2ED573;">
            <span style="color:#1B9E52; font-weight:700;">Dar de Vuelto:</span>
            <strong style="color:#1B9E52;">$${order.changeDue.toFixed(2)} (${(order.changeDue * bcv).toFixed(2)} Bs)</strong>
          </div>
        ` : ''}
      </div>
      
      <div class="delivery-steps-actions">
        <button class="btn-primary-action" onclick="${stepActionFunction}">${stepActionLabel}</button>
      </div>
    </div>
  `;
}

function markOrderAsPickedUp(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (order) {
    order.driverPickedUp = true;
    log(`Domiciliario retiró el pedido ${orderId} del establecimiento y va en ruta de entrega.`);
    showToast("Pedido retirado del comercio. ¡Ruta al cliente iniciada!", "info");
    renderAll();
  }
}

function markOrderAsDelivered(orderId, driverId) {
  const order = state.orders.find(o => o.id === orderId);
  const driver = domiciliarios.find(d => d.id === driverId);
  
  if (order && driver) {
    order.status = "entregado";
    const commission = order.deliveryUSD * 0.90;
    
    // Incrementar billetera del repartidor
    driver.wallet += commission;
    
    log(`Domiciliario ${driver.name} entregó con éxito el pedido ${orderId}.`);
    
    // Simular el pago móvil automático instantáneo de la comisión
    const bcv = order.bcvRateUsed;
    const commBs = commission * bcv;
    log(`AUTOMACIÓN BANCO DALE!: Transacción Pago Móvil exitosa enviada a la cuenta de ${driver.name}. Monto: ${commBs.toFixed(2)} Bs ($${commission.toFixed(2)})`);
    
    // Manejar el Bolsillo si pagó en efectivo
    if (order.paymentMethod === "efectivo" && order.changeDue > 0) {
      // Por defecto, simulamos que el cliente decide guardar el vuelto en su "Bolsillo Dale!" virtual
      state.currentUser.bolsillo += order.changeDue;
      log(`Bolsillo Dale!: Vuelto del cliente de $${order.changeDue.toFixed(2)} (${(order.changeDue * bcv).toFixed(2)} Bs) depositado de forma digital en su monedero virtual.`);
      showToast(`$${order.changeDue.toFixed(2)} depositados en tu Bolsillo Dale!`, "success");
    }
    
    showToast(`Pedido ${orderId} entregado con éxito. Comisión abonada al motorizado.`, "success");
    
    // Abrir ventana de calificación en la vista del Cliente (para simular el feedback)
    currentRole = "client";
    const tabs = document.querySelectorAll(".role-tab");
    tabs.forEach(t => {
      if (t.dataset.role === "client") t.classList.add("active");
      else t.classList.remove("active");
    });
    
    renderAll();
    openRatingModal(orderId);
  }
}

// =============================================================
// CALIFICACIONES Y RESEÑAS
// =============================================================
function openRatingModal(orderId) {
  const phoneScreen = document.getElementById("phone-screen");
  if (!phoneScreen) return;
  
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  
  // Limpiar modal previo
  const oldModal = document.getElementById("rating-modal-overlay");
  if (oldModal) oldModal.remove();
  
  ratingStars = 5; // reiniciar estrellas
  
  const modal = document.createElement("div");
  modal.id = "rating-modal-overlay";
  modal.className = "modal-overlay";
  
  modal.innerHTML = `
    <div class="modal-sheet" id="rating-modal-sheet" style="text-align:center;">
      <span style="font-size:3rem; margin-bottom:0.5rem;">🎉</span>
      <h3 style="font-family:var(--font-display); font-weight:800; font-size:1.15rem; margin-bottom:0.2rem;">¡Pedido Entregado!</h3>
      <p style="font-size:0.75rem; color:var(--text-muted); margin-bottom:1rem;">¿Qué tal fue tu experiencia con <strong>${order.partnerName}</strong> y tu repartidor de Dale!?</p>
      
      <div class="rating-stars-container">
        <span class="star-icon active" onclick="setRatingStars(1)" id="star-1">★</span>
        <span class="star-icon active" onclick="setRatingStars(2)" id="star-2">★</span>
        <span class="star-icon active" onclick="setRatingStars(3)" id="star-3">★</span>
        <span class="star-icon active" onclick="setRatingStars(4)" id="star-4">★</span>
        <span class="star-icon active" onclick="setRatingStars(5)" id="star-5">★</span>
      </div>
      
      <textarea id="rating-comment" class="input-premium" style="width:100%; height:80px; font-size:0.75rem; font-weight:500; resize:none; margin-bottom:1.2rem; padding:0.6rem;" placeholder="Escribe un comentario o sugerencia para mejorar Dale!... (opcional)"></textarea>
      
      <button class="btn-primary-action" onclick="submitRating('${orderId}')">Enviar Calificación</button>
    </div>
  `;
  
  phoneScreen.appendChild(modal);
}

function setRatingStars(stars) {
  ratingStars = stars;
  for (let i = 1; i <= 5; i++) {
    const star = document.getElementById(`star-${i}`);
    if (star) {
      if (i <= stars) {
        star.classList.add("active");
      } else {
        star.classList.remove("active");
      }
    }
  }
}

function submitRating(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  const comment = document.getElementById("rating-comment").value.trim();
  
  if (order) {
    order.rating = {
      stars: ratingStars,
      comment: comment || "Sin comentarios adicionales"
    };
    
    log(`Calificación de cliente para pedido ${orderId}: ⭐ ${ratingStars} estrellas. Comentario: "${comment || 'Ninguno'}"`);
    showToast("¡Gracias por calificar tu entrega!", "success");
    
    const modal = document.getElementById("rating-modal-overlay");
    if (modal) modal.remove();
    
    renderAll();
  }
}

// =============================================================
// MODALES EXTRA: BOLSILLO & VISOR DE FOTOS DE PRODUCTO
// =============================================================
function showBolsilloModal() {
  const phoneScreen = document.getElementById("phone-screen");
  if (!phoneScreen) return;
  
  const bcv = state.bcvRate;
  const saldoUSD = state.currentUser.bolsillo;
  const saldoBs = saldoUSD * bcv;
  
  const modal = document.createElement("div");
  modal.id = "bolsillo-modal-overlay";
  modal.className = "modal-overlay";
  
  modal.innerHTML = `
    <div class="modal-sheet" style="text-align:center; padding:2rem 1.5rem;">
      <div class="modal-header" style="margin-bottom:0.5rem;">
        <span class="modal-title">🎒 Bolsillo Dale!</span>
        <button class="modal-close" onclick="closeBolsilloModal()">✕</button>
      </div>
      
      <span style="font-size:2.8rem; margin-bottom:0.5rem;">🎒</span>
      <h4 style="font-family:var(--font-display); font-weight:800; font-size:1.1rem; margin-bottom:0.2rem;">Tu Monedero Virtual de Vueltos</h4>
      <p style="font-size:0.7rem; color:var(--text-muted); line-height:1.4; margin-bottom:1.5rem;">En Venezuela, dar vueltos en efectivo de baja denominación es difícil. En <strong>Dale!</strong> lo solucionamos: el vuelto faltante se deposita digitalmente aquí para usarlo en tu próxima compra.</p>
      
      <div style="background:var(--bg-card-hover); border-radius:var(--radius-lg); padding:1.2rem; border:1px solid var(--border-color); margin-bottom:1.5rem;">
        <div style="font-size:0.75rem; text-transform:uppercase; color:var(--text-muted); font-weight:700; margin-bottom:0.2rem;">Saldo Disponible</div>
        <div style="font-family:var(--font-display); font-weight:800; font-size:2.2rem; color:#FF5A1F;">$${saldoUSD.toFixed(2)}</div>
        <div style="font-weight:700; font-size:1rem; color:var(--text-muted); margin-top:2px;">${saldoBs.toLocaleString("es-VE", {minimumFractionDigits: 2})} Bs</div>
      </div>
      
      <button class="btn-primary-action" onclick="closeBolsilloModal()">Entendido</button>
    </div>
  `;
  
  phoneScreen.appendChild(modal);
}

function closeBolsilloModal() {
  const modal = document.getElementById("bolsillo-modal-overlay");
  if (modal) modal.remove();
}

function openProductPhotosModal(partnerId, productId) {
  const phoneScreen = document.getElementById("phone-screen");
  if (!phoneScreen) return;
  
  const p = partners.find(x => x.id === partnerId);
  const prod = p.products.find(y => y.id === productId);
  
  const modal = document.createElement("div");
  modal.id = "photos-modal-overlay";
  modal.className = "modal-overlay";
  
  modal.innerHTML = `
    <div class="modal-sheet" style="max-height:90%;">
      <div class="modal-header" style="margin-bottom:0.8rem;">
        <div class="modal-title" style="font-size:0.95rem;">${prod.name}</div>
        <button class="modal-close" onclick="closePhotosModal()">✕</button>
      </div>
      
      <div style="position:relative;">
        <img id="main-gallery-view" class="active-gallery-main" src="${prod.photos[0]}" alt="${prod.name}">
      </div>
      
      <div class="product-photo-gallery">
        ${prod.photos.map((photo, index) => `
          <img class="gallery-image ${index === 0 ? 'active' : ''}" src="${photo}" alt="Foto ${index + 1}" onclick="switchGalleryPhoto(this, '${photo}')">
        `).join("")}
      </div>
      
      <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:1rem; line-height:1.3;">
        ${prod.description}
      </div>
      
      <button class="btn-primary-action" onclick="addToCart('${partnerId}', '${productId}'); closePhotosModal();">
        Agregar al Carrito ($${prod.price.toFixed(2)})
      </button>
    </div>
  `;
  
  phoneScreen.appendChild(modal);
}

function switchGalleryPhoto(el, src) {
  document.getElementById("main-gallery-view").src = src;
  const imgs = document.querySelectorAll(".gallery-image");
  imgs.forEach(img => img.classList.remove("active"));
  el.classList.add("active");
}

function closePhotosModal() {
  const modal = document.getElementById("photos-modal-overlay");
  if (modal) modal.remove();
}

// =============================================================
// NAVEGACION INTERNA DEL TELEFONO Y ROL SELECTOR
// =============================================================
function renderPhoneNavbar(currentSubView) {
  const oldNavbar = document.querySelector(".phone-nav-bar");
  if (oldNavbar) oldNavbar.remove();
  
  const navbar = document.createElement("div");
  navbar.className = "phone-nav-bar";
  
  if (currentRole === "client") {
    navbar.innerHTML = `
      <button class="nav-item ${currentSubView === 'home' || currentSubView === 'detail' ? 'active' : ''}" onclick="goBackToHome()">
        <span class="icon">🏠</span>
        <span>Inicio</span>
      </button>
      <button class="nav-item ${currentSubView === 'tracking' ? 'active' : ''}" onclick="renderPhoneScreen()">
        <span class="icon">🛵</span>
        <span>Pedidos</span>
      </button>
      <button class="nav-item" onclick="showBolsilloModal()">
        <span class="icon">🎒</span>
        <span>Bolsillo</span>
      </button>
    `;
  } else if (currentRole === "merchant") {
    navbar.innerHTML = `
      <button class="nav-item active">
        <span class="icon">🍳</span>
        <span>Cocina</span>
      </button>
      <button class="nav-item" style="opacity:0.5; cursor:not-allowed;">
        <span class="icon">📊</span>
        <span>Ventas</span>
      </button>
      <button class="nav-item" style="opacity:0.5; cursor:not-allowed;">
        <span class="icon">⚙️</span>
        <span>Menú</span>
      </button>
    `;
  } else if (currentRole === "driver") {
    navbar.innerHTML = `
      <button class="nav-item active">
        <span class="icon">📍</span>
        <span>Entregas</span>
      </button>
      <button class="nav-item" style="opacity:0.5; cursor:not-allowed;">
        <span class="icon">🏦</span>
        <span>Banco</span>
      </button>
      <button class="nav-item" style="opacity:0.5; cursor:not-allowed;">
        <span class="icon">👤</span>
        <span>Perfil</span>
      </button>
    `;
  }
  
  // Agregar indicador de barra de inicio tipo iOS
  const indicator = document.createElement("div");
  indicator.className = "home-indicator";
  navbar.appendChild(indicator);
  
  document.getElementById("phone-screen").appendChild(navbar);
}

// Exportar funciones globales para los onclicks del HTML inline
window.toggleModule = toggleModule;
window.selectPartner = selectPartner;
window.goBackToHome = goBackToHome;
window.openProductPhotosModal = openProductPhotosModal;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.selectPaymentMethod = selectPaymentMethod;
window.setCashPreset = setCashPreset;
window.processCheckout = processCheckout;
window.showBolsilloModal = showBolsilloModal;
window.closeBolsilloModal = closeBolsilloModal;
window.switchGalleryPhoto = switchGalleryPhoto;
window.closePhotosModal = closePhotosModal;
window.acceptOrder = acceptOrder;
window.dispatchOrder = dispatchOrder;
window.acceptDeliveryOffer = acceptDeliveryOffer;
window.markOrderAsPickedUp = markOrderAsPickedUp;
window.markOrderAsDelivered = markOrderAsDelivered;
window.setRatingStars = setRatingStars;
window.submitRating = submitRating;
