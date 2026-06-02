var STORAGE_KEY = 'piedraycarbon_menu';

var INITIAL_MENU = [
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

var menuData = [];
var currentCategory = 'all';
var currentSort = 'default';
var searchQuery = '';
var nextId = 26;
var editingId = null;

function validateMenuData(data) {
  if (!Array.isArray(data)) return false;
  for (var i = 0; i < data.length; i++) {
    var d = data[i];
    if (!d || typeof d !== 'object') return false;
    if (!d.id || typeof d.name !== 'string' || !d.name) return false;
    if (typeof d.price !== 'number' || d.price < 0) return false;
    if (!d.category || !d.description) return false;
    if (!Array.isArray(d.ingredients) || d.ingredients.length === 0) return false;
  }
  return true;
}

function loadMenu() {
  return apiFetch('GET', '/api/menu').then(function (data) {
    if (data && Array.isArray(data) && data.length > 0) {
      menuData = data;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      var maxId = menuData.reduce(function (max, d) { return Math.max(max, d.id || 0); }, 0);
      nextId = maxId + 1;
      return;
    }
    throw new Error('invalid');
  }).catch(function () {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        var parsed = JSON.parse(stored);
        if (validateMenuData(parsed)) {
          menuData = parsed;
          var maxId = menuData.reduce(function (max, d) { return Math.max(max, d.id || 0); }, 0);
          nextId = maxId + 1;
          return;
        } else {
          console.warn('Datos corruptos detectados, cargando menú inicial');
          showToast('Los datos del menú estaban corruptos. Se ha restaurado el menú inicial.', 'warning');
        }
      } catch (e) {
        console.warn('Error al parsear menú:', e);
        showToast('Error al cargar los datos. Se ha restaurado el menú inicial.', 'warning');
      }
    }
    menuData = JSON.parse(JSON.stringify(INITIAL_MENU));
    return saveMenu();
  });
}

function saveMenu() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menuData));
  if (getToken()) {
    return apiFetch('PUT', '/api/menu', menuData).catch(function () {});
  }
  return Promise.resolve();
}

function resetMenu() {
  menuData = JSON.parse(JSON.stringify(INITIAL_MENU));
  nextId = 26;
  return saveMenu();
}

function getCategories() {
  return [...new Set(menuData.map(function (d) { return d.category; }))].sort();
}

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
      '<a href="https://wa.me/' + getPhone() + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" rel="noopener noreferrer" class="btn-order" onclick="event.stopPropagation()"><i class="fab fa-whatsapp"></i></a>' +
      '<a href="https://t.me/' + getTelegramUser() + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" rel="noopener noreferrer" class="btn-order btn-order-telegram" onclick="event.stopPropagation()"><i class="fab fa-telegram"></i></a>' +
      '</div></div></div></div>';
  }).join('');

  grid.querySelectorAll('.menu-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(parseInt(card.dataset.id));
    });
  });
}

function renderSort() {
  var select = document.getElementById('sortOrder');
  select.addEventListener('change', function () {
    currentSort = select.value;
    renderMenu();
  });
}

function renderSearch() {
  var input = document.getElementById('searchInput');
  var timer = null;
  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      searchQuery = input.value.trim();
      renderMenu();
    }, 150);
  });
}

function openModal(id) {
  var dish = menuData.find(function (d) { return d.id === id; });
  if (!dish) return;
  var modal = document.getElementById('dishModal');
  var body = document.getElementById('modalBody');
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Detalles de ' + dish.name);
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
    '<a href="https://wa.me/' + getPhone() + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" rel="noopener noreferrer" class="btn-order"><i class="fab fa-whatsapp"></i> WhatsApp</a>' +
    '<a href="https://t.me/' + getTelegramUser() + '?text=' + encodeURIComponent('Hola! Quiero encargar: ' + dish.name + ' ($' + dish.price.toLocaleString('es-AR') + ')') + '" target="_blank" rel="noopener noreferrer" class="btn-order btn-order-telegram"><i class="fab fa-telegram"></i> Telegram</a>' +
    '</div></div></div>';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(function () {
    var closeBtn = document.getElementById('modalClose');
    if (closeBtn) closeBtn.focus();
  }, 100);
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

function setupDownloadMenu() {
  var btn = document.getElementById('downloadMenuBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando...';
    downloadMenuAsImage();
  });
}

