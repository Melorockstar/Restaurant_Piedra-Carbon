const INITIAL_MENU = [
  { id: 1, name: 'Provoleta a la Parrilla', category: 'Entradas', description: 'Queso provolone fundido a la parrilla con orégano, tomates cherrys asados y un toque de chimichurri. Servido con pan casero tostado.', ingredients: ['Provolone', 'Tomates cherry', 'Orégano', 'Chimichurri', 'Pan casero'], price: 4800, image: 'images/provoleta.svg' },
  { id: 2, name: 'Empanadas de Carne', category: 'Entradas', description: 'Empanadas artesanales de carne cortada a cuchillo, huevo, aceitunas y pasas. Cocinadas en horno de barro.', ingredients: ['Carne', 'Huevo', 'Aceitunas', 'Pasas', 'Masa casera'], price: 3600, image: 'images/empanadas.svg' },
  { id: 3, name: 'Matambre a la Pizza', category: 'Entradas', description: 'Matambre tierno cubierto con salsa de tomate, mozzarella, jamón, morrones y aceitunas. Gratinado al horno.', ingredients: ['Matambre', 'Mozzarella', 'Jamón', 'Morrones', 'Aceitunas'], price: 6200, image: 'images/matambre.svg' },
  { id: 4, name: 'Choripán Completo', category: 'Entradas', description: 'Chorizo parrillero artesanal en pan francés con chimichurri, salsa criolla y pebre.', ingredients: ['Chorizo artesanal', 'Pan francés', 'Chimichurri', 'Salsa criolla', 'Pebre'], price: 3200, image: 'images/choripan.svg' },
  { id: 5, name: 'Bife de Chorizo', category: 'Carnes a la Parrilla', description: 'Corte premium de bife de chorizo angus sellado a la parrilla, término a elección. Acompañado de guarnición.', ingredients: ['Bife de chorizo angus', 'Sal parrillera', 'Guarnición a elección'], price: 9800, image: 'images/bifechorizo.svg' },
  { id: 6, name: 'Ojo de Bife', category: 'Carnes a la Parrilla', description: 'Jugoso ojo de bife con marmoleo perfecto, cocido lentamente sobre brasas. Servido con puré de papas ahumado.', ingredients: ['Ojo de bife', 'Puré de papas ahumado', 'Sal ahumada', 'Romero'], price: 11200, image: 'images/ojobife.svg' },
  { id: 7, name: 'Asado de Tira', category: 'Carnes a la Parrilla', description: 'Tira de asado vacío cocida a fuego lento por horas. Carne suave que se desprende del hueso.', ingredients: ['Tira de asado', 'Sal gruesa', 'Limón', 'Perejil'], price: 8600, image: 'images/asado.svg' },
  { id: 8, name: 'Parrillada para 2', category: 'Carnes a la Parrilla', description: 'Selección completa de carnes para compartir: chorizo, morcilla, vacío, pechito de cerdo y pollo. Incluye guarniciones.', ingredients: ['Chorizo', 'Morcilla', 'Vacío', 'Pechito cerdo', 'Pollo', 'Guarniciones'], price: 15800, image: 'images/parrillada.svg' },
  { id: 9, name: 'Entraña a la Piedra', category: 'Carnes a la Parrilla', description: 'Entraña tierna servida sobre piedra caliente, para que termines la cocción a tu gusto. Acompañada de chimichurri.', ingredients: ['Entraña', 'Piedra volcánica', 'Chimichurri', 'Papas fritas'], price: 10400, image: 'images/entrana.svg' },
  { id: 10, name: 'Salmón a la Plancha', category: 'Pescados y Mariscos', description: 'Salmón fresco sellado a la plancha con costra de hierbas, salsa de maracuyá y ensalada de rúcula.', ingredients: ['Salmón fresco', 'Hierbas finas', 'Maracuyá', 'Rúcula', 'Tomates confitados'], price: 9200, image: 'images/salmon.svg' },
  { id: 11, name: 'Pulpo a la Gallega', category: 'Pescados y Mariscos', description: 'Pulpo cocido en agua de verduras, cortado en rodajas, con pimentón dulce, aceite de oliva y papas cachelada.', ingredients: ['Pulpo', 'Papas', 'Pimentón dulce', 'Aceite de oliva', 'Sal gruesa'], price: 10800, image: 'images/pulpo.svg' },
  { id: 12, name: 'Risotto de Hongos', category: 'Pastas y Risottos', description: 'Risotto cremoso con mix de hongos silvestres, parmesano reggiano y trufa negra rallada.', ingredients: ['Arroz arbóreo', 'Hongos silvestres', 'Parmesano', 'Trufa negra', 'Vino blanco'], price: 7800, image: 'images/risotto.svg' },
  { id: 13, name: 'Ravioles de Ricotta y Espinaca', category: 'Pastas y Risottos', description: 'Ravioles caseros rellenos de ricotta, espinaca y nuez moscada. Bañados en salsa de manteca y salvia.', ingredients: ['Ricotta', 'Espinaca', 'Nuez moscada', 'Manteca', 'Salvia'], price: 6800, image: 'images/ravioles.svg' },
  { id: 14, name: 'Fetuccini al Pesto', category: 'Pastas y Risottos', description: 'Fetuccini artesanal con pesto genovés de albahaca, piñones, ajo y parmesano. Corona con tomates secos.', ingredients: ['Fetuccini', 'Albahaca', 'Piñones', 'Parmesano', 'Tomates secos'], price: 6400, image: 'images/fetuccini.svg' },
  { id: 15, name: 'Ensalada César', category: 'Ensaladas y Vegetales', description: 'Lechuga romana, crutones caseros, pollo grillado, parmesano en lascas y aderezo césar artesanal.', ingredients: ['Lechuga romana', 'Pollo grillado', 'Crutones', 'Parmesano', 'Aderezo césar'], price: 5200, image: 'images/cesar.svg' },
  { id: 16, name: 'Ensalada Veggie', category: 'Ensaladas y Vegetales', description: 'Mix de hojas verdes, palta, tomates confitados, nueces caramelizadas, queso de cabra y vinagreta balsámica.', ingredients: ['Rúcula', 'Palta', 'Nueces', 'Queso de cabra', 'Vinagreta balsámica'], price: 5600, image: 'images/veggie.svg' },
  { id: 17, name: 'Flan Casero', category: 'Postres', description: 'Flan tradicional de vainilla con dulce de leche y crema. Receta de la abuela.', ingredients: ['Huevos', 'Vainilla', 'Dulce de leche', 'Crema', 'Caramelo'], price: 3200, image: 'images/flan.svg' },
  { id: 18, name: 'Volcán de Chocolate', category: 'Postres', description: 'Bomba de chocolate semi-amargo con centro fundente, servida con helado de vainilla y frutos rojos.', ingredients: ['Chocolate semi-amargo', 'Manteca', 'Helado de vainilla', 'Frutos rojos'], price: 4800, image: 'images/volcan.svg' },
  { id: 19, name: 'Panqueques con Dulce de Leche', category: 'Postres', description: 'Panqueques finos rellenos de dulce de leche, flambeados con ron y espolvoreados con azúcar impalpable.', ingredients: ['Panqueques', 'Dulce de leche', 'Ron', 'Azúcar impalpable', 'Canela'], price: 3600, image: 'images/panqueques.svg' },
  { id: 20, name: 'Vino Malbec', category: 'Bebidas', description: 'Copa de Malbec argentino de la casa. Cuerpo medio, taninos suaves y notas de frutos rojos.', ingredients: ['Malbec'], price: 2800, image: 'images/malbec.svg' },
  { id: 21, name: 'Cerveza Artesanal Tirada', category: 'Bebidas', description: 'Cerveza rubia artesanal tirada, estilo IPA con amargor equilibrado y aromas cítricos.', ingredients: ['Cerveza IPA artesanal'], price: 2200, image: 'images/cerveza.svg' },
  { id: 22, name: 'Limonada Natural', category: 'Bebidas', description: 'Limonada fresca con menta, jengibre y un toque de miel. Sin gas.', ingredients: ['Limón', 'Menta', 'Jengibre', 'Miel', 'Agua'], price: 1800, image: 'images/limonada.svg' },
  { id: 23, name: 'Agua Saborizada', category: 'Bebidas', description: 'Agua mineral con pepino, limón y hierbabuena. Refrescante y natural.', ingredients: ['Agua mineral', 'Pepino', 'Limón', 'Hierbabuena'], price: 1500, image: 'images/agua.svg' },
  { id: 24, name: 'Tiradito de Pescado', category: 'Pescados y Mariscos', description: 'Pescado blanco fresco marinado en leche de tigre, con camote, maíz cancha y ají limo.', ingredients: ['Pescado blanco', 'Leche de tigre', 'Camote', 'Maíz cancha', 'Ají limo'], price: 7800, image: 'images/tiradito.svg' },
  { id: 25, name: 'Cordero Patagónico', category: 'Carnes a la Parrilla', description: 'Cordero patagónico cocido a fuego lento por 8 horas, servido desmenuzado con puré de batata y reducción de vino tinto.', ingredients: ['Cordero patagónico', 'Puré de batata', 'Vino tinto', 'Romero', 'Ajo'], price: 12600, image: 'images/cordero.svg' }
];

