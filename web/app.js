/**
 * L'ORÉAL PROFESSIONNEL PARIS - WEB APP ESTÁTICA
 * Diagnóstico Capilar Personalizado & Checkout WhatsApp
 */

// -------------------------------------------------------------
// CONFIGURACIÓN COMERCIAL
// -------------------------------------------------------------
// Reemplaza con tu número de WhatsApp de ventas con código de país (Ej: 56912345678 para Chile)
const CONFIG = {
  WHATSAPP_PHONE: "56998378437", // Número configurado para pedidos directos
  CURRENCY: "CLP"
};

// -------------------------------------------------------------
// BANCO DE PREGUNTAS DEL DIAGNÓSTICO
// -------------------------------------------------------------
const QUIZ_QUESTIONS = [
  {
    step: 1,
    category: "Paso 1 de 4 • Textura Capilar",
    title: "¿Cuál es el patrón o textura de tu cabello?",
    subtitle: "Selecciona la forma natural de tu hebra capilar.",
    key: "patron",
    options: [
      {
        id: "liso",
        icon: "✨",
        title: "Liso o ligeramente ondeado",
        desc: "Hebra lisa o con ondas muy suaves propensas a pérdida de brillo."
      },
      {
        id: "ondulado",
        icon: "🌊",
        title: "Ondulado natural con frizz",
        desc: "Ondas marcadas que requieren control de volumen y suavidad."
      },
      {
        id: "rizado",
        icon: "🌀",
        title: "Rizado o Crespo definido",
        desc: "Espirales o rizos cerrados con alta necesidad de nutrición."
      }
    ]
  },
  {
    step: 2,
    category: "Paso 2 de 4 • Cuero Cabelludo",
    title: "¿Cuál es el estado de tu raíz capilar?",
    subtitle: "Identifica cómo se comporta tu cuero cabelludo.",
    key: "raiz",
    options: [
      {
        id: "grasa",
        icon: "💧",
        title: "Grasa o pesada",
        desc: "Sensación de exceso de oleosidad en menos de 24 horas."
      },
      {
        id: "normal",
        icon: "⚖️",
        title: "Equilibrada / Normal",
        desc: "Sin exceso de sebo ni tirantez, lavado cada 2 o 3 días."
      },
      {
        id: "seca",
        icon: "🍂",
        title: "Seca o sensible",
        desc: "Sensación tirante, hebra opaca o cuero cabelludo delicado."
      }
    ]
  },
  {
    step: 3,
    category: "Paso 3 de 4 • Procesos Químicos",
    title: "¿Tiene tu cabello algún proceso químico o color?",
    subtitle: "Los tratamientos químicos modifican la estructura interna.",
    key: "quimico",
    options: [
      {
        id: "decolorado",
        icon: "⚡",
        title: "Decolorado, Balayage o Mechas",
        desc: "Aclarado químico que requiere rescate intensivo y nutrición."
      },
      {
        id: "tinturado",
        icon: "🎨",
        title: "Tinturado o con Color global",
        desc: "Coloración periódica que necesita protección contra el deslave."
      },
      {
        id: "danado_calor",
        icon: "🔥",
        title: "Cabello Procesado por Calor o Alisado",
        desc: "Uso continuo de plancha/secador o alisados térmicos."
      },
      {
        id: "natural",
        icon: "🌱",
        title: "Cabello Natural (Sin tintura)",
        desc: "Cabello virgen sin decoloraciones ni coloración permanente."
      }
    ]
  },
  {
    step: 4,
    category: "Paso 4 de 4 • Objetivo Principal",
    title: "¿Cuál es tu prioridad capilar hoy?",
    subtitle: "El resultado principal que deseas ver frente al espejo.",
    key: "objetivo",
    options: [
      {
        id: "reparacion",
        icon: "💎",
        title: "Reparación Profunda y Rescate",
        desc: "Sellar puntas partidas, reconstruir fibra muy dañada o castigada."
      },
      {
        id: "color_brillo",
        icon: "🌟",
        title: "Brillo Radiante y Cuidado del Color",
        desc: "Maximizar luminosidad y mantener tintura, rubios o mechas vibrantes."
      },
      {
        id: "hidratacion_solar",
        icon: "☀️",
        title: "Protección Solar y Nutrición de Verano",
        desc: "Proteger del sol, cloro o piscina y nutrir cabello reseco devolviendo suavidad."
      },
      {
        id: "control_frizz_rizos",
        icon: "✨",
        title: "Control de Frizz, Alisado o Rizos",
        desc: "Disciplinar el encrespamiento, suavizar el liso o definir ondas y rizos."
      },
      {
        id: "fuerza_resistencia",
        icon: "🛡️",
        title: "Fuerza, Densidad y Anti-Quiebre",
        desc: "Cabello frágil, afinado o que se rompe fácilmente al cepillarlo."
      }
    ]
  }
];

// -------------------------------------------------------------
// ESTADO GLOBAL DE LA APLICACIÓN
// -------------------------------------------------------------
const state = {
  currentScreen: "screen-intro",
  currentQuestionIndex: 0,
  customerName: "",
  answers: {
    patron: null,
    raiz: null,
    quimico: null,
    objetivo: null
  },
  catalog: [],
  recommendedProducts: [],
  cart: {}, // { [key]: { product, quantity, selected } }
  catalogFilter: "all",
  catalogSearchTerm: ""
};

// -------------------------------------------------------------
// NOTIFICACIONES TOAST LUXURY (FEEDBACK ELEGANTE)
// -------------------------------------------------------------
function showToast(mensaje, tipo = "warning", duration = 3500) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `luxury-toast toast-${tipo}`;

  let icon = "⚠️";
  if (tipo === "success") icon = "✨";
  if (tipo === "info") icon = "ℹ️";

  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${mensaje}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 280);
  }, duration);
}

// -------------------------------------------------------------
// PERSISTENCIA EN LOCALSTORAGE (CARRITO Y PERFIL)
// -------------------------------------------------------------
function saveCartToStorage() {
  try {
    const toSave = {};
    Object.entries(state.cart).forEach(([key, item]) => {
      if (item && item.product) {
        toSave[key] = {
          id: item.product.id,
          formato: item.product.formato,
          quantity: item.quantity,
          selected: item.selected,
          fromRoutine: Boolean(item.fromRoutine)
        };
      }
    });
    localStorage.setItem("loreal_cart_v1", JSON.stringify(toSave));
    if (state.customerName) {
      localStorage.setItem("loreal_customer_name", state.customerName);
    }
    if (state.answers && Object.values(state.answers).some(Boolean)) {
      localStorage.setItem("loreal_quiz_answers", JSON.stringify(state.answers));
    }
  } catch (e) {
    console.warn("No se pudo guardar el carrito en almacenamiento local:", e);
  }
}

function loadCartFromStorage() {
  try {
    const savedName = localStorage.getItem("loreal_customer_name");
    if (savedName) state.customerName = savedName;

    const savedAnswers = localStorage.getItem("loreal_quiz_answers");
    if (savedAnswers) {
      try {
        state.answers = JSON.parse(savedAnswers);
      } catch (err) {}
    }

    const savedCart = localStorage.getItem("loreal_cart_v1");
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      state.cart = {};
      Object.entries(parsed).forEach(([key, item]) => {
        const prod = state.catalog.find(p => p.id === item.id && p.formato === item.formato)
                  || state.catalog.find(p => p.id === item.id);
        if (prod && prod.stock > 0) {
          const qty = Math.min(Math.max(1, item.quantity || 1), prod.stock);
          state.cart[key] = {
            product: prod,
            quantity: qty,
            selected: item.selected !== false,
            fromRoutine: Boolean(item.fromRoutine)
          };
        }
      });
    }
  } catch (e) {
    console.warn("No se pudo restaurar el carrito:", e);
  }
}

// -------------------------------------------------------------
// FORMATEO DE MONEDA CHILENA (CLP)
// -------------------------------------------------------------
function formatCLP(amount) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(amount);
}

// -------------------------------------------------------------
// CATEGORIZACIÓN DE PRODUCTOS POR TIPO COMERCIAL
// -------------------------------------------------------------
function getCategoryInfo(product) {
  const linea = (product.linea || "").toLowerCase().trim();
  const nombre = (product.nombre || "").toLowerCase();

  if (nombre.includes("solar sublime")) {
    return {
      category: "cuidado",
      label: "Protección Solar",
      badge: "☀️ Especial Verano · UV",
      color: "#C2410C",
      tip: "Protege del sol, cloro y piscina"
    };
  }

  if (linea.startsWith("tecni") || linea === "infinium pure") {
    return {
      category: "estilismo",
      label: "Estilismo",
      badge: "✂️ Estilismo Profesional",
      color: "#6D28D9"
    };
  }
  if (linea === "smartbond") {
    return {
      category: "complemento",
      label: "Tratamiento Técnico",
      badge: "🔬 Post-Química",
      color: "#0369A1",
      tip: "Ideal si realizas decoloraciones o tinturas"
    };
  }
  if (linea === "bed head") {
    return {
      category: "complemento",
      label: "Complemento",
      badge: "💧 Leave-in",
      color: "#0369A1"
    };
  }
  if (linea === "american crew") {
    return {
      category: "para-ellos",
      label: "Para Ellos",
      badge: "👔 Para Ellos · Regalo Ideal",
      color: "#92400E"
    };
  }
  return { category: "cuidado", label: "Cuidado Capilar", badge: null, color: null };
}