function downloadMenuAsImage() {
  var grid = document.getElementById('menuGrid');
  if (!grid || grid.children.length === 0 || grid.querySelector('.empty-state')) {
    showToast('No hay platos para descargar', 'warning');
    var btn = document.getElementById('downloadMenuBtn');
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-image"></i> Descargar Menú como Imagen'; }
    return;
  }

  var originalOverflow = grid.style.overflow;
  var originalHeight = grid.style.height;
  grid.style.overflow = 'visible';
  grid.style.height = 'auto';

  var wrapper = document.createElement('div');
  wrapper.style.cssText = 'padding:40px;background:var(--color-bg,#0f0f0f);font-family:Inter,sans-serif;width:800px';
  wrapper.style.setProperty('background', '#0f0f0f', 'important');

  var header = document.createElement('div');
  header.style.cssText = 'text-align:center;margin-bottom:32px';
  header.innerHTML = '<div style="font-family:Playfair Display,Georgia,serif;font-size:2rem;color:#d4a44a;margin-bottom:4px">Piedra <span style="color:#f5f5f0">&amp;</span> Carbón</div>' +
    '<div style="font-size:0.75rem;color:#999;letter-spacing:3px;text-transform:uppercase">Menú</div>' +
    '<div style="font-size:0.75rem;color:#666;margin-top:4px">' + new Date().toLocaleDateString('es-AR') + '</div>';
  wrapper.appendChild(header);

  var categories = getCategories();
  categories.forEach(function (cat) {
    var items = menuData.filter(function (d) { return d.category === cat; });
    if (items.length === 0) return;

    var catName = document.createElement('div');
    catName.style.cssText = 'font-size:0.7rem;letter-spacing:2px;color:#d4a44a;text-transform:uppercase;font-weight:600;margin:20px 0 8px;padding-bottom:4px;border-bottom:1px solid #2a2a2a';
    catName.textContent = cat;
    wrapper.appendChild(catName);

    items.forEach(function (dish) {
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:6px 0';
      var left = document.createElement('div');
      left.style.cssText = 'flex:1';
      var name = document.createElement('div');
      name.style.cssText = 'font-size:0.95rem;font-weight:600;color:#f5f5f0;font-family:Playfair Display,Georgia,serif';
      name.textContent = dish.name;
      left.appendChild(name);
      var desc = document.createElement('div');
      desc.style.cssText = 'font-size:0.78rem;color:#999;margin-top:2px';
      desc.textContent = dish.description.substring(0, 80) + (dish.description.length > 80 ? '...' : '');
      left.appendChild(desc);
      row.appendChild(left);
      var price = document.createElement('div');
      price.style.cssText = 'font-size:1.1rem;font-weight:700;color:#d4a44a;font-family:Playfair Display,Georgia,serif;margin-left:16px;white-space:nowrap';
      price.textContent = '$' + dish.price.toLocaleString('es-AR');
      row.appendChild(price);
      wrapper.appendChild(row);
    });
  });

  var footer = document.createElement('div');
  footer.style.cssText = 'text-align:center;margin-top:32px;font-size:0.75rem;color:#666';
  footer.textContent = 'Pedidos por WhatsApp + ' + getPhone() + ' | Telegram @' + getTelegramUser();
  wrapper.appendChild(footer);

  document.body.appendChild(wrapper);

  html2canvas(wrapper, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#0f0f0f',
    width: 800,
    windowWidth: 800
  }).then(function (canvas) {
    var link = document.createElement('a');
    link.download = 'menu_piedraycarbon.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    wrapper.remove();
    grid.style.overflow = originalOverflow;
    grid.style.height = originalHeight;
    var btn = document.getElementById('downloadMenuBtn');
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-image"></i> Descargar Menú como Imagen'; }
    showToast('Menú descargado como imagen', 'success');
  }).catch(function (err) {
    wrapper.remove();
    grid.style.overflow = originalOverflow;
    grid.style.height = originalHeight;
    var btn = document.getElementById('downloadMenuBtn');
    if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-image"></i> Descargar Menú como Imagen'; }
    showToast('Error al generar la imagen: ' + err.message, 'error');
  });
}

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
          saveMenu().then(function () {
            renderAdminTable();
            renderFilters();
            renderMenu();
            showToast('Menú importado correctamente (' + data.length + ' platos)', 'success');
          });
        }
      });
    } catch (err) {
      showToast('Error al leer el archivo JSON: ' + err.message, 'error');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
}