const STORAGE_KEY = 'piedraycarbon_menu';
const THEME_KEY = 'piedraycarbon_theme';
const ADMIN_PASSWORD = 'admin123';
const PHONE = '1234567890';
const TELEGRAM_USER = 'piedraycarbon';

let menuData = [];
let currentCategory = 'all';
let currentSort = 'default';
let searchQuery = '';
let nextId = 26;
let editingId = null;

// ========== DATA PERSISTENCE ==========

function loadMenu() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      menuData = JSON.parse(stored);
      const maxId = menuData.reduce((max, d) => Math.max(max, d.id || 0), 0);
      nextId = maxId + 1;
      return;
    } catch (e) { /* fall through */ }
  }
  menuData = JSON.parse(JSON.stringify(INITIAL_MENU));
  saveMenu();
}

function saveMenu() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menuData));
}

function resetMenu() {
  menuData = JSON.parse(JSON.stringify(INITIAL_MENU));
  nextId = 26;
  saveMenu();
}

// ========== THEME ==========

function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
}

// ========== TOAST NOTIFICATIONS ==========

function showToast(message, type, duration) {
  type = type || 'success';
  duration = duration || 3000;
  const container = document.getElementById('toastContainer');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle' };
  const toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  toast.innerHTML = '<i class="fas ' + (icons[type] || icons.success) + '"></i><span>' + message + '</span>';
  container.appendChild(toast);
  setTimeout(function () {
    toast.classList.add('toast-removing');
    setTimeout(function () { toast.remove(); }, 300);
  }, duration);
  toast.addEventListener('click', function () {
    toast.classList.add('toast-removing');
    setTimeout(function () { toast.remove(); }, 300);
  });
}