// -------------------------------------------------------------
// RENDERIZADO DE TARJETAS COMPACTAS (BANNER FLASH & COMPLEMENTOS)
// -------------------------------------------------------------
function renderCompactCards(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";

  products.forEach(prod => {
    const key = prod.id + "_" + prod.formato;
    const catInfo = getCategoryInfo(prod);
    const cartItem = state.cart[key];
    const isSelected = cartItem && cartItem.selected;

    const badgeHTML = catInfo.badge
      ? `<span class="product-category-badge" style="background:${catInfo.color}20; color:${catInfo.color}; border:1px solid ${catInfo.color}40;">${catInfo.badge}</span>`
      : "";
    const tipHTML = catInfo.tip
      ? `<small class="product-category-tip">${catInfo.tip}</small>`
      : "";

    const isAgotado = (prod.stock || 0) <= 0;
    const card = document.createElement("article");
    card.className = `compact-card ${isSelected ? "in-cart" : ""} ${isAgotado ? "is-soldout" : ""}`;
    card.id = `${containerId}-card-${key}`;

    const actionBtnHtml = isAgotado
      ? `<button class="compact-action-btn soldout" type="button" disabled>🚫 Reservado</button>`
      : `<button class="compact-action-btn ${isSelected ? "added" : ""}" type="button" data-action="toggle" data-key="${key}">
          ${isSelected ? "En pedido ✓" : "+ Agregar"}
        </button>`;

    card.innerHTML = `
      <div class="compact-img-wrap" data-action="details" data-key="${key}">
        <img src="${prod.foto}" alt="${prod.nombre}" loading="lazy" onerror="this.style.opacity='0.5'">
      </div>
      <div class="compact-info">
        ${badgeHTML}
        <h4 class="compact-name" data-action="details" data-key="${key}">${prod.titulo_comercial || prod.nombre}</h4>
        <span class="compact-format">${prod.formato}</span>
        ${tipHTML}
        <div class="compact-price-wrap">
          <span class="compact-price">${formatCLP(prod.precio_venta)}</span>
          ${prod.precio_mercado ? `<span class="compact-ref">Ref. ${formatCLP(prod.precio_mercado)}</span>` : ""}
        </div>
        ${actionBtnHtml}
      </div>
    `;

    // Click en imagen o nombre para modal de detalles
    card.querySelectorAll('[data-action="details"]').forEach(el => {
      el.addEventListener("click", () => abrirModal(prod, key));
    });

    // Toggle para agregar/quitar del pedido
    const btnToggle = card.querySelector('[data-action="toggle"]');
    if (btnToggle) {
      btnToggle.addEventListener("click", () => {
      if (!state.cart[key]) {
        state.cart[key] = { product: prod, quantity: 1, selected: true };
      } else {
        state.cart[key].selected = !state.cart[key].selected;
      }
      const nowSelected = state.cart[key].selected;
      card.classList.toggle("in-cart", nowSelected);
      btnToggle.classList.toggle("added", nowSelected);
      btnToggle.textContent = nowSelected ? "En pedido ✓" : "+ Agregar";

      // Sincronizar catálogo si existe
      const catCheck = document.getElementById(`cat-check-${key}`);
      if (catCheck) {
        catCheck.checked = nowSelected;
        const catCard = document.getElementById(`catalog-card-${key}`);
        if (catCard) {
          catCard.classList.toggle("in-cart", nowSelected);
          catCard.querySelector(".toggle-btn span").textContent = nowSelected ? "Agregado al pedido ✓" : "+ Agregar al pedido";
          const st = catCard.querySelector(`#cat-stepper-${key}`);
          if (st) {
            st.style.opacity = nowSelected ? "1" : "0.3";
            st.style.pointerEvents = nowSelected ? "auto" : "none";
          }
        }
      }

      // Sincronizar rutina si existe
      const rutinaCheck = document.getElementById(`check-${key}`);
      if (rutinaCheck) {
        rutinaCheck.checked = nowSelected;
        const rutinaCard = document.getElementById(`card-${key}`);
        if (rutinaCard) {
          rutinaCard.classList.toggle("in-cart", nowSelected);
          rutinaCard.querySelector(".toggle-btn span").textContent = nowSelected ? "Seleccionado ✓" : "+ Agregar a mi pedido";
        }
      }

      // Sincronizar otros compact cards si existen
      document.querySelectorAll(`.compact-card[id$="-card-${key}"]`).forEach(c => {
        c.classList.toggle("in-cart", nowSelected);
        const b = c.querySelector('[data-action="toggle"]');
        if (b) {
          b.classList.toggle("added", nowSelected);
          b.textContent = nowSelected ? "En pedido ✓" : "+ Agregar";
        }
      });

      actualizarBarraCheckout();
      if (nowSelected) {
        showToast(`✓ Agregado al pedido: ${prod.titulo_comercial || prod.nombre}`, "success", 2000);
      }
    });
    }

    container.appendChild(card);
  });
}

// -------------------------------------------------------------
// RENDERIZADO DEL BANNER HERO DE OFERTAS FLASH
// -------------------------------------------------------------
function renderFlashBanner() {
  const solarDestacado = state.catalog.filter(p =>
    (p.nombre || "").toLowerCase().includes("solar sublime") && (p.stock || 0) > 0
  );
  const otrosFlash = state.catalog.filter(p =>
    getCategoryInfo(p).category !== "cuidado" && (p.stock || 0) > 0
  );
  renderCompactCards([...solarDestacado, ...otrosFlash], "flash-offers-grid");
}

// -------------------------------------------------------------
// INICIALIZACIÓN
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  await cargarCatalogo();
  renderPregunta(0);
  bindEvents();
});

// Cargar catálogo (Soporta window.CATALOGO_PRODUCTOS offline y fetch productos.json)
async function cargarCatalogo() {
  if (window.CATALOGO_PRODUCTOS && Array.isArray(window.CATALOGO_PRODUCTOS)) {
    state.catalog = window.CATALOGO_PRODUCTOS;
  } else {
    try {
      const res = await fetch("data/productos.json");
      if (res.ok) {
        state.catalog = await res.json();
      }
    } catch (err) {
      console.warn("Cargando desde fallback offline...", err);
    }
  }

  // Actualizar indicadores del catálogo con el total cargado
  const badge = document.getElementById("nav-catalog-badge");
  if (badge) badge.textContent = state.catalog.length;
  const countEl = document.getElementById("catalog-count-text");
  if (countEl) countEl.textContent = `Mostrando ${state.catalog.length} productos`;
  const allFilterPill = document.querySelector('.filter-pill[data-filter="all"]');
  if (allFilterPill) allFilterPill.textContent = `Todos (${state.catalog.length})`;
  const btnGotoCatalog = document.getElementById("btn-goto-catalog");
  if (btnGotoCatalog) {
    const span = btnGotoCatalog.querySelector("span:first-child");
    if (span) span.textContent = `🔍 Buscar en Catálogo Completo (${state.catalog.length} productos)`;
  }

  // Restaurar carrito y sincronizar barra
  loadCartFromStorage();
  actualizarBarraCheckout();
  renderFlashBanner();
}

// -------------------------------------------------------------
// NAVEGACIÓN ENTRE PANTALLAS
// -------------------------------------------------------------
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
    state.currentScreen = screenId;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Actualizar estado visual de las pestañas superiores (Tabs)
  const tabQuiz = document.getElementById("tab-nav-quiz");
  const tabCatalog = document.getElementById("tab-nav-catalog");
  if (tabQuiz && tabCatalog) {
    if (screenId === "screen-catalog") {
      tabCatalog.classList.add("active");
      tabCatalog.setAttribute("aria-selected", "true");
      tabQuiz.classList.remove("active");
      tabQuiz.setAttribute("aria-selected", "false");
    } else {
      tabQuiz.classList.add("active");
      tabQuiz.setAttribute("aria-selected", "true");
      tabCatalog.classList.remove("active");
      tabCatalog.setAttribute("aria-selected", "false");
    }
  }

  actualizarBarraCheckout();
}