// ========== CONFIRM DIALOG ==========

function showConfirm(title, message) {
  return new Promise(function (resolve) {
    const overlay = document.createElement('div');
    overlay.className = 'confirm-overlay';
    overlay.innerHTML =
      '<div class="confirm-dialog">' +
      '<i class="fas fa-exclamation-triangle"></i>' +
      '<h3>' + title + '</h3>' +
      '<p>' + message + '</p>' +
      '<div class="confirm-actions">' +
      '<button class="btn btn-outline confirm-cancel">Cancelar</button>' +
      '<button class="btn btn-danger confirm-ok">Eliminar</button>' +
      '</div></div>';
    document.body.appendChild(overlay);
    overlay.querySelector('.confirm-cancel').addEventListener('click', function () {
      overlay.remove();
      resolve(false);
    });
    overlay.querySelector('.confirm-ok').addEventListener('click', function () {
      overlay.remove();
      resolve(true);
    });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) { overlay.remove(); resolve(false); }
    });
  });
}

// ========== CATEGORIES ==========

function getCategories() {
  return [...new Set(menuData.map(function (d) { return d.category; }))].sort();
}

// ========== FILTER & SORT ==========

function getFilteredAndSorted() {
  let items = currentCategory === 'all'
    ? menuData.slice()
    : menuData.filter(function (d) { return d.category === currentCategory; });

  if (searchQuery) {
    var q = searchQuery.toLowerCase();
    items = items.filter(function (d) {
      return d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.ingredients.some(function (i) { return i.toLowerCase().includes(q); });
    });
  }

  if (currentSort === 'asc') {
    items.sort(function (a, b) { return a.price - b.price; });
  } else if (currentSort === 'desc') {
    items.sort(function (a, b) { return b.price - a.price; });
  } else if (currentSort === 'name-asc') {
    items.sort(function (a, b) { return a.name.localeCompare(b.name); });
  } else if (currentSort === 'name-desc') {
    items.sort(function (a, b) { return b.name.localeCompare(a.name); });
  } else {
    items.sort(function (a, b) { return a.id - b.id; });
  }

  return items;
}

// ========== RENDER FILTERS ==========

function renderFilters() {
  var container = document.getElementById('categoryFilters');
  var cats = getCategories();
  container.innerHTML = '<button class="filter-btn active" data-category="all">Todos</button>';
  cats.forEach(function (cat) {
    var btn = document.createElement('button');
    btn.className = 'filter-btn';
    btn.dataset.category = cat;
    btn.textContent = cat;
    container.appendChild(btn);
  });
  container.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    container.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    renderMenu();
  });
}

// ========== RENDER MENU ==========

function renderMenu() {
  var grid = document.getElementById('menuGrid');
  var items = getFilteredAndSorted();

  if (items.length === 0) {
    grid.innerHTML = '<div class="empty-state"><i class="fas fa-search" style="font-size:2rem;opacity:0.3;margin-bottom:12px;display:block"></i>No se encontraron platos</div>';
    return;
  }

  grid.innerHTML = items.map(function (dish) {
    return '<div class="menu-card" data-id="' + dish.id + '" style="animation-delay:' + (items.indexOf(dish) * 0.04) + 's">' +
      '<img class="card-image" src="' + dish.image + '" alt="' + escapeHtml(dish.name) + '" loading="lazy" onerror="this.outerHTML=\'<div class=card-image-placeholder>' + escapeHtml(dish.name.charAt(0)) + '</div>\'" />' +
      '<div class="card-body">' +
      '<div class="card-category">' + escapeHtml(dish.category) + '</div>' +
      '<h3 class="card-title">' + escapeHtml(dish.name) + '</h3>' +
      '<p class="card-desc">' + escapeHtml(dish.description) + '</p>' +
      '<div class="card-ingredients">' +
      dish.ingredients.slice(0, 3).map(function (ing) { return '<span class="ingredient-tag">' + escapeHtml(ing) + '</span>'; }).join('') +
      (dish.ingredients.length > 3 ? '<span class="ingredient-tag">+' + (dish.ingredients.length - 3) + '</span>' : '') +
      '</div>' +
      '<div class="card-footer">' +
      '<span class="card-price">' + dish.price.toLocaleString('es-AR') + '</span>' +
      '<div class="card-order-buttons">' +
      '<a href="https://wa.me/' + PHONE + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" class="btn-order" onclick="event.stopPropagation()"><i class="fab fa-whatsapp"></i></a>' +
      '<a href="https://t.me/' + TELEGRAM_USER + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" class="btn-order btn-order-telegram" onclick="event.stopPropagation()"><i class="fab fa-telegram"></i></a>' +
      '</div></div></div></div>';
  }).join('');

  grid.querySelectorAll('.menu-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(parseInt(card.dataset.id));
    });
  });
}