// -------------------------------------------------------------
// EVENTOS Y CONTROLES
// -------------------------------------------------------------
function bindEvents() {
  // Pestañas Principales (Tabs Superiores)
  const tabQuiz = document.getElementById("tab-nav-quiz");
  const tabCatalog = document.getElementById("tab-nav-catalog");

  if (tabQuiz) {
    tabQuiz.addEventListener("click", () => {
      if (state.recommendedProducts.length > 0) {
        showScreen("screen-results");
      } else if (state.currentScreen === "screen-quiz" || (state.answers && Object.values(state.answers).some(Boolean))) {
        renderPregunta(state.currentQuestionIndex || 0);
        showScreen("screen-quiz");
      } else {
        showScreen("screen-intro");
      }
    });
  }

  if (tabCatalog) {
    tabCatalog.addEventListener("click", () => {
      showScreen("screen-catalog");
      renderCatalogo();
    });
  }

  // Acceso directo a Catálogo desde Pantalla Intro
  const btnGotoCatalog = document.getElementById("btn-goto-catalog");
  if (btnGotoCatalog) {
    btnGotoCatalog.addEventListener("click", () => {
      showScreen("screen-catalog");
      renderCatalogo();
    });
  }

  // Banner Flash -> Ver Catálogo Completo
  const btnVerCatalogo = document.getElementById("btn-ver-catalogo-completo");
  if (btnVerCatalogo) {
    btnVerCatalogo.addEventListener("click", () => {
      showScreen("screen-catalog");
      renderCatalogo();
    });
  }

  // Agregar más productos desde Pantalla de Resultados
  const btnResultsAddMore = document.getElementById("btn-results-add-more");
  if (btnResultsAddMore) {
    btnResultsAddMore.addEventListener("click", () => {
      showScreen("screen-catalog");
      renderCatalogo();
    });
  }

  // Buscador en tiempo real
  const searchInput = document.getElementById("catalog-search-input");
  const btnClearSearch = document.getElementById("btn-clear-search");
  const catalogList = document.getElementById("catalog-products-list");

  const dismissSearchKeyboard = () => {
    if (searchInput && document.activeElement === searchInput) {
      searchInput.blur();
    }
  };

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.catalogSearchTerm = e.target.value;
      if (btnClearSearch) {
        btnClearSearch.classList.toggle("hidden", !e.target.value.trim());
      }
      renderCatalogo();
    });

    // Cerrar teclado virtual móvil al presionar "Buscar" o "Enter"
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        searchInput.blur();
      }
    });

    // Evento search nativo del navegador
    searchInput.addEventListener("search", () => {
      searchInput.blur();
    });
  }

  // Cerrar teclado automáticamente al deslizar o interactuar con el catálogo de resultados
  if (catalogList) {
    catalogList.addEventListener("touchstart", dismissSearchKeyboard, { passive: true });
    catalogList.addEventListener("touchmove", dismissSearchKeyboard, { passive: true });
  }

  // Cerrar teclado al hacer scroll vertical en la pantalla del catálogo
  window.addEventListener("scroll", () => {
    if (state.currentScreen === "screen-catalog") {
      dismissSearchKeyboard();
    }
  }, { passive: true });

  if (btnClearSearch) {
    btnClearSearch.addEventListener("click", () => {
      if (searchInput) {
        searchInput.value = "";
        state.catalogSearchTerm = "";
        btnClearSearch.classList.add("hidden");
        searchInput.blur();
        renderCatalogo();
      }
    });
  }

  // Filtros de Categoría (Pills)
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      dismissSearchKeyboard();
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      state.catalogFilter = pill.getAttribute("data-filter") || "all";
      renderCatalogo();
    });
  });

  // Pantalla Intro -> Quiz
  document.getElementById("btn-start-quiz").addEventListener("click", () => {
    state.currentQuestionIndex = 0;
    renderPregunta(0);
    showScreen("screen-quiz");
  });

  // Quiz Anterior
  document.getElementById("btn-quiz-prev").addEventListener("click", () => {
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex--;
      renderPregunta(state.currentQuestionIndex);
    } else {
      showScreen("screen-intro");
    }
  });

  // Quiz Siguiente
  document.getElementById("btn-quiz-next").addEventListener("click", () => {
    if (state.currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      state.currentQuestionIndex++;
      renderPregunta(state.currentQuestionIndex);
    } else {
      iniciarDiagnostico();
    }
  });

  // Reiniciar Diagnóstico
  document.getElementById("btn-restart-quiz").addEventListener("click", () => {
    state.answers = { patron: null, raiz: null, quimico: null, objetivo: null };
    try {
      localStorage.removeItem("loreal_quiz_answers");
    } catch (e) {}
    // Desmarcar productos de la rutina anterior para no duplicar al formular otra
    if (state.recommendedProducts && state.recommendedProducts.length > 0) {
      state.recommendedProducts.forEach(p => {
        const key = p.id + "_" + p.formato;
        if (state.cart[key]) {
          state.cart[key].selected = false;
        }
      });
      state.recommendedProducts = [];
      saveCartToStorage();
      actualizarBarraCheckout();
    }
    showToast("Diagnóstico reiniciado. Puedes volver a formular tu rutina.", "info", 2500);
    showScreen("screen-intro");
  });

  // Modal Cerrar
  document.getElementById("btn-close-modal").addEventListener("click", cerrarModal);
  document.getElementById("product-modal").addEventListener("click", (e) => {
    if (e.target.id === "product-modal") cerrarModal();
  });

  // Modal de Nombre Checkout (WhatsApp)
  const btnCloseNameModal = document.getElementById("btn-close-name-modal");
  if (btnCloseNameModal) btnCloseNameModal.addEventListener("click", cerrarModalNombre);

  const nameModalBackdrop = document.getElementById("checkout-name-modal");
  if (nameModalBackdrop) {
    nameModalBackdrop.addEventListener("click", (e) => {
      if (e.target.id === "checkout-name-modal") cerrarModalNombre();
    });
  }

  const btnConfirmName = document.getElementById("btn-confirm-name-whatsapp");
  const nameInput = document.getElementById("customer-name-input");
  if (btnConfirmName && nameInput) {
    btnConfirmName.addEventListener("click", () => {
      confirmarNombreYPedir(nameInput.value);
    });

    nameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        confirmarNombreYPedir(nameInput.value);
      }
    });
  }

  const btnSkipName = document.getElementById("btn-skip-name");
  if (btnSkipName) {
    btnSkipName.addEventListener("click", () => {
      cerrarModalNombre();
      ejecutarCheckoutWhatsApp("");
    });
  }

  // Botón WhatsApp Checkout
  document.getElementById("btn-whatsapp-checkout").addEventListener("click", enviarPedidoWhatsApp);

  // Botón CTA: Solicitar Instructivo de Uso Personalizado por WhatsApp
  const btnRequestGuide = document.getElementById("btn-request-guide-whatsapp");
  if (btnRequestGuide) {
    btnRequestGuide.addEventListener("click", solicitarInstructivoWhatsApp);
  }

  // Modal de Carrito / Revisión de Pedido
  const btnOpenCart = document.getElementById("btn-open-cart-modal");
  if (btnOpenCart) btnOpenCart.addEventListener("click", abrirModalCarrito);

  const btnCloseCart = document.getElementById("btn-close-cart-modal");
  if (btnCloseCart) btnCloseCart.addEventListener("click", cerrarModalCarrito);

  const btnCartContinue = document.getElementById("btn-cart-modal-continue");
  if (btnCartContinue) btnCartContinue.addEventListener("click", cerrarModalCarrito);

  const cartModalBackdrop = document.getElementById("cart-detail-modal");
  if (cartModalBackdrop) {
    cartModalBackdrop.addEventListener("click", (e) => {
      if (e.target.id === "cart-detail-modal") cerrarModalCarrito();
    });
  }

  const btnClearCart = document.getElementById("btn-cart-modal-clear");
  if (btnClearCart) btnClearCart.addEventListener("click", vaciarPedidoCompleto);

  const btnCartWhatsapp = document.getElementById("btn-cart-modal-whatsapp");
  if (btnCartWhatsapp) {
    btnCartWhatsapp.addEventListener("click", () => {
      cerrarModalCarrito();
      enviarPedidoWhatsApp();
    });
  }

  // Cerrar modales con tecla Escape (comodidad en computador)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const productModal = document.getElementById("product-modal");
      const cartModal = document.getElementById("cart-detail-modal");
      const nameModal = document.getElementById("checkout-name-modal");
      if (nameModal && !nameModal.classList.contains("hidden")) {
        cerrarModalNombre();
      } else if (cartModal && !cartModal.classList.contains("hidden")) {
        cerrarModalCarrito();
      } else if (productModal && !productModal.classList.contains("hidden")) {
        cerrarModal();
      }
    }
  });
}