function escapeHtml(str) {
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

// ========== SORT ==========

function renderSort() {
  var select = document.getElementById('sortOrder');
  select.addEventListener('change', function () {
    currentSort = select.value;
    renderMenu();
  });
}

// ========== SEARCH ==========

function renderSearch() {
  var input = document.getElementById('searchInput');
  var timer = null;
  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      searchQuery = input.value.trim();
      renderMenu();
    }, 250);
  });
}

// ========== MODAL ==========

function openModal(id) {
  var dish = menuData.find(function (d) { return d.id === id; });
  if (!dish) return;
  var modal = document.getElementById('dishModal');
  var body = document.getElementById('modalBody');
  body.innerHTML =
    '<img class="modal-image" src="' + dish.image + '" alt="' + escapeHtml(dish.name) + '" onerror="this.outerHTML=\'<div class=modal-image-placeholder>' + escapeHtml(dish.name.charAt(0)) + '</div>\'" />' +
    '<div class="modal-info">' +
    '<div class="card-category">' + escapeHtml(dish.category) + '</div>' +
    '<h2>' + escapeHtml(dish.name) + '</h2>' +
    '<p class="modal-desc">' + escapeHtml(dish.description) + '</p>' +
    '<div class="modal-ingredients"><h4>Ingredientes</h4>' +
    dish.ingredients.map(function (ing) { return '<span class="ingredient-tag">' + escapeHtml(ing) + '</span>'; }).join('') +
    '</div>' +
    '<div class="modal-footer">' +
    '<span class="card-price">' + dish.price.toLocaleString('es-AR') + '</span>' +
    '<div class="modal-order-buttons">' +
    '<a href="https://wa.me/' + PHONE + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" class="btn-order"><i class="fab fa-whatsapp"></i> WhatsApp</a>' +
    '<a href="https://t.me/' + TELEGRAM_USER + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" class="btn-order btn-order-telegram"><i class="fab fa-telegram"></i> Telegram</a>' +
    '</div></div></div>';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('dishModal').classList.remove('open');
  document.body.style.overflow = '';
}

function setupModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.querySelector('#dishModal .modal-backdrop').addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeAdminForm();
    }
  });
}

// ========== ADMIN ==========

function setupAdmin() {
  var loginBtn = document.getElementById('adminLoginBtn');
  var passInput = document.getElementById('adminPass');

  loginBtn.addEventListener('click', function () {
    if (passInput.value === ADMIN_PASSWORD) {
      document.getElementById('adminLogin').style.display = 'none';
      document.getElementById('adminPanel').style.display = 'block';
      renderAdminTable();
      showToast('Sesión iniciada', 'success');
    } else {
      showToast('Contraseña incorrecta', 'error');
      passInput.value = '';
      passInput.focus();
    }
  });

  passInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') loginBtn.click();
  });

  document.getElementById('adminAddBtn').addEventListener('click', function () {
    editingId = null;
    openAdminForm();
  });

  document.getElementById('adminResetBtn').addEventListener('click', function () {
    var confirmed = showConfirm('Restaurar Menú', '¿Estás seguro? Se perderán todos los cambios realizados.');
    confirmed.then(function (ok) {
      if (ok) {
        resetMenu();
        renderAdminTable();
        renderFilters();
        renderMenu();
        showToast('Menú restaurado a valores iniciales', 'success');
      }
    });
  });

  document.getElementById('adminExportBtn').addEventListener('click', exportJSON);
  document.getElementById('adminImportBtn').addEventListener('click', function () {
    document.getElementById('importFileInput').click();
  });
  document.getElementById('importFileInput').addEventListener('change', importJSON);

  document.getElementById('adminLogoutBtn').addEventListener('click', function () {
    document.getElementById('adminLogin').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('adminPass').value = '';
    showToast('Sesión cerrada', 'warning');
  });
}