// -------------------------------------------------------------
// RENDERIZADO DEL CUESTIONARIO
// -------------------------------------------------------------
function renderPregunta(index) {
  const q = QUIZ_QUESTIONS[index];
  const total = QUIZ_QUESTIONS.length;

  // Actualizar indicadores
  document.getElementById("quiz-step-indicator").textContent = `Paso ${index + 1} de ${total}`;
  document.getElementById("quiz-progress-fill").style.width = `${((index + 1) / total) * 100}%`;
  document.getElementById("question-category").textContent = q.category;
  document.getElementById("question-title").textContent = q.title;
  document.getElementById("question-subtitle").textContent = q.subtitle;

  // Renderizar tarjetas de opciones
  const container = document.getElementById("options-container");
  container.innerHTML = "";

  const valorActual = state.answers[q.key];

  q.options.forEach(opt => {
    const isSelected = valorActual === opt.id;
    const card = document.createElement("div");
    card.className = `option-card ${isSelected ? "selected" : ""}`;
    card.innerHTML = `
      <div class="option-icon">${opt.icon}</div>
      <div class="option-text">
        <strong>${opt.title}</strong>
        <p>${opt.desc}</p>
      </div>
    `;

    card.addEventListener("click", () => {
      state.answers[q.key] = opt.id;
      // Actualizar estilo visual
      container.querySelectorAll(".option-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      document.getElementById("btn-quiz-next").removeAttribute("disabled");

      // Auto-avance suave después de 300ms para mayor fluidez
      setTimeout(() => {
        if (state.currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
          state.currentQuestionIndex++;
          renderPregunta(state.currentQuestionIndex);
        } else {
          iniciarDiagnostico();
        }
      }, 350);
    });

    container.appendChild(card);
  });

  // Estado del botón siguiente
  const btnNext = document.getElementById("btn-quiz-next");
  if (valorActual) {
    btnNext.removeAttribute("disabled");
  } else {
    btnNext.setAttribute("disabled", "true");
  }
}

// -------------------------------------------------------------
// MOTOR DE DIAGNÓSTICO Y TRANSICIÓN
// -------------------------------------------------------------
function iniciarDiagnostico() {
  showScreen("screen-loading");

  // Simular análisis visual y secuencial de salón de belleza
  const ch1 = document.getElementById("check-1");
  const ch2 = document.getElementById("check-2");
  const ch3 = document.getElementById("check-3");

  ch1.classList.remove("active");
  ch2.classList.remove("active");
  ch3.classList.remove("active");

  setTimeout(() => ch1.classList.add("active"), 350);
  setTimeout(() => ch2.classList.add("active"), 750);
  setTimeout(() => ch3.classList.add("active"), 1100);

  setTimeout(() => {
    calcularRecomendaciones();
    renderResultados();
    showScreen("screen-results");
  }, 1500);
}

// -------------------------------------------------------------
// DETECCIÓN DE FAMILIA COMERCIAL L'ORÉAL (LÍNEA + NOMBRE + TÍTULO)
// -------------------------------------------------------------
function detectarFamiliaProducto(prod) {
  const txt = normalizarTexto(`${prod.linea || ""} ${prod.nombre || ""} ${prod.titulo_comercial || ""}`);
  if (txt.includes("solar sublime")) return "solar_sublime";
  if (txt.includes("blondifier")) return "blondifier";
  if (txt.includes("lumino contrast")) return "lumino_contrast";
  if (txt.includes("vitamino")) return "vitamino_color";
  if (txt.includes("silver")) return "silver";
  if (txt.includes("sun-kissed") || txt.includes("blonde perfector")) return "blondifier";
  if (txt.includes("liss unlimited") || txt.includes("prokeratin")) return "liss_unlimited";
  if (txt.includes("curl contour")) return "curl_contour";
  if (txt.includes("nutrifier")) return "nutrifier";
  if (txt.includes("mythic oil")) return "mythic_oil";
  if (txt.includes("absolut repair") || txt.includes("gold quinoa") || txt.includes("sealing repair") || txt.includes("10 en 1")) return "absolut_repair";
  if (txt.includes("pro fiber")) return "pro_fiber";
  if (txt.includes("inforcer")) return "inforcer";
  if (txt.includes("serioxyl")) return "serioxyl";
  if (txt.includes("smartbond")) return "smartbond";
  if (txt.includes("tecni") || txt.includes("infinium") || txt.includes("hollywood waves")) return "estilismo";
  if (txt.includes("american crew")) return "american_crew";
  if (txt.includes("bed head")) return "bed_head";
  return "otro";
}

// -------------------------------------------------------------
// CÁLCULO DE RUTINA PERSONALIZADA
// -------------------------------------------------------------
function calcularRecomendaciones() {
  const { patron, raiz, quimico, objetivo } = state.answers;
  const items = [];

  // Puntuación de afinidad según diagnóstico, familia real, tipo de paso y stock
  function puntuarProducto(prod, tipoPaso, familiaPrincipal) {
    if (!prod || (prod.stock !== undefined && prod.stock <= 0)) return -999;

    const paso = prod.paso || "";
    const necesidad = normalizarTexto(prod.necesidad || "");
    const txt = normalizarTexto(`${prod.linea || ""} ${prod.nombre || ""} ${prod.titulo_comercial || ""}`);
    const familia = detectarFamiliaProducto(prod);
    const patrones = Array.isArray(prod.patron) ? prod.patron.map(normalizarTexto) : [];
    const raices = Array.isArray(prod.raiz) ? prod.raiz.map(normalizarTexto) : [];
    const quimicos = Array.isArray(prod.quimico) ? prod.quimico.map(normalizarTexto) : [];

    // 1. Filtro estricto por paso de la rutina
    if (tipoPaso === "shampoo") {
      if (!paso.includes("Shampoo")) return -999;
    } else if (tipoPaso === "acondicionador") {
      if (!paso.includes("Acondicionador")) return -999;
      if (familia === "american_crew") return -999;
    } else if (tipoPaso === "mascara") {
      const esMascara = paso.includes("Máscara") || paso.includes("Mscara") || paso.includes("Tratamiento");
      if (!esMascara) return -999;
    } else if (tipoPaso === "finalizador") {
      const esFinalizador = paso.includes("Leave-in") || paso.includes("Crema") || paso.includes("Acabado") || paso.includes("Sérum") || paso.includes("Srum") || paso.includes("Aceite") || paso.includes("Spray");
      if (!esFinalizador) return -999;
      // Lacas y geles de fijación pertenecen a la sección "Complementa tu Rutina"
      if (txt.includes("infinium") || txt.includes("fix design") || txt.includes("air fix") || txt.includes("anti-frizz") || txt.includes("transformer")) return -999;
    }

    // Reglas técnicas de peluquería para evitar cruces incoherentes
    if ((familia === "silver" || txt.includes("sun-kissed") || txt.includes("blonde perfector")) && quimico !== "decolorado") {
      return -50;
    }
    if (familia === "blondifier" && quimico !== "decolorado") {
      return -50;
    }
    if (familia === "curl_contour" && patron === "liso") {
      return -50;
    }
    if (familia === "liss_unlimited" && patron === "rizado") {
      return -20;
    }

    let score = 0;

    // 2. Objetivo Principal del Cliente (Mayor ponderación)
    if (objetivo === "reparacion") {
      if (necesidad.includes("reparacion") || necesidad.includes("dano") || txt.includes("10 en 1") || txt.includes("sealing repair") || txt.includes("gold quinoa")) score += 11;
      if (familia === "absolut_repair") {
        // Absolut Repair priorizado en daño térmico, tinturado y natural castigado
        score += (quimico === "decolorado") ? 7 : 10;
      } else if (familia === "pro_fiber") {
        // Pro Fiber priorizado en rescate químico profundo (decolorado)
        score += (quimico === "decolorado") ? 11 : 7;
      } else if (familia === "smartbond") {
        score += (quimico === "decolorado") ? 10 : 5;
      }
      if (tipoPaso === "finalizador") {
        if (txt.includes("10 en 1") && quimico === "danado_calor") score += 5;
        if (txt.includes("sealing repair") && raiz === "grasa") score += 6;
        if (txt.includes("crema absolut repair gold quinoa") && raiz === "seca") score += 5;
        if (txt.includes("crema absolut repair gold lipidium") && patron === "rizado") score += 6;
      }
    } else if (objetivo === "color_brillo") {
      if (necesidad.includes("color") || necesidad.includes("rubios") || necesidad.includes("brillo") || necesidad.includes("decolorados") || familia === "lumino_contrast") score += 10;
      if (familia === "blondifier" && quimico === "decolorado") {
        score += (raiz === "grasa") ? 10 : 12;
      }
      if (familia === "lumino_contrast" && (quimico === "decolorado" || quimico === "tinturado")) {
        // Lumino Contrast: línea experta en mechas, reflejos y luminosidad con Vitamina E
        if (quimico === "decolorado" && raiz === "grasa") score += 13;
        else if (quimico === "tinturado" && raiz === "seca") score += 14;
        else score += 9;
      }
      if (familia === "vitamino_color" && quimico === "tinturado") score += 13;
      if (familia === "silver" && quimico === "decolorado") score += 11;
      if (familia === "mythic_oil" && (quimico === "natural" || quimico === "danado_calor")) score += 13;
      if (familia === "nutrifier" && quimico === "natural") score += 8;
      if (txt.includes("10 en 1") && tipoPaso === "finalizador") score += 9;
      if (txt.includes("colour goddess") && quimico === "tinturado") score += 10;
    } else if (objetivo === "fuerza_resistencia") {
      if (necesidad.includes("anti-quiebre") || necesidad.includes("fuerza") || necesidad.includes("densidad") || necesidad.includes("enlaces")) score += 11;
      if (familia === "inforcer") score += 12;
      if (familia === "serioxyl") score += 11;
      if (familia === "smartbond" && quimico === "decolorado") score += 12;
      if (familia === "pro_fiber") {
        score += 9;
        if (txt.includes("re-create") && (patron === "liso" || raiz === "grasa")) score += 5;
        if (txt.includes("restore") && quimico === "tinturado") score += 5;
        if (txt.includes("reconstruct") && (quimico === "decolorado" || quimico === "danado_calor")) score += 4;
      }
    } else if (objetivo === "control_frizz_rizos") {
      if (patron === "rizado") {
        if (familia === "curl_contour") score += 18;
        if (familia === "nutrifier") score += 12;
        if (txt.includes("hollywood waves") && raiz === "grasa") score += 15;
      } else {
        if (familia === "liss_unlimited") score += 16;
        if (txt.includes("prokeratin") && !txt.includes("liss unlimited") && raiz === "grasa") score += 17;
        if (patron === "ondulado" && familia === "curl_contour" && raiz === "seca") score += 15;
        if (patron === "ondulado" && txt.includes("hollywood waves") && quimico === "natural") score += 14;
        if (necesidad.includes("frizz") || necesidad.includes("rizos")) score += 6;
      }
    } else if (objetivo === "hidratacion_solar") {
      if (familia === "solar_sublime") score += 20;
      if (familia === "nutrifier") score += 15;
      if (familia === "mythic_oil") score += 9;
      if (txt.includes("10 en 1") && tipoPaso === "finalizador") score += 14;
      if (familia === "curl_contour" && patron === "rizado" && tipoPaso === "finalizador") score += 15;
      if (familia === "liss_unlimited" && patron === "liso" && tipoPaso === "finalizador") score += 13;
      if (necesidad.includes("nutricion") || necesidad.includes("proteccion solar")) score += 6;
      if (familia === "nutrifier" && tipoPaso === "shampoo" && raiz === "seca" && patron === "rizado") score += 7;
    }

    // 3. Procesos Químicos y Tratamiento de Color
    if (quimico === "decolorado") {
      if (quimicos.includes("decolorado") || quimicos.includes("mechas") || quimicos.includes("canas") || familia === "blondifier" || familia === "lumino_contrast") score += 7;
    } else if (quimico === "tinturado") {
      if (quimicos.includes("tinturado") || familia === "vitamino_color" || familia === "lumino_contrast") score += 7;
    } else if (quimico === "danado_calor") {
      if (quimicos.includes("danado") || quimicos.includes("procesado") || familia === "absolut_repair" || txt.includes("10 en 1")) score += 6;
    } else if (quimico === "natural") {
      if (quimicos.includes("natural") || quimicos.includes("todos") || necesidad.includes("nutricion")) score += 4;
    }

    // 4. Patrón y Textura de la Fibra Capilar
    if (patron === "rizado") {
      if (patrones.includes("rizado") || necesidad.includes("rizos") || familia === "curl_contour") score += 7;
      else if (patrones.includes("todos")) score += 2;
    } else if (patron === "ondulado") {
      if (patrones.includes("ondulado") || necesidad.includes("frizz") || txt.includes("waves")) score += 5;
      else if (patrones.includes("todos")) score += 2;
    } else if (patron === "liso") {
      if (patrones.includes("liso") || familia === "liss_unlimited") score += 5;
      else if (patrones.includes("todos")) score += 2;
    }

    // 5. Estado de la Raíz / Cuero Cabelludo
    if (raiz === "grasa") {
      if (raices.includes("graso") || necesidad.includes("purificante")) score += 6;
      if (txt.includes("300ml") || txt.includes("250ml")) score += 1.2;
    } else if (raiz === "seca") {
      if (necesidad.includes("nutricion") || familia === "nutrifier" || familia === "absolut_repair") score += 4;
      if (txt.includes("500ml") || txt.includes("gold quinoa")) score += 1.5;
      if (txt.includes("750ml")) score += (patron === "rizado") ? 2.5 : 1.2;
    } else if (raiz === "normal") {
      if (raices.includes("normal")) score += 2;
    }

    // 6. Sinergia de Familia (cohesión con el shampoo principal)
    if (familiaPrincipal && familia === familiaPrincipal) {
      score += 4;
    }

    // 7. Factor de rotación de stock (suave para mantener variedad real)
    score += Math.min(prod.stock || 0, 5) * 0.15;

    return score;
  }

  function seleccionarMejorProducto(tipoPaso, familiaPrincipal) {
    const candidatos = state.catalog
      .filter(p => (p.stock || 0) > 0)
      .map(p => ({ prod: p, score: puntuarProducto(p, tipoPaso, familiaPrincipal) }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score);

    return candidatos.length > 0 ? candidatos[0].prod : null;
  }

  // Paso 1: Shampoo ideal
  const shampoo = seleccionarMejorProducto("shampoo", null);
  const familiaPrincipal = shampoo ? detectarFamiliaProducto(shampoo) : null;

  // Paso 2: Acondicionador con sinergia
  const acondicionador = seleccionarMejorProducto("acondicionador", familiaPrincipal);

  // Paso 3: Máscara de Tratamiento Intensivo
  const mascara = seleccionarMejorProducto("mascara", familiaPrincipal);

  // Paso 4: Finalizador / Leave-in / Termoprotector
  const finalizador = seleccionarMejorProducto("finalizador", familiaPrincipal);

  if (shampoo) {
    items.push({
      ...shampoo,
      rutinaStep: "Paso 1 • Limpieza & Preparación",
      prioridad: "esencial",
      prioridadLabel: "★ Esencial · Para empezar",
      motivoRecomendacion: generarMotivoRecomendacion(shampoo, state.answers)
    });
  }
  if (acondicionador) {
    items.push({
      ...acondicionador,
      rutinaStep: "Paso 2 • Sellado Diario & Desenredo",
      prioridad: "esencial",
      prioridadLabel: "★ Esencial · Uso diario",
      motivoRecomendacion: generarMotivoRecomendacion(acondicionador, state.answers)
    });
  }
  if (mascara) {
    items.push({
      ...mascara,
      rutinaStep: "Paso 3 • Reparación Intensiva Semanal",
      prioridad: "opcional",
      prioridadLabel: "✦ Opcional · 1 vez por semana",
      motivoRecomendacion: generarMotivoRecomendacion(mascara, state.answers)
    });
  }
  if (finalizador) {
    items.push({
      ...finalizador,
      rutinaStep: "Paso 4 • Termoprotección & Brillo Final",
      prioridad: "opcional",
      prioridadLabel: "✦ Opcional · Acabado y protección",
      motivoRecomendacion: generarMotivoRecomendacion(finalizador, state.answers)
    });
  }

  state.recommendedProducts = items;

  // Limpiar selecciones automáticas de diagnósticos anteriores para evitar acumulación
  Object.keys(state.cart).forEach(key => {
    if (state.cart[key] && state.cart[key].fromRoutine) {
      delete state.cart[key];
    }
  });

  // Sin pre-selección: el cliente elige libremente solo los productos que desea consultar o reservar
  saveCartToStorage();
}

// -------------------------------------------------------------
// EXPLICACIÓN BREVE Y PERSONALIZADA POR PRODUCTO (POR QUÉ + BENEFICIO)
// -------------------------------------------------------------
function generarMotivoRecomendacion(prod, answers) {
  const familia = detectarFamiliaProducto(prod);
  const txt = normalizarTexto(`${prod.nombre || ""} ${prod.titulo_comercial || ""}`);
  const { patron, raiz, quimico, objetivo } = answers || {};

  if (familia === "solar_sublime") {
    return "Elegido para proteger tu cabello del sol, cloro y piscina: su filtro Mexoryl S.O remueve residuos y evita la resequedad manteniendo el brillo.";
  }
  if (familia === "blondifier") {
    if (txt.includes("sun-kissed") || txt.includes("blonde perfector")) {
      return "Pensado para tu cabello aclarado: neutraliza reflejos cálidos o anaranjados indeseados y prolonga un rubio luminoso de salón.";
    }
    return "Recomendado para tu perfil decolorado o con mechas: los polifenoles de açaí iluminan el tono rubio y suavizan la fibra aclarada.";
  }
  if (familia === "lumino_contrast") {
    return "Ideal para realzar mechas y color: su fórmula con vitamina E nutre las zonas sensibilizadas y potencia el contraste y brillo sin apelmazar.";
  }
  if (familia === "vitamino_color") {
    return "Seleccionado para proteger tu tintura: ayuda a fijar el pigmento por más lavados, evita el deslave prematuro y deja brillo espejo.";
  }
  if (familia === "silver") {
    return "Clave para cabellos rubios, con mechas o canas: neutraliza los tonos amarillos indeseados devolviendo luminosidad y suavidad.";
  }
  if (familia === "liss_unlimited") {
    return "Perfecto para controlar el frizz y la humedad: la pro-keratina alisa la cutícula dejando el cabello más dócil, suave y fácil de peinar.";
  }
  if (familia === "curl_contour") {
    return "Especial para definir tu textura rizada u ondulada: la glicerina hidrata la fibra, controla el frizz y mantiene rizos elásticos sin rigidez.";
  }
  if (familia === "nutrifier") {
    if (objetivo === "hidratacion_solar") {
      return "Complemento nutritivo ideal para el verano: con glicerol y aceite de coco (sin siliconas) devuelve suavidad y ligereza sin pesar.";
    }
    return "Recomendado para devolver hidratación sin apelmazar: su fórmula con glicerol y aceite de coco nutre la hebra dejándola suelta y brillante.";
  }
  if (familia === "mythic_oil") {
    return "Aporta luminosidad de salón a tu cabello: sus aceites nutritivos ligeros limpian suavemente dejando brillo radiante y movimiento natural.";
  }
  if (txt.includes("10 en 1")) {
    return "Multiuso estrella para tu rutina: ofrece 10 beneficios en un paso — desenreda, protege del calor, controla el frizz y da brillo instantáneo.";
  }
  if (txt.includes("sealing repair")) {
    return "Rescate concentrado para puntas abiertas: sella la cutícula al instante y evita que la fibra se siga partiendo sin dejar sensación grasa.";
  }
  if (familia === "absolut_repair") {
    if (quimico === "danado_calor") {
      return "Ideal para cabello expuesto a plancha o secador: repara la fibra castigada por calor, devuelve elasticidad y protege contra el quiebre.";
    }
    return "Tratamiento reconstructor de salón: restaura zonas debilitadas, suaviza la fibra áspera y devuelve fuerza y brillo desde el primer uso.";
  }
  if (familia === "pro_fiber") {
    if (txt.includes("re-create")) {
      return "Pensado para cabello fino o afinado: repara y aporta cuerpo sin quitar volumen ni dejar pesadez en la raíz.";
    }
    if (txt.includes("restore")) {
      return "Ideal para daño medio o cabello tinturado: suaviza la fibra sensibilizada y prolonga la sensación de cabello recién salido de salón.";
    }
    return "Rescate intensivo para fibra muy sensibilizada: reconstruye profundamente la estructura capilar devolviendo resistencia y suavidad duradera.";
  }
  if (familia === "inforcer") {
    return "Enriquecido con Vitamina B6 y Biotina: fortalece la fibra frágil desde adentro para reducir notablemente el quiebre al cepillar.";
  }
  if (familia === "serioxyl") {
    return "Formulado para cabello afinado o con falta de densidad: aporta sensación de mayor grosor, cuerpo y resistencia en cada aplicación.";
  }
  if (familia === "smartbond") {
    return "Tratamiento técnico post-química: refuerza los enlaces internos del cabello decolorado para mantenerlo fuerte, elástico y saludable.";
  }
  if (txt.includes("colour goddess")) {
    return "Acondicionador nutritivo con aceites para cabello tinturado: desenreda con suavidad, intensifica el brillo y cuida la vitalidad del color.";
  }
  if (raiz === "seca" || patron === "rizado") {
    return "Seleccionado para aportar nutrición, suavidad y mejor manejo diario acorde a la textura y necesidad de tu cabello.";
  }
  return "Seleccionado por su afinidad con tu diagnóstico para mejorar suavidad, brillo y protección en tu rutina diaria.";
}

// -------------------------------------------------------------
// RENDERIZADO DE RESULTADOS & PRODUCTOS
// -------------------------------------------------------------
function renderResultados() {
  const container = document.getElementById("products-list");
  container.innerHTML = "";

  // Resumen del perfil capilar detectado
  const profileSummary = document.getElementById("profile-summary-text");
  const perfilDesc = [];
  if (state.answers.quimico === "decolorado") perfilDesc.push("Decolorado / Mechas");
  else if (state.answers.quimico === "tinturado") perfilDesc.push("Color Protegido");
  else if (state.answers.quimico === "danado_calor") perfilDesc.push("Procesado por Calor");
  else perfilDesc.push("Fibra Natural");

  if (state.answers.objetivo === "reparacion") perfilDesc.push("Reparación Profunda");
  else if (state.answers.objetivo === "color_brillo") perfilDesc.push("Brillo & Resplandor");
  else if (state.answers.objetivo === "control_frizz_rizos") perfilDesc.push("Control Frizz & Rizos");
  else if (state.answers.objetivo === "hidratacion_solar") perfilDesc.push("Protección Solar & Nutrición");
  else perfilDesc.push("Fuerza & Densidad");

  profileSummary.textContent = `Perfil detectado: ${perfilDesc.join(" • ")}`;

  // Renderizar tarjetas de la rutina
  state.recommendedProducts.forEach(prod => {
    const key = prod.id + "_" + prod.formato;
    const existingCartItem = state.cart[key];
    const cartItem = existingCartItem || { quantity: 1, selected: false };

    const card = document.createElement("article");
    card.className = `product-card ${cartItem.selected ? "in-cart" : ""}`;
    card.id = `card-${key}`;

    // Badge de Escasez / Stock
    let stockBadgeHtml = "";
    if (prod.stock === 1) {
      stockBadgeHtml = `<span class="badge-scarcity urgent">🔥 ¡Última unidad en bodega!</span>`;
    } else if (prod.stock <= 3) {
      stockBadgeHtml = `<span class="badge-scarcity limited">⚡ Solo ${prod.stock} disponibles</span>`;
    } else {
      stockBadgeHtml = `<span class="badge-scarcity limited">✓ Stock: ${prod.stock} unidades</span>`;
    }

    const priorityClass = prod.prioridad === "esencial" ? "esencial" : "opcional";
    const priorityHtml = prod.prioridadLabel
      ? `<span class="priority-badge ${priorityClass}">${prod.prioridadLabel}</span>`
      : "";
    const motivoHtml = prod.motivoRecomendacion
      ? `<div class="recommendation-why"><strong>Por qué para ti:</strong> ${prod.motivoRecomendacion}</div>`
      : "";

    card.innerHTML = `
      <div class="routine-step-tag">
        <span class="step-label">${prod.rutinaStep}</span>
        <span class="step-line-name">${prod.linea}</span>
      </div>
      
      <div class="card-content">
        <div class="img-container" data-action="details" data-key="${key}">
          <img src="${prod.foto}" alt="${prod.nombre}" loading="lazy">
        </div>
        <div class="product-info">
          <div class="title-wrap" data-action="details" data-key="${key}">
            ${priorityHtml}
            <h4 class="product-name">${prod.titulo_comercial || prod.nombre}</h4>
            <span class="product-format">Formato: ${prod.formato}</span>
          </div>

          <div class="badges-wrap">
            ${stockBadgeHtml}
          </div>

          <div class="price-container">
            <span class="price-main">${formatCLP(prod.precio_venta)}</span>
            ${prod.precio_mercado ? `<span class="price-ref">Ref. ${formatCLP(prod.precio_mercado)}</span>` : ""}
          </div>
        </div>
      </div>

      ${motivoHtml}

      <div class="card-actions">
        <label class="toggle-btn">
          <input type="checkbox" id="check-${key}" ${cartItem.selected ? "checked" : ""}>
          <span>${cartItem.selected ? "Seleccionado ✓" : "+ Agregar a mi pedido"}</span>
        </label>

        <div class="qty-stepper" id="stepper-${key}" style="${cartItem.selected ? "" : "opacity: 0.3; pointer-events: none;"}">
          <button class="btn-qty" type="button" data-action="dec" data-key="${key}" ${cartItem.quantity <= 1 ? "disabled" : ""}>−</button>
          <span class="qty-val" id="qty-val-${key}">${cartItem.quantity}</span>
          <button class="btn-qty" type="button" data-action="inc" data-key="${key}" ${cartItem.quantity >= prod.stock ? "disabled" : ""}>+</button>
        </div>

        <button class="btn-details" type="button" data-action="details" data-key="${key}">Ver detalles</button>
      </div>
    `;

    // Eventos de la tarjeta
    card.querySelectorAll('[data-action="details"]').forEach(el => {
      el.addEventListener("click", () => abrirModal(prod, key));
    });

    const checkbox = card.querySelector(`#check-${key}`);
    checkbox.addEventListener("change", (e) => {
      const isChecked = e.target.checked;
      if (!state.cart[key]) {
        state.cart[key] = { product: prod, quantity: 1, selected: isChecked, fromRoutine: true };
      } else {
        state.cart[key].selected = isChecked;
        state.cart[key].fromRoutine = true;
      }
      card.classList.toggle("in-cart", isChecked);
      card.querySelector(".toggle-btn span").textContent = isChecked ? "Seleccionado ✓" : "+ Agregar a mi pedido";
      card.querySelector(`#stepper-${key}`).style.opacity = isChecked ? "1" : "0.3";
      card.querySelector(`#stepper-${key}`).style.pointerEvents = isChecked ? "auto" : "none";
      actualizarBarraCheckout();
    });

    // Control de Cantidades [+] y [-]
    const btnDec = card.querySelector('[data-action="dec"]');
    const btnInc = card.querySelector('[data-action="inc"]');

    btnDec.addEventListener("click", () => {
      if (state.cart[key] && state.cart[key].quantity > 1) {
        state.cart[key].quantity--;
        actualizarStepper(key, prod);
        actualizarBarraCheckout();
      }
    });

    btnInc.addEventListener("click", () => {
      if (!state.cart[key]) {
        state.cart[key] = { product: prod, quantity: 1, selected: true, fromRoutine: true };
      }
      if (state.cart[key].quantity < prod.stock) {
        state.cart[key].quantity++;
        actualizarStepper(key, prod);
        actualizarBarraCheckout();
      }
    });

    container.appendChild(card);
  });

  // Eliminar sección complementaria previa si ya existía
  const prevComp = document.getElementById("complementary-offers");
  if (prevComp) prevComp.remove();

  // Productos complementarios (estilismo + complemento + para-ellos) con stock disponible
  const productosComplementarios = state.catalog.filter(p => {
    const cat = getCategoryInfo(p).category;
    return (cat === "estilismo" || cat === "complemento" || cat === "para-ellos") && (p.stock || 0) > 0;
  });

  if (productosComplementarios.length > 0) {
    const compSection = document.createElement("section");
    compSection.id = "complementary-offers";
    compSection.className = "complementary-section";
    compSection.innerHTML = `
      <div class="comp-header">
        <span class="comp-badge">🌟 TAMBIÉN DISPONIBLE</span>
        <h3 class="comp-title">Complementa tu Rutina</h3>
        <p class="comp-sub">Estilismo profesional y tratamientos técnicos en liquidación</p>
      </div>
      <div class="comp-grid" id="complementary-grid"></div>
    `;
    const anchor = document.getElementById("guide-cta-box") || container;
    anchor.after(compSection);
    renderCompactCards(productosComplementarios, "complementary-grid");
  }

  actualizarBarraCheckout();
}

// -------------------------------------------------------------
// ACTUALIZACIÓN DE CONTROLES DE CANTIDAD
// -------------------------------------------------------------
function actualizarStepper(key, prod) {
  const item = state.cart[key];
  if (!item) return;
  const qtyLabel = document.getElementById(`qty-val-${key}`);
  const card = document.getElementById(`card-${key}`);
  if (qtyLabel) qtyLabel.textContent = item.quantity;

  if (card) {
    const btnDec = card.querySelector('[data-action="dec"]');
    const btnInc = card.querySelector('[data-action="inc"]');
    if (btnDec) btnDec.disabled = item.quantity <= 1;
    if (btnInc) btnInc.disabled = item.quantity >= prod.stock;
  }
}

// -------------------------------------------------------------
// RENDERIZADO DEL CATÁLOGO COMPLETO Y BÚSQUEDA EN TIEMPO REAL
// -------------------------------------------------------------
function normalizarTexto(txt) {
  return (txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function renderCatalogo() {
  const container = document.getElementById("catalog-products-list");
  if (!container) return;

  const searchRaw = state.catalogSearchTerm || "";
  const search = normalizarTexto(searchRaw);
  const filter = state.catalogFilter || "all";

  // Filtrado
  const filtrados = state.catalog.filter(prod => {
    // 1. Filtro por Categoría
    if (filter !== "all") {
      const cat = getCategoryInfo(prod).category;
      if (["estilismo", "complemento", "para-ellos"].includes(filter)) {
        if (cat !== filter) return false;
      } else {
        const nombreNorm = normalizarTexto(prod.nombre + " " + (prod.titulo_comercial || ""));
        const pasoNorm = normalizarTexto(prod.paso || "");
        if (filter === "shampoo") {
          if (!nombreNorm.includes("shampoo") && !pasoNorm.includes("shampoo")) return false;
        } else if (filter === "acondicionador") {
          if (!nombreNorm.includes("acondicionador") && !pasoNorm.includes("acondicionador") && !nombreNorm.includes("aco_")) return false;
        } else if (filter === "mascara") {
          if (!nombreNorm.includes("mascara") && !pasoNorm.includes("mascara")) return false;
        } else if (filter === "tratamiento") {
          const esTratamiento = nombreNorm.includes("aceite") || nombreNorm.includes("serum") || nombreNorm.includes("crema") || nombreNorm.includes("ampolla") || nombreNorm.includes("pro-fiber") || nombreNorm.includes("re-create") || nombreNorm.includes("reconstruct") || nombreNorm.includes("step-3");
          if (!esTratamiento) return false;
        } else if (filter === "peinado") {
          const esPeinado = nombreNorm.includes("spray") || nombreNorm.includes("gel") || nombreNorm.includes("laca") || nombreNorm.includes("fijacion") || nombreNorm.includes("infinium") || nombreNorm.includes("tecni");
          if (!esPeinado) return false;
        }
      }
    }

    // 2. Filtro por Término de Búsqueda
    if (search) {
      const haystack = normalizarTexto(
        `${prod.nombre} ${prod.titulo_comercial || ""} ${prod.linea} ${prod.formato} ${prod.resena || ""} ${prod.necesidad || ""}`
      );
      const palabras = search.split(/\s+/).filter(Boolean);
      const coincide = palabras.every(p => haystack.includes(p));
      if (!coincide) return false;
    }

    return true;
  });

  // Actualizar meta info
  const countEl = document.getElementById("catalog-count-text");
  if (countEl) {
    if (search || filter !== "all") {
      countEl.textContent = `Encontrados ${filtrados.length} de ${state.catalog.length} productos`;
    } else {
      countEl.textContent = `Mostrando ${filtrados.length} productos en stock`;
    }
  }

  container.innerHTML = "";

  if (filtrados.length === 0) {
    container.innerHTML = `
      <div class="no-results-box">
        <div class="no-results-icon">🔍</div>
        <h4>No encontramos productos para "${searchRaw}"</h4>
        <p>Prueba buscando por línea (ej: <strong>Inforcer, Absolut, Vitamino</strong>) o limpia el filtro para ver todo el stock.</p>
      </div>
    `;
    return;
  }

  filtrados.forEach(prod => {
    const key = prod.id + "_" + prod.formato;
    const cartItem = state.cart[key] || { product: prod, quantity: 1, selected: false };

    const isAgotado = (prod.stock || 0) <= 0;
    const card = document.createElement("article");
    card.className = `product-card ${cartItem.selected ? "in-cart" : ""} ${isAgotado ? "is-soldout" : ""}`;
    card.id = `catalog-card-${key}`;

    let stockBadgeHtml = "";
    if (isAgotado) {
      stockBadgeHtml = `<span class="badge-scarcity soldout">🚫 Reservado</span>`;
    } else if (prod.stock === 1) {
      stockBadgeHtml = `<span class="badge-scarcity urgent">🔥 ¡Última unidad en bodega!</span>`;
    } else if (prod.stock <= 3) {
      stockBadgeHtml = `<span class="badge-scarcity limited">⚡ Solo ${prod.stock} disponibles</span>`;
    } else {
      stockBadgeHtml = `<span class="badge-scarcity limited">✓ Stock: ${prod.stock} un.</span>`;
    }

    const catInfo = getCategoryInfo(prod);
    const badgeHTML = catInfo.badge
      ? `<span class="product-category-badge" style="background:${catInfo.color}20; color:${catInfo.color}; border:1px solid ${catInfo.color}40;">${catInfo.badge}</span>`
      : "";
    const tipHTML = catInfo.tip
      ? `<small class="product-category-tip">${catInfo.tip}</small>`
      : "";

    const actionControlsHtml = isAgotado
      ? `<button class="btn-soldout-disabled" type="button" disabled>🚫 Reservado</button>`
      : `
        <label class="toggle-btn">
          <input type="checkbox" id="cat-check-${key}" ${cartItem.selected ? "checked" : ""}>
          <span>${cartItem.selected ? "Agregado al pedido ✓" : "+ Agregar al pedido"}</span>
        </label>

        <div class="qty-stepper" id="cat-stepper-${key}" style="${cartItem.selected ? "" : "opacity: 0.3; pointer-events: none;"}">
          <button class="btn-qty" type="button" data-action="cat-dec" data-key="${key}" ${cartItem.quantity <= 1 ? "disabled" : ""}>−</button>
          <span class="qty-val" id="cat-qty-val-${key}">${cartItem.quantity}</span>
          <button class="btn-qty" type="button" data-action="cat-inc" data-key="${key}" ${cartItem.quantity >= prod.stock ? "disabled" : ""}>+</button>
        </div>
      `;

    card.innerHTML = `
      <div class="routine-step-tag">
        <span class="step-label">${prod.linea.toUpperCase()}</span>
        <span class="step-line-name">${prod.formato}</span>
      </div>
      
      <div class="card-content">
        <div class="img-container" data-action="details" data-key="${key}">
          <img src="${prod.foto}" alt="${prod.nombre}" loading="lazy" onerror="this.style.opacity='0.5'">
        </div>
        <div class="product-info">
          <div class="title-wrap" data-action="details" data-key="${key}">
            ${badgeHTML}
            <h4 class="product-name">${prod.titulo_comercial || prod.nombre}</h4>
            <span class="product-format">Línea: ${prod.linea} • Formato: ${prod.formato}</span>
            ${tipHTML}
          </div>

          <div class="badges-wrap">
            ${stockBadgeHtml}
          </div>

          <div class="price-container">
            <span class="price-main">${formatCLP(prod.precio_venta)}</span>
            ${prod.precio_mercado ? `<span class="price-ref">Ref. ${formatCLP(prod.precio_mercado)}</span>` : ""}
          </div>
        </div>
      </div>

      <div class="card-actions">
        ${actionControlsHtml}
        <button class="btn-details" type="button" data-action="details" data-key="${key}">Ver detalles</button>
      </div>
    `;

    // Modal de detalles
    card.querySelectorAll('[data-action="details"]').forEach(el => {
      el.addEventListener("click", () => abrirModal(prod, key));
    });

    // Toggle Checkbox (solo productos con stock disponible)
    const checkbox = card.querySelector(`#cat-check-${key}`);
    if (checkbox) {
      checkbox.addEventListener("change", (e) => {
        const isChecked = e.target.checked;
        if (!state.cart[key]) {
          state.cart[key] = { product: prod, quantity: 1, selected: isChecked };
        } else {
          state.cart[key].selected = isChecked;
        }
        card.classList.toggle("in-cart", isChecked);
        card.querySelector(".toggle-btn span").textContent = isChecked ? "Agregado al pedido ✓" : "+ Agregar al pedido";
        const stepper = card.querySelector(`#cat-stepper-${key}`);
        if (stepper) {
          stepper.style.opacity = isChecked ? "1" : "0.3";
          stepper.style.pointerEvents = isChecked ? "auto" : "none";
        }

        // Sincronizar si también existe en la pantalla de rutina
        const rutinaCheck = document.getElementById(`check-${key}`);
        if (rutinaCheck) {
          rutinaCheck.checked = isChecked;
          const rutinaCard = document.getElementById(`card-${key}`);
          if (rutinaCard) {
            rutinaCard.classList.toggle("in-cart", isChecked);
            rutinaCard.querySelector(".toggle-btn span").textContent = isChecked ? "Seleccionado ✓" : "+ Agregar a mi pedido";
          }
        }

        actualizarBarraCheckout();
      });
    }

    // Stepper decrementar
    const btnDec = card.querySelector('[data-action="cat-dec"]');
    if (btnDec) {
      btnDec.addEventListener("click", () => {
        if (state.cart[key] && state.cart[key].quantity > 1) {
          state.cart[key].quantity--;
          actualizarStepperCatalogo(key, prod);
          actualizarBarraCheckout();
        }
      });
    }

    // Stepper incrementar
    const btnInc = card.querySelector('[data-action="cat-inc"]');
    if (btnInc) {
      btnInc.addEventListener("click", () => {
        if (!state.cart[key]) {
          state.cart[key] = { product: prod, quantity: 1, selected: true };
        }
        if (state.cart[key].quantity < prod.stock) {
          state.cart[key].quantity++;
          actualizarStepperCatalogo(key, prod);
          actualizarBarraCheckout();
        }
      });
    }

    container.appendChild(card);
  });
}

function actualizarStepperCatalogo(key, prod) {
  const item = state.cart[key];
  if (!item) return;

  const qtyLabel = document.getElementById(`cat-qty-val-${key}`);
  const card = document.getElementById(`catalog-card-${key}`);
  if (qtyLabel) qtyLabel.textContent = item.quantity;

  if (card) {
    const btnDec = card.querySelector('[data-action="cat-dec"]');
    const btnInc = card.querySelector('[data-action="cat-inc"]');
    if (btnDec) btnDec.disabled = item.quantity <= 1;
    if (btnInc) btnInc.disabled = item.quantity >= prod.stock;
  }

  // Sincronizar stepper de rutina si existe
  actualizarStepper(key, prod);
}

// -------------------------------------------------------------
// BARRA DE CHECKOUT FLOTANTE
// -------------------------------------------------------------
function actualizarBarraCheckout() {
  let totalProductos = 0;
  let totalCLP = 0;

  Object.values(state.cart).forEach(item => {
    if (item.selected) {
      totalProductos += item.quantity;
      totalCLP += item.quantity * item.product.precio_venta;
    }
  });

  const cartCountEl = document.getElementById("cart-items-count");
  if (cartCountEl) {
    cartCountEl.textContent = `${totalProductos} ${totalProductos === 1 ? "producto" : "productos"}`;
  }
  const cartPriceEl = document.getElementById("cart-total-price");
  if (cartPriceEl) {
    cartPriceEl.textContent = formatCLP(totalCLP);
  }

  const btnCheckout = document.getElementById("btn-whatsapp-checkout");
  if (btnCheckout) {
    if (totalProductos === 0) {
      btnCheckout.setAttribute("disabled", "true");
      btnCheckout.style.opacity = "0.5";
    } else {
      btnCheckout.removeAttribute("disabled");
      btnCheckout.style.opacity = "1";
    }
  }

  const stickyCart = document.getElementById("sticky-cart-bar");
  if (stickyCart) {
    const isDoingQuiz = state.currentScreen === "screen-quiz" || state.currentScreen === "screen-loading";
    if (totalProductos > 0 && !isDoingQuiz) {
      stickyCart.classList.remove("hidden");
    } else {
      stickyCart.classList.add("hidden");
    }
  }

  // Si el modal de carrito está abierto, sincronizar su contenido
  const cartModal = document.getElementById("cart-detail-modal");
  if (cartModal && !cartModal.classList.contains("hidden")) {
    renderCartModal();
  }

  // Guardar estado persistente automáticamente
  saveCartToStorage();
}

// -------------------------------------------------------------
// MODAL DE DETALLES
// -------------------------------------------------------------
function abrirModal(prod, key) {
  const modal = document.getElementById("product-modal");
  const isAgotado = (prod.stock || 0) <= 0;

  document.getElementById("modal-img").src = prod.foto;
  document.getElementById("modal-img").alt = prod.nombre;
  document.getElementById("modal-line").textContent = prod.linea;
  document.getElementById("modal-title").textContent = prod.titulo_comercial || prod.nombre;
  document.getElementById("modal-format").textContent = isAgotado
    ? `Formato profesional: ${prod.formato} • Estado: 🚫 Reservado`
    : `Formato profesional: ${prod.formato} • Stock: ${prod.stock} un.`;
  document.getElementById("modal-price").textContent = formatCLP(prod.precio_venta);
  document.getElementById("modal-market-range").textContent = prod.rango_mercado ? `Precio mercado: ${prod.rango_mercado}` : "";

  // Limpiar posibles asteriscos Markdown literales del Excel
  const resena = (prod.resena || "").replace(/\*\*/g, "");
  let descText = resena;
  let usageText = "";

  if (resena.includes("MODO DE USO:")) {
    const parts = resena.split("MODO DE USO:");
    descText = parts[0].trim();
    usageText = parts[1].trim();
  }

  document.getElementById("modal-description").textContent = descText;
  const usageSection = document.getElementById("modal-usage-section");
  if (usageText) {
    document.getElementById("modal-usage").textContent = usageText;
    usageSection.style.display = "block";
  } else {
    usageSection.style.display = "none";
  }

  // Botón de incluir en pedido
  const btnModalAdd = document.getElementById("btn-modal-add");
  if (isAgotado) {
    btnModalAdd.textContent = "🚫 Producto Reservado";
    btnModalAdd.disabled = true;
    btnModalAdd.style.opacity = "0.5";
    btnModalAdd.style.cursor = "not-allowed";
    btnModalAdd.onclick = null;
  } else {
    btnModalAdd.disabled = false;
    btnModalAdd.style.opacity = "";
    btnModalAdd.style.cursor = "";
    const isSelected = state.cart[key] && state.cart[key].selected;
    btnModalAdd.textContent = isSelected ? "Ya está en tu pedido ✓" : "Incluir en mi Pedido";

  btnModalAdd.onclick = () => {
    if (!state.cart[key]) {
      state.cart[key] = { product: prod, quantity: 1, selected: true };
    } else {
      state.cart[key].selected = true;
    }

    // Sincronizar tarjeta en rutina si existe
    const checkbox = document.getElementById(`check-${key}`);
    if (checkbox) checkbox.checked = true;
    const card = document.getElementById(`card-${key}`);
    if (card) {
      card.classList.add("in-cart");
      card.querySelector(".toggle-btn span").textContent = "Seleccionado ✓";
      const st = card.querySelector(`#stepper-${key}`);
      if (st) {
        st.style.opacity = "1";
        st.style.pointerEvents = "auto";
      }
    }

    // Sincronizar tarjeta en catálogo si existe
    const catCheck = document.getElementById(`cat-check-${key}`);
    if (catCheck) catCheck.checked = true;
    const catCard = document.getElementById(`catalog-card-${key}`);
    if (catCard) {
      catCard.classList.add("in-cart");
      catCard.querySelector(".toggle-btn span").textContent = "Agregado al pedido ✓";
      const stCat = catCard.querySelector(`#cat-stepper-${key}`);
      if (stCat) {
        stCat.style.opacity = "1";
        stCat.style.pointerEvents = "auto";
      }
    }

    // Sincronizar compact cards si existen
    document.querySelectorAll(`.compact-action-btn[data-key="${key}"]`).forEach(btn => {
      btn.textContent = "En pedido ✓";
      btn.classList.add("added");
    });
    document.querySelectorAll(`.compact-card[id$="-card-${key}"]`).forEach(c => {
      c.classList.add("in-cart");
    });

    actualizarBarraCheckout();
    showToast(`✓ Agregado al pedido: ${prod.titulo_comercial || prod.nombre}`, "success", 2500);
    cerrarModal();
  };
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function cerrarModal() {
  const modal = document.getElementById("product-modal");
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// -------------------------------------------------------------
// MODAL DE REVISIÓN DE CARRITO / PEDIDO ACTUAL
// -------------------------------------------------------------
function abrirModalCarrito() {
  const modal = document.getElementById("cart-detail-modal");
  if (!modal) return;
  renderCartModal();
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function cerrarModalCarrito() {
  const modal = document.getElementById("cart-detail-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function renderCartModal() {
  const container = document.getElementById("cart-modal-items");
  if (!container) return;

  const itemsSeleccionados = Object.entries(state.cart).filter(([_, item]) => item && item.selected);

  let totalProductos = 0;
  let totalCLP = 0;

  itemsSeleccionados.forEach(([_, item]) => {
    totalProductos += item.quantity;
    totalCLP += item.quantity * item.product.precio_venta;
  });

  const countLabel = document.getElementById("cart-modal-count-label");
  if (countLabel) {
    countLabel.textContent = `${totalProductos} ${totalProductos === 1 ? "producto seleccionado" : "productos seleccionados"}`;
  }

  const totalAmount = document.getElementById("cart-modal-total-amount");
  if (totalAmount) {
    totalAmount.textContent = formatCLP(totalCLP);
  }

  const btnCartWhatsapp = document.getElementById("btn-cart-modal-whatsapp");
  if (btnCartWhatsapp) {
    if (totalProductos === 0) {
      btnCartWhatsapp.setAttribute("disabled", "true");
      btnCartWhatsapp.style.opacity = "0.5";
    } else {
      btnCartWhatsapp.removeAttribute("disabled");
      btnCartWhatsapp.style.opacity = "1";
    }
  }

  const btnClear = document.getElementById("btn-cart-modal-clear");
  if (btnClear) {
    btnClear.style.display = itemsSeleccionados.length === 0 ? "none" : "inline-flex";
  }

  if (itemsSeleccionados.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <div class="cart-empty-icon">🛍️</div>
        <h4>Tu pedido está vacío</h4>
        <p>Selecciona productos desde tu recomendación capilar o en el catálogo para sumarlos aquí.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = "";

  itemsSeleccionados.forEach(([key, item]) => {
    const prod = item.product;
    const subtotal = item.quantity * prod.precio_venta;

    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.id = `cart-modal-row-${key}`;

    row.innerHTML = `
      <div class="cart-item-img-wrap">
        <img src="${prod.foto}" alt="${prod.nombre}" loading="lazy" onerror="this.style.opacity='0.5'">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-top">
          <span class="cart-item-line">${prod.linea}</span>
          <button class="btn-cart-remove" type="button" data-action="cart-remove" data-key="${key}" title="Eliminar producto">✕ Eliminar</button>
        </div>
        <h4 class="cart-item-title">${prod.titulo_comercial || prod.nombre}</h4>
        <div class="cart-item-format">Formato: ${prod.formato}</div>
        <div class="cart-item-bottom">
          <div class="cart-item-prices">
            <span class="cart-item-unit">${formatCLP(prod.precio_venta)} c/u</span>
            <span class="cart-item-subtotal">${formatCLP(subtotal)}</span>
          </div>
          <div class="qty-stepper cart-item-stepper">
            <button class="btn-qty" type="button" data-action="cart-dec" data-key="${key}" ${item.quantity <= 1 ? "disabled" : ""}>−</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="btn-qty" type="button" data-action="cart-inc" data-key="${key}" ${item.quantity >= prod.stock ? "disabled" : ""}>+</button>
          </div>
        </div>
      </div>
    `;

    // Quitar producto
    const btnRemove = row.querySelector('[data-action="cart-remove"]');
    btnRemove.addEventListener("click", () => {
      state.cart[key].selected = false;
      sincronizarDesmarcarProducto(key);
      actualizarBarraCheckout();
      renderCartModal();
      showToast(`Producto quitado del pedido: ${prod.titulo_comercial || prod.nombre}`, "info", 2000);
    });

    // Disminuir cantidad
    const btnDec = row.querySelector('[data-action="cart-dec"]');
    btnDec.addEventListener("click", () => {
      if (state.cart[key] && state.cart[key].quantity > 1) {
        state.cart[key].quantity--;
        actualizarStepper(key, prod);
        actualizarStepperCatalogo(key, prod);
        actualizarBarraCheckout();
        renderCartModal();
      }
    });

    // Aumentar cantidad
    const btnInc = row.querySelector('[data-action="cart-inc"]');
    btnInc.addEventListener("click", () => {
      if (state.cart[key] && state.cart[key].quantity < prod.stock) {
        state.cart[key].quantity++;
        actualizarStepper(key, prod);
        actualizarStepperCatalogo(key, prod);
        actualizarBarraCheckout();
        renderCartModal();
      }
    });

    container.appendChild(row);
  });
}

function vaciarPedidoCompleto() {
  const keys = Object.keys(state.cart);
  if (keys.length === 0) return;
  keys.forEach(key => {
    if (state.cart[key]) {
      state.cart[key].selected = false;
      sincronizarDesmarcarProducto(key);
    }
  });
  saveCartToStorage();
  actualizarBarraCheckout();
  renderCartModal();
  showToast("Se vació todo el pedido.", "info", 2000);
}

function sincronizarDesmarcarProducto(key) {
  // Sincronizar catálogo
  const catCheck = document.getElementById(`cat-check-${key}`);
  if (catCheck) catCheck.checked = false;
  const catCard = document.getElementById(`catalog-card-${key}`);
  if (catCard) {
    catCard.classList.remove("in-cart");
    catCard.querySelector(".toggle-btn span").textContent = "+ Agregar al pedido";
    const st = catCard.querySelector(`#cat-stepper-${key}`);
    if (st) {
      st.style.opacity = "0.3";
      st.style.pointerEvents = "none";
    }
  }

  // Sincronizar rutina
  const rutinaCheck = document.getElementById(`check-${key}`);
  if (rutinaCheck) rutinaCheck.checked = false;
  const rutinaCard = document.getElementById(`card-${key}`);
  if (rutinaCard) {
    rutinaCard.classList.remove("in-cart");
    rutinaCard.querySelector(".toggle-btn span").textContent = "+ Agregar a mi pedido";
    const st = rutinaCard.querySelector(`#stepper-${key}`);
    if (st) {
      st.style.opacity = "0.3";
      st.style.pointerEvents = "none";
    }
  }

  // Sincronizar compact cards
  document.querySelectorAll(`.compact-card[id$="-card-${key}"]`).forEach(c => {
    c.classList.remove("in-cart");
    const b = c.querySelector('[data-action="toggle"]');
    if (b) {
      b.classList.remove("added");
      b.textContent = "+ Agregar";
    }
  });
}

// -------------------------------------------------------------
// MODAL DE NOMBRE DE CLIENTE (CHECKOUT)
// -------------------------------------------------------------
function abrirModalNombre() {
  const modal = document.getElementById("checkout-name-modal");
  if (!modal) return;
  const input = document.getElementById("customer-name-input");
  if (input) {
    input.value = state.customerName || localStorage.getItem("loreal_customer_name") || "";
  }
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    if (input) input.focus();
  }, 150);
}

function cerrarModalNombre() {
  const modal = document.getElementById("checkout-name-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function confirmarNombreYPedir(nombre) {
  const nombreLimpio = (nombre || "").trim();
  if (nombreLimpio) {
    state.customerName = nombreLimpio;
    try {
      localStorage.setItem("loreal_customer_name", nombreLimpio);
    } catch (e) {}
  }
  cerrarModalNombre();
  ejecutarCheckoutWhatsApp(state.customerName);
}

// -------------------------------------------------------------
// CHECKOUT: ENVIAR PEDIDO POR WHATSAPP
// -------------------------------------------------------------
function enviarPedidoWhatsApp() {
  const itemsSeleccionados = Object.values(state.cart).filter(item => item.selected);

  if (itemsSeleccionados.length === 0) {
    showToast("Por favor selecciona al menos un producto para coordinar tu pedido.", "warning");
    return;
  }

  const nombreGuardado = (state.customerName || localStorage.getItem("loreal_customer_name") || "").trim();
  if (!nombreGuardado) {
    abrirModalNombre();
  } else {
    ejecutarCheckoutWhatsApp(nombreGuardado);
  }
}

function ejecutarCheckoutWhatsApp(customerName) {
  const itemsSeleccionados = Object.values(state.cart).filter(item => item.selected);

  if (itemsSeleccionados.length === 0) {
    showToast("Por favor selecciona al menos un producto para coordinar tu pedido.", "warning");
    return;
  }

  let totalCLP = 0;
  let lineasProductos = "";

  itemsSeleccionados.forEach(item => {
    const subtotal = item.quantity * item.product.precio_venta;
    totalCLP += subtotal;
    const nombre = item.product.titulo_comercial || item.product.nombre;
    lineasProductos += `• ${item.quantity}x ${nombre} (${item.product.formato}) - ${formatCLP(subtotal)}\n`;
  });

  // Verificar si el pedido proviene legítimamente de un diagnóstico capilar completado
  const tieneProductosRutina = itemsSeleccionados.some(item => item && item.fromRoutine === true);
  const esPedidoDiagnostico = tieneProductosRutina && Boolean(state.recommendedProducts && state.recommendedProducts.length > 0);

  const esUnSoloProducto = itemsSeleccionados.length === 1;
  const saludoNombre = customerName ? `¡Hola! Soy *${customerName}*.\n` : "¡Hola!\n";
  const saludo = esPedidoDiagnostico
    ? `${saludoNombre}Acabo de realizar el diagnóstico capilar L'Oréal Professionnel en la web y me gustaría reservar ${esUnSoloProducto ? "el siguiente producto" : "los siguientes productos"} de mi rutina:`
    : `${saludoNombre}Estuve revisando el catálogo online de L'Oréal Professionnel y me gustaría consultar disponibilidad y reservar ${esUnSoloProducto ? "el siguiente producto" : "los siguientes productos"}:`;

  const tituloLista = esUnSoloProducto ? "PRODUCTO SELECCIONADO:" : "PRODUCTOS SELECCIONADOS:";

  let mensaje =
    `${saludo}

📋 ${tituloLista}
${lineasProductos}
💰 TOTAL SUGERIDO DEL PEDIDO: ${formatCLP(totalCLP)}
📍 Entrega en San Pedro de la Paz / Concepción (a convenir)
`;

  // Solo incluir perfil si el pedido proviene de un diagnóstico capilar
  if (esPedidoDiagnostico) {
    const objetivoLabels = {
      reparacion: "Reparación",
      color_brillo: "Color y Brillo",
      fuerza_resistencia: "Fuerza y Densidad",
      control_frizz_rizos: "Control Frizz / Rizos",
      hidratacion_solar: "Protección Solar y Nutrición"
    };
    const objTxt = objetivoLabels[state.answers.objetivo] || state.answers.objetivo || "General";
    const diagnosticoTxt = `Textura: ${state.answers.patron || "Natural"} | Raíz: ${state.answers.raiz || "Normal"} | Proceso: ${state.answers.quimico || "Normal"} | Objetivo: ${objTxt}`;
    mensaje += `\n✨ (Perfil diagnosticado: ${diagnosticoTxt})\n`;
  }

  mensaje += `\n¿Tienen disponibilidad para coordinar la entrega y los datos de transferencia? ¡Muchas gracias!`;

  const phone = CONFIG.WHATSAPP_PHONE.replace(/\D/g, "");
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;

  showToast("Conectando con WhatsApp para confirmar tu reserva...", "success", 3000);

  // Abrir WhatsApp en nueva pestaña o aplicación nativa del teléfono
  window.open(url, "_blank");
}

// -------------------------------------------------------------
// CTA: SOLICITAR INSTRUCTIVO PERSONALIZADO DE USO POR WHATSAPP
// -------------------------------------------------------------
function solicitarInstructivoWhatsApp() {
  const objetivoLabels = {
    reparacion: "Reparación",
    color_brillo: "Color y Brillo",
    fuerza_resistencia: "Fuerza y Densidad",
    control_frizz_rizos: "Control Frizz / Rizos",
    hidratacion_solar: "Protección Solar y Nutrición"
  };

  const itemsSeleccionados = Object.values(state.cart).filter(item => item && item.selected);
  const listaProductos = itemsSeleccionados.length > 0
    ? itemsSeleccionados.map(item => `• ${item.product.titulo_comercial || item.product.nombre} (${item.product.formato})`)
    : (state.recommendedProducts || []).map(p => `• ${p.titulo_comercial || p.nombre} (${p.formato})`);

  const objTxt = objetivoLabels[state.answers.objetivo] || state.answers.objetivo || "General";
  const perfilTxt = `Textura: ${state.answers.patron || "Natural"} | Raíz: ${state.answers.raiz || "Normal"} | Proceso: ${state.answers.quimico || "Normal"} | Objetivo: ${objTxt}`;

  let encabezadoLista = "";
  if (itemsSeleccionados.length === 1) {
    encabezadoLista = "Me interesó este producto que seleccioné:";
  } else if (itemsSeleccionados.length > 1) {
    encabezadoLista = "Me interesaron estos productos que seleccioné:";
  } else {
    encabezadoLista = listaProductos.length === 1
      ? "Este fue el producto recomendado en mi diagnóstico:"
      : "Estos fueron los productos recomendados en mi diagnóstico:";
  }

  const mensaje =
    `¡Hola! 👋 Acabo de hacer el diagnóstico capilar L'Oréal Professionnel en la web y me gustaría recibir el *instructivo de uso paso a paso* (orden, cantidad y frecuencia) para mi cabello.

✨ Mi perfil: ${perfilTxt}

📖 ${encabezadoLista}
${listaProductos.join("\n")}

¡Muchas gracias!`;

  const phone = CONFIG.WHATSAPP_PHONE.replace(/\D/g, "");
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(mensaje)}`;

  showToast("Abriendo WhatsApp para enviarte tu guía de uso personalizada...", "success", 3000);
  window.open(url, "_blank");
}