function renderAdminTable() {
  var tbody = document.getElementById('adminTableBody');
  tbody.innerHTML = menuData.map(function (d) {
    return '<tr>' +
      '<td>' + d.id + '</td>' +
      '<td><strong>' + escapeHtml(d.name) + '</strong></td>' +
      '<td>' + escapeHtml(d.category) + '</td>' +
      '<td>$' + d.price.toLocaleString('es-AR') + '</td>' +
      '<td><div class="admin-actions">' +
      '<button class="btn btn-outline btn-sm admin-edit" data-id="' + d.id + '"><i class="fas fa-edit"></i></button>' +
      '<button class="btn btn-danger btn-sm admin-delete" data-id="' + d.id + '"><i class="fas fa-trash"></i></button>' +
      '</div></td></tr>';
  }).join('');

  tbody.querySelectorAll('.admin-edit').forEach(function (btn) {
    btn.addEventListener('click', function () {
      editingId = parseInt(btn.dataset.id);
      openAdminForm(editingId);
    });
  });

  tbody.querySelectorAll('.admin-delete').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = parseInt(btn.dataset.id);
      var dish = menuData.find(function (d) { return d.id === id; });
      var confirmed = showConfirm('Eliminar Plato', '¿Eliminar "' + dish.name + '" del menú?');
      confirmed.then(function (ok) {
        if (ok) {
          menuData = menuData.filter(function (d) { return d.id !== id; });
          saveMenu();
          renderAdminTable();
          renderFilters();
          renderMenu();
          showToast('"' + dish.name + '" eliminado', 'error');
        }
      });
    });
  });
}

// ========== ADMIN FORM ==========

function openAdminForm(id) {
  var dish = id ? menuData.find(function (d) { return d.id === id; }) : null;
  var modal = document.getElementById('adminFormModal');
  var body = document.getElementById('adminFormBody');
  var categories = getCategories();
  var isEdit = !!dish;

  var ingredientStr = dish ? dish.ingredients.join(', ') : '';

  body.innerHTML =
    '<div class="admin-form">' +
    '<h2>' + (isEdit ? 'Editar Plato' : 'Nuevo Plato') + '</h2>' +
    '<div class="form-group"><label>Nombre del plato</label><input type="text" id="formName" value="' + (dish ? escapeHtml(dish.name) : '') + '" required /></div>' +
    '<div class="form-group"><label>Categoría</label><select id="formCategory">' +
    categories.map(function (c) { return '<option value="' + c + '"' + (dish && dish.category === c ? ' selected' : '') + '>' + c + '</option>'; }).join('') +
    '</select></div>' +
    '<div class="form-group"><label>Descripción</label><textarea id="formDesc">' + (dish ? escapeHtml(dish.description) : '') + '</textarea></div>' +
    '<div class="form-group"><label>Ingredientes (separados por coma)</label><input type="text" id="formIngredients" value="' + (dish ? escapeHtml(ingredientStr) : '') + '" placeholder="Ej: Carne, Queso, Tomate" /></div>' +
    '<div class="form-group"><label>Precio ($)</label><input type="number" id="formPrice" value="' + (dish ? dish.price : '') + '" min="0" required /></div>' +
    '<div class="form-group"><label>URL de imagen (opcional)</label><input type="text" id="formImage" value="' + (dish ? escapeHtml(dish.image) : '') + '" placeholder="Dejar vacío para usar imagen por defecto" /></div>' +
    '<div class="form-actions">' +
    '<button class="btn btn-primary" id="formSaveBtn">' + (isEdit ? 'Guardar Cambios' : 'Agregar Plato') + '</button>' +
    '<button class="btn btn-outline admin-form-close">Cancelar</button>' +
    '</div></div>';

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  document.getElementById('formSaveBtn').addEventListener('click', function () {
    saveAdminForm(id);
  });

  modal.querySelectorAll('.admin-form-close').forEach(function (btn) {
    btn.addEventListener('click', closeAdminForm);
  });
  modal.querySelector('.modal-backdrop').addEventListener('click', closeAdminForm);
}

function closeAdminForm() {
  document.getElementById('adminFormModal').classList.remove('open');
  document.body.style.overflow = '';
}

function saveAdminForm(id) {
  var name = document.getElementById('formName').value.trim();
  var category = document.getElementById('formCategory').value;
  var desc = document.getElementById('formDesc').value.trim();
  var ingredientsStr = document.getElementById('formIngredients').value.trim();
  var price = parseInt(document.getElementById('formPrice').value);
  var image = document.getElementById('formImage').value.trim();

  if (!name) { showToast('El nombre del plato es obligatorio', 'error'); return; }
  if (!desc) { showToast('La descripción es obligatoria', 'error'); return; }
  if (!ingredientsStr) { showToast('Debe ingresar al menos un ingrediente', 'error'); return; }
  if (!price || price <= 0) { showToast('Ingrese un precio válido', 'error'); return; }

  var ingredients = ingredientsStr.split(',').map(function (s) { return s.trim(); }).filter(function (s) { return s; });

  if (id) {
    var dish = menuData.find(function (d) { return d.id === id; });
    if (dish) {
      dish.name = name;
      dish.category = category;
      dish.description = desc;
      dish.ingredients = ingredients;
      dish.price = price;
      if (image) dish.image = image;
      saveMenu();
      showToast('"' + name + '" actualizado', 'success');
    }
  } else {
    var newDish = {
      id: nextId++,
      name: name,
      category: category,
      description: desc,
      ingredients: ingredients,
      price: price,
      image: image || 'images/' + name.toLowerCase().replace(/\s+/g, '_') + '.svg'
    };
    menuData.push(newDish);
    saveMenu();
    showToast('"' + name + '" agregado al menú', 'success');
  }

  closeAdminForm();
  renderAdminTable();
  renderFilters();
  renderMenu();
}

// ========== EXPORT / IMPORT ==========

function exportJSON() {
  var blob = new Blob([JSON.stringify(menuData, null, 2)], { type: 'application/json' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url;
  a.download = 'menu_piedraycarbon.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Menú exportado como JSON', 'success');
}

function importJSON(e) {
  var file = e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function (e) {
    try {
      var data = JSON.parse(e.target.result);
      if (!Array.isArray(data)) throw new Error('Formato inválido');
      var confirmed = showConfirm('Importar Menú', '¿Reemplazar todo el menú actual con los datos del archivo?');
      confirmed.then(function (ok) {
        if (ok) {
          menuData = data;
          var maxId = menuData.reduce(function (max, d) { return Math.max(max, d.id || 0); }, 0);
          nextId = maxId + 1;
          saveMenu();
          renderAdminTable();
          renderFilters();
          renderMenu();
          showToast('Menú importado correctamente (' + data.length + ' platos)', 'success');
        }
      });
    } catch (err) {
      showToast('Error al leer el archivo JSON: ' + err.message, 'error');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}

// ========== MOBILE NAV ==========

function setupMobileNav() {
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });
}

// ========== INIT ==========

document.addEventListener('DOMContentLoaded', function () {
  loadTheme();
  loadMenu();
  document.getElementById('themeToggle').addEventListener('click', function () {
    toggleTheme();
    var icon = document.querySelector('.theme-toggle i');
    showToast('Tema cambiado a ' + (document.documentElement.getAttribute('data-theme') === 'dark' ? 'oscuro' : 'claro'), 'success', 2000);
  });
  renderFilters();
  renderSort();
  renderSearch();
  renderMenu();
  setupModal();
  setupAdmin();
  setupMobileNav();
});
