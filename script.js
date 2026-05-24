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
const CONFIG_KEY = 'piedraycarbon_config';
const AUTH_KEY = 'piedraycarbon_auth';
const DEFAULT_PASSWORD = 'admin123';

const DEFAULT_CONFIG = {
  phone: '1234567890',
  telegramUser: 'piedraycarbon',
  phoneDisplay: '+1 (234) 567-890',
  address: 'Av. Principal 1234, Ciudad',
  mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168878894476!2d-58.38375908477044!3d-34.603738880459535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5edb%3A0x11bead4e234e558b!2sObelisco!5e0!3m2!1ses!2sar!4v1'
};

let CONFIG = {};

let menuData = [];
let currentCategory = 'all';
let currentSort = 'default';
let searchQuery = '';
let nextId = 26;
let editingId = null;

// ========== API ==========

var API_BASE = window.location.origin;

function getToken() { return localStorage.getItem('piedraycarbon_token'); }
function setToken(t) { if (t) localStorage.setItem('piedraycarbon_token', t); else localStorage.removeItem('piedraycarbon_token'); }

function apiFetch(method, path, body) {
  var opts = {
    method: method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);
  var token = getToken();
  if (token) opts.headers['Authorization'] = 'Bearer ' + token;
  return fetch(API_BASE + path, opts).then(function (r) {
    if (!r.ok) return Promise.reject(new Error(r.status));
    return r.json();
  });
}

// ========== INDEXED DB ==========

function idbOpen() {
  return new Promise(function (resolve, reject) {
    var req = indexedDB.open('piedraycarbon', 1);
    req.onupgradeneeded = function (e) {
      var db = e.target.result;
      if (!db.objectStoreNames.contains('gallery')) db.createObjectStore('gallery');
      if (!db.objectStoreNames.contains('team')) db.createObjectStore('team');
    };
    req.onsuccess = function (e) { resolve(e.target.result); };
    req.onerror = function () { reject(req.error); };
  });
}

function idbGet(storeName) {
  return idbOpen().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readonly');
      var req = tx.objectStore(storeName).get('data');
      req.onsuccess = function () { resolve(req.result); db.close(); };
      req.onerror = function () { reject(req.error); db.close(); };
    });
  });
}

function idbPut(storeName, data) {
  return idbOpen().then(function (db) {
    return new Promise(function (resolve, reject) {
      var tx = db.transaction(storeName, 'readwrite');
      var req = tx.objectStore(storeName).put(data, 'data');
      req.onsuccess = function () { resolve(); db.close(); };
      req.onerror = function () { reject(req.error); db.close(); };
    });
  });
}

// ========== GALLERY ==========

const GALLERY_KEY = 'piedraycarbon_gallery';

const INITIAL_GALLERY = [
  { id: 1, title: 'Nuestro Salón', image: '' },
  { id: 2, title: 'Parrilla', image: '' },
  { id: 3, title: 'Platos Especiales', image: '' },
  { id: 4, title: 'Nuestro Equipo', image: '' },
  { id: 5, title: 'Eventos', image: '' },
  { id: 6, title: 'Postres', image: '' }
];

let galleryData = [];
let galleryNextId = 7;

function loadGallery() {
  return apiFetch('GET', '/api/gallery').then(function (data) {
    if (data && Array.isArray(data) && data.length > 0) {
      galleryData = data;
      var maxId = galleryData.reduce(function (m, d) { return Math.max(m, d.id || 0); }, 0);
      galleryNextId = maxId + 1;
      return saveGallery();
    }
    throw new Error('invalid');
  }).catch(function () {
    return idbGet('gallery').then(function (data) {
      if (data && Array.isArray(data) && data.length > 0) {
        galleryData = data;
      } else {
        var stored = localStorage.getItem(GALLERY_KEY);
        if (stored) {
          try {
            var parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
              galleryData = parsed;
              localStorage.removeItem(GALLERY_KEY);
              return saveGallery();
            }
          } catch (e) {}
        }
        galleryData = JSON.parse(JSON.stringify(INITIAL_GALLERY));
      }
      var maxId = galleryData.reduce(function (m, d) { return Math.max(m, d.id || 0); }, 0);
      galleryNextId = maxId + 1;
      return saveGallery();
    });
  });
}

function saveGallery() {
  return idbPut('gallery', galleryData).then(function () {
    if (getToken()) {
      return apiFetch('PUT', '/api/gallery', galleryData).catch(function () {});
    }
  }).catch(function () {
    showToast('Error al guardar la galería', 'error', 5000);
  });
}

function renderGallery() {
  var grid = document.getElementById('galeriaGrid');
  if (!grid) return;
  grid.innerHTML = galleryData.map(function (item) {
    if (item.image) {
      return '<div class="galeria-item" style="overflow:hidden;position:relative">' +
        '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover" />' +
        '<span style="position:absolute;bottom:12px;left:12px;background:rgba(0,0,0,0.6);padding:4px 12px;border-radius:100px;font-size:0.82rem">' + escapeHtml(item.title) + '</span>' +
        '</div>';
    }
    return '<div class="galeria-item" style="background:linear-gradient(135deg,#2a1a14,#1a1410)">' +
      '<i class="fas fa-image"></i><span>' + escapeHtml(item.title) + '</span></div>';
  }).join('');
}

// ========== TEAM ==========

const TEAM_KEY = 'piedraycarbon_team';

const INITIAL_TEAM = [
  { id: 1, name: 'Carlos Rodríguez', role: 'Chef Ejecutivo &amp; Fundador', description: 'Más de 30 años de experiencia en parrillas argentinas. Su pasión por el fuego es el alma del restaurante.', image: '' },
  { id: 2, name: 'María Rodríguez', role: 'Gerente General', description: 'Hija de Carlos, dirige la operación diaria con mano firme y calidez familiar.', image: '' },
  { id: 3, name: 'Pedro Martínez', role: 'Chef de Partida', description: 'Especialista en pastas caseras y salsas. Sus ravioles son leyenda en el barrio.', image: '' },
  { id: 4, name: 'Laura Gómez', role: 'Sommelier', description: 'Selecciona personalmente cada etiqueta de nuestra bodega. Maridajes perfectos.', image: '' }
];

let teamData = [];
let teamNextId = 5;

function loadTeam() {
  return apiFetch('GET', '/api/team').then(function (data) {
    if (data && Array.isArray(data) && data.length > 0) {
      teamData = data;
      var maxId = teamData.reduce(function (m, d) { return Math.max(m, d.id || 0); }, 0);
      teamNextId = maxId + 1;
      return saveTeam();
    }
    throw new Error('invalid');
  }).catch(function () {
    return idbGet('team').then(function (data) {
      if (data && Array.isArray(data) && data.length > 0) {
        teamData = data;
      } else {
        var stored = localStorage.getItem(TEAM_KEY);
        if (stored) {
          try {
            var parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
              teamData = parsed;
              localStorage.removeItem(TEAM_KEY);
              return saveTeam();
            }
          } catch (e) {}
        }
        teamData = JSON.parse(JSON.stringify(INITIAL_TEAM));
      }
      var maxId = teamData.reduce(function (m, d) { return Math.max(m, d.id || 0); }, 0);
      teamNextId = maxId + 1;
      return saveTeam();
    });
  });
}

function saveTeam() {
  return idbPut('team', teamData).then(function () {
    if (getToken()) {
      return apiFetch('PUT', '/api/team', teamData).catch(function () {});
    }
  }).catch(function () {
    showToast('Error al guardar el equipo', 'error', 5000);
  });
}

function renderTeam() {
  var grid = document.getElementById('teamGrid');
  if (!grid) return;
  grid.innerHTML = teamData.map(function (m) {
    var avatarHtml = m.image
      ? '<img src="' + escapeHtml(m.image) + '" alt="' + escapeHtml(m.name) + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%" />'
      : '<i class="fas fa-user"></i>';
    return '<div class="equipo-card">' +
      '<div class="equipo-avatar">' + avatarHtml + '</div>' +
      '<h3>' + escapeHtml(m.name) + '</h3>' +
      '<span class="equipo-rol">' + m.role + '</span>' +
      '<p>' + escapeHtml(m.description) + '</p></div>';
  }).join('');
}

// ========== FILE TO BASE64 ==========

function fileToBase64(file) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onload = function () { resolve(reader.result); };
    reader.onerror = function () { reject(new Error('Error al leer el archivo')); };
    reader.readAsDataURL(file);
  });
}

function compressImage(dataUrl, maxW) {
  maxW = maxW || 800;
  return new Promise(function (resolve) {
    var img = new Image();
    img.onload = function () {
      var w = img.width, h = img.height;
      if (w <= maxW) { resolve(dataUrl); return; }
      var ratio = maxW / w;
      var c = document.createElement('canvas');
      c.width = maxW;
      c.height = h * ratio;
      var ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/jpeg', 0.7));
    };
    img.onerror = function () { resolve(dataUrl); };
    img.src = dataUrl;
  });
}

// ========== DATA PERSISTENCE ==========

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

// ========== CONFIG ==========

function loadConfig() {
  return apiFetch('GET', '/api/config').then(function (data) {
    if (data && data.phone) {
      CONFIG = data;
      localStorage.setItem(CONFIG_KEY, JSON.stringify(data));
      return;
    }
    throw new Error('invalid');
  }).catch(function () {
    const stored = localStorage.getItem(CONFIG_KEY);
    if (stored) {
      try {
        CONFIG = JSON.parse(stored);
        return;
      } catch (e) {}
    }
    CONFIG = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    return saveConfig();
  });
}

function saveConfig() {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(CONFIG));
  if (getToken()) {
    return apiFetch('PUT', '/api/config', CONFIG).catch(function () {});
  }
  return Promise.resolve();
}

function getPhone() { return CONFIG.phone || DEFAULT_CONFIG.phone; }

function getTelegramUser() { return CONFIG.telegramUser || DEFAULT_CONFIG.telegramUser; }

function applyConfig() {
  var phone = getPhone();
  var tg = getTelegramUser();

  var heroWA = document.getElementById('heroWhatsApp');
  if (heroWA) heroWA.href = 'https://wa.me/' + phone;

  var contactPhone = document.getElementById('contactPhone');
  if (contactPhone) {
    contactPhone.href = 'tel:' + phone;
    contactPhone.textContent = CONFIG.phoneDisplay || DEFAULT_CONFIG.phoneDisplay;
  }

  var contactWA = document.getElementById('contactWhatsApp');
  if (contactWA) {
    contactWA.href = 'https://wa.me/' + phone;
    contactWA.textContent = CONFIG.phoneDisplay || DEFAULT_CONFIG.phoneDisplay;
  }

  var contactTG = document.getElementById('contactTelegram');
  if (contactTG) {
    contactTG.href = 'https://t.me/' + tg;
    contactTG.textContent = '@' + tg;
  }

  var contactAddr = document.getElementById('contactAddress');
  if (contactAddr) {
    contactAddr.textContent = CONFIG.address || DEFAULT_CONFIG.address;
  }

  var contactMap = document.getElementById('contactMap');
  if (contactMap) {
    contactMap.src = CONFIG.mapsUrl || DEFAULT_CONFIG.mapsUrl;
  }

  if (typeof renderMenu === 'function') renderMenu();
}

// ========== GLOBAL ERROR HANDLER ==========

window.addEventListener('error', function (e) {
  console.error('Error capturado:', e.message);
  showToast('Ocurrió un error inesperado. La aplicación continúa funcionando.', 'error', 5000);
  return false;
});

window.addEventListener('unhandledrejection', function (e) {
  console.error('Promesa rechazada:', e.reason);
  return false;
});

// ========== DATA INTEGRITY VALIDATION ==========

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

// ========== AUTH ==========

function getStoredPassword() {
  return localStorage.getItem(AUTH_KEY) || DEFAULT_PASSWORD;
}

function setStoredPassword(pass) {
  localStorage.setItem(AUTH_KEY, pass);
}

function clearPassFields() {
  document.getElementById('settingsCurrentPass').value = '';
  document.getElementById('settingsNewPass').value = '';
  document.getElementById('settingsConfirmPass').value = '';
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
    }, 150);
  });
}

// ========== MODAL ==========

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

// ========== ADMIN ==========

function setupAdmin() {
  var loginBtn = document.getElementById('adminLoginBtn');
  var passInput = document.getElementById('adminPass');

  loginBtn.addEventListener('click', function () {
    apiFetch('POST', '/api/auth/login', { password: passInput.value }).then(function (res) {
      setToken(res.token);
      showAdminPanel();
    }).catch(function () {
      if (passInput.value === getStoredPassword()) {
        showAdminPanel();
      } else {
        showToast('Contraseña incorrecta', 'error');
        passInput.value = '';
        passInput.focus();
      }
    });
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
        resetMenu().then(function () {
          renderAdminTable();
          renderFilters();
          renderMenu();
          showToast('Menú restaurado a valores iniciales', 'success');
        });
      }
    });
  });

  document.getElementById('adminExportBtn').addEventListener('click', exportJSON);
  document.getElementById('adminImportBtn').addEventListener('click', function () {
    document.getElementById('importFileInput').click();
  });
  document.getElementById('importFileInput').addEventListener('change', importJSON);

  document.getElementById('adminLogoutBtn').addEventListener('click', function () {
    setToken(null);
    document.getElementById('adminLogin').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('adminPass').value = '';
    showToast('Sesión cerrada', 'warning');
  });

  setupAdminTabs();
  setupSettingsForm();
  setupAdminGallery();
  setupAdminTeam();
}

function showAdminPanel() {
  document.getElementById('adminLogin').style.display = 'none';
  document.getElementById('adminPanel').style.display = 'block';
  renderAdminTable();
  showToast('Sesión iniciada', 'success');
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
          saveMenu().then(function () {
            renderAdminTable();
            renderFilters();
            renderMenu();
            showToast('"' + dish.name + '" eliminado', 'error');
          });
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
    '<div class="form-group">' +
    '<label>O subir archivo</label>' +
    '<input type="file" id="formFileUpload" accept="image/*" />' +
    '<div class="upload-preview" id="formImagePreview"><div class="upload-preview-placeholder">Vista previa</div></div>' +
    '</div>' +
    '<div class="form-actions">' +
    '<button class="btn btn-primary" id="formSaveBtn">' + (isEdit ? 'Guardar Cambios' : 'Agregar Plato') + '</button>' +
    '<button class="btn btn-outline admin-form-close">Cancelar</button>' +
    '</div></div>';

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  document.getElementById('formSaveBtn').addEventListener('click', function () {
    saveAdminForm(id);
  });

  var fileInput = document.getElementById('formFileUpload');
  var urlInput = document.getElementById('formImage');
  var preview = document.getElementById('formImagePreview');

  if (dish && dish.image && dish.image.indexOf('data:') === 0) {
    preview.classList.add('has-image');
    preview.innerHTML = '<img src="' + escapeHtml(dish.image) + '" alt="Preview" />';
  }

  fileInput.addEventListener('change', function () {
    if (fileInput.files && fileInput.files[0]) {
      fileToBase64(fileInput.files[0]).then(function (dataUrl) {
        return compressImage(dataUrl);
      }).then(function (compressed) {
        urlInput.value = compressed;
        preview.classList.add('has-image');
        preview.innerHTML = '<img src="' + compressed + '" alt="Preview" />';
      });
    }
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
    }
  } else {
    menuData.push({
      id: nextId++,
      name: name,
      category: category,
      description: desc,
      ingredients: ingredients,
      price: price,
      image: image || 'images/' + name.toLowerCase().replace(/\s+/g, '_') + '.svg'
    });
  }
  saveMenu().then(function () {
    closeAdminForm();
    renderAdminTable();
    renderFilters();
    renderMenu();
    showToast('"' + name + '" ' + (id ? 'actualizado' : 'agregado al menú'), 'success');
  });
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

// ========== DOWNLOAD MENU AS IMAGE ==========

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

// ========== ADMIN TABS & SETTINGS ==========

function setupAdminTabs() {
  var tabs = document.querySelectorAll('.admin-tab');
  var tabIds = { menu: 'adminTabMenu', gallery: 'adminTabGallery', team: 'adminTabTeam', settings: 'adminTabSettings' };
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var target = tab.dataset.tab;
      Object.keys(tabIds).forEach(function (k) {
        var el = document.getElementById(tabIds[k]);
        if (el) el.style.display = k === target ? 'block' : 'none';
      });
      if (target === 'settings') populateSettingsForm();
      if (target === 'gallery') renderAdminGalleryList();
      if (target === 'team') renderAdminTeamList();
    });
  });
}

function populateSettingsForm() {
  document.getElementById('settingsPhone').value = CONFIG.phone || '';
  document.getElementById('settingsTelegram').value = CONFIG.telegramUser || '';
  document.getElementById('settingsPhoneDisplay').value = CONFIG.phoneDisplay || '';
  document.getElementById('settingsAddress').value = CONFIG.address || '';
  document.getElementById('settingsMapsUrl').value = CONFIG.mapsUrl || '';
}

function setupSettingsForm() {
  document.getElementById('settingsSaveBtn').addEventListener('click', function () {
    var phone = document.getElementById('settingsPhone').value.trim();
    var tg = document.getElementById('settingsTelegram').value.trim();
    var phoneDisp = document.getElementById('settingsPhoneDisplay').value.trim();
    var addr = document.getElementById('settingsAddress').value.trim();
    var maps = document.getElementById('settingsMapsUrl').value.trim();

    if (!phone) { showToast('El número de WhatsApp es obligatorio', 'error'); return; }
    if (!tg) { showToast('El usuario de Telegram es obligatorio', 'error'); return; }

    CONFIG.phone = phone;
    CONFIG.telegramUser = tg;
    CONFIG.phoneDisplay = phoneDisp || phone;
    CONFIG.address = addr || DEFAULT_CONFIG.address;
    CONFIG.mapsUrl = maps || DEFAULT_CONFIG.mapsUrl;

    saveConfig().then(function () {
      applyConfig();
      showToast('Configuración guardada correctamente', 'success');
    });
  });

  document.getElementById('settingsChangePassBtn').addEventListener('click', function () {
    var current = document.getElementById('settingsCurrentPass').value;
    var newPass = document.getElementById('settingsNewPass').value;
    var confirm = document.getElementById('settingsConfirmPass').value;

    if (!current) { showToast('Ingrese la contraseña actual', 'error'); return; }
    if (!newPass) { showToast('Ingrese la nueva contraseña', 'error'); return; }
    if (newPass.length < 6) { showToast('La nueva contraseña debe tener al menos 6 caracteres', 'error'); return; }
    if (newPass !== confirm) { showToast('Las contraseñas no coinciden', 'error'); return; }

    apiFetch('POST', '/api/auth/change-password', { currentPassword: current, newPassword: newPass }).then(function () {
      setStoredPassword(newPass);
      clearPassFields();
      showToast('Contraseña cambiada correctamente', 'success');
    }).catch(function () {
      if (current !== getStoredPassword()) { showToast('La contraseña actual es incorrecta', 'error'); return; }
      setStoredPassword(newPass);
      clearPassFields();
      showToast('Contraseña cambiada correctamente (solo local)', 'success');
    });
  });
}

// ========== ADMIN GALLERY ==========

function setupAdminGallery() {
  document.getElementById('galleryAddBtn').addEventListener('click', function () {
    editGalleryItem(null);
  });
}

function renderAdminGalleryList() {
  var container = document.getElementById('adminGalleryList');
  container.innerHTML = galleryData.map(function (item) {
    var thumb = item.image
      ? '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" />'
      : '<i class="fas fa-image"></i>';
    return '<div class="admin-media-item">' +
      '<div class="admin-media-thumb">' + thumb + '</div>' +
      '<div class="admin-media-info">' +
      '<h4>' + escapeHtml(item.title) + '</h4>' +
      '<span class="media-sub">' + (item.image ? 'Con imagen' : 'Sin imagen') + '</span>' +
      '</div>' +
      '<div class="admin-media-actions">' +
      '<button class="btn btn-outline btn-sm gallery-edit" data-id="' + item.id + '"><i class="fas fa-edit"></i></button>' +
      '<button class="btn btn-danger btn-sm gallery-delete" data-id="' + item.id + '"><i class="fas fa-trash"></i></button>' +
      '</div></div>';
  }).join('');

  container.querySelectorAll('.gallery-edit').forEach(function (btn) {
    btn.addEventListener('click', function () {
      editGalleryItem(parseInt(btn.dataset.id));
    });
  });

  container.querySelectorAll('.gallery-delete').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = parseInt(btn.dataset.id);
      var item = galleryData.find(function (d) { return d.id === id; });
      if (!item) return;
      showConfirm('Eliminar Imagen', '¿Eliminar "' + item.title + '" de la galería?').then(function (ok) {
        if (!ok) return;
        galleryData = galleryData.filter(function (d) { return d.id !== id; });
        saveGallery().then(function () {
          renderAdminGalleryList();
          renderGallery();
          showToast('"' + item.title + '" eliminado de la galería', 'error');
        });
      });
    });
  });
}

function editGalleryItem(id) {
  var item = id ? galleryData.find(function (d) { return d.id === id; }) : null;
  var modal = document.getElementById('adminFormModal');
  var body = document.getElementById('adminFormBody');

  body.innerHTML =
    '<div class="admin-form">' +
    '<h2>' + (item ? 'Editar Imagen' : 'Agregar Imagen') + '</h2>' +
    '<div class="form-group"><label>Título</label><input type="text" id="galleryFormTitle" value="' + (item ? escapeHtml(item.title) : '') + '" /></div>' +
    '<div class="form-group">' +
    '<label>URL de imagen (opcional)</label>' +
    '<input type="text" id="galleryFormUrl" value="' + (item ? escapeHtml(item.image) : '') + '" placeholder="https://..." />' +
    '</div>' +
    '<div class="form-group">' +
    '<label>O subir archivo</label>' +
    '<input type="file" id="galleryFormFile" accept="image/*" />' +
    '<div class="upload-preview" id="galleryFormPreview"><div class="upload-preview-placeholder">Vista previa</div></div>' +
    '</div>' +
    '<div class="form-actions">' +
    '<button class="btn btn-primary" id="galleryFormSaveBtn">' + (item ? 'Guardar Cambios' : 'Agregar') + '</button>' +
    '<button class="btn btn-outline admin-form-close">Cancelar</button>' +
    '</div></div>';

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  var fileInput = document.getElementById('galleryFormFile');
  var urlInput = document.getElementById('galleryFormUrl');
  var preview = document.getElementById('galleryFormPreview');

  if (item && item.image) {
    preview.classList.add('has-image');
    preview.innerHTML = '<img src="' + escapeHtml(item.image) + '" alt="Preview" />';
  }

  fileInput.addEventListener('change', function () {
    if (fileInput.files && fileInput.files[0]) {
      fileToBase64(fileInput.files[0]).then(function (dataUrl) {
        return compressImage(dataUrl);
      }).then(function (compressed) {
        urlInput.value = compressed;
        preview.classList.add('has-image');
        preview.innerHTML = '<img src="' + compressed + '" alt="Preview" />';
      });
    }
  });

  document.getElementById('galleryFormSaveBtn').addEventListener('click', function () {
    var title = document.getElementById('galleryFormTitle').value.trim();
    var image = document.getElementById('galleryFormUrl').value.trim();
    if (!title) { showToast('El título es obligatorio', 'error'); return; }

    if (item) {
      item.title = title;
      if (image) item.image = image;
      saveGallery().then(function () {
        showToast('"' + title + '" actualizado', 'success');
        closeAdminForm();
        renderAdminGalleryList();
        renderGallery();
      });
    } else {
      galleryData.push({ id: galleryNextId++, title: title, image: image || '' });
      saveGallery().then(function () {
        showToast('"' + title + '" agregado a la galería', 'success');
        closeAdminForm();
        renderAdminGalleryList();
        renderGallery();
      });
    }
  });

  modal.querySelectorAll('.admin-form-close').forEach(function (b) { b.addEventListener('click', closeAdminForm); });
  modal.querySelector('.modal-backdrop').addEventListener('click', closeAdminForm);
}

// ========== ADMIN TEAM ==========

function setupAdminTeam() {
  document.getElementById('teamAddBtn').addEventListener('click', function () {
    editTeamMember(null);
  });
}

function renderAdminTeamList() {
  var container = document.getElementById('adminTeamList');
  container.innerHTML = teamData.map(function (m) {
    var thumb = m.image
      ? '<img src="' + escapeHtml(m.image) + '" alt="' + escapeHtml(m.name) + '" />'
      : '<i class="fas fa-user"></i>';
    return '<div class="admin-media-item">' +
      '<div class="admin-media-thumb team-avatar">' + thumb + '</div>' +
      '<div class="admin-media-info">' +
      '<h4>' + escapeHtml(m.name) + '</h4>' +
      '<span class="media-sub">' + m.role + '</span>' +
      '<div class="media-desc">' + escapeHtml(m.description) + '</div>' +
      '</div>' +
      '<div class="admin-media-actions">' +
      '<button class="btn btn-outline btn-sm team-edit" data-id="' + m.id + '"><i class="fas fa-edit"></i></button>' +
      '<button class="btn btn-danger btn-sm team-delete" data-id="' + m.id + '"><i class="fas fa-trash"></i></button>' +
      '</div></div>';
  }).join('');

  container.querySelectorAll('.team-edit').forEach(function (btn) {
    btn.addEventListener('click', function () {
      editTeamMember(parseInt(btn.dataset.id));
    });
  });

  container.querySelectorAll('.team-delete').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = parseInt(btn.dataset.id);
      var m = teamData.find(function (d) { return d.id === id; });
      if (!m) return;
      showConfirm('Eliminar Miembro', '¿Eliminar a "' + m.name + '" del equipo?').then(function (ok) {
        if (!ok) return;
        teamData = teamData.filter(function (d) { return d.id !== id; });
        saveTeam().then(function () {
          renderAdminTeamList();
          renderTeam();
          showToast('"' + m.name + '" eliminado del equipo', 'error');
        });
      });
    });
  });
}

function editTeamMember(id) {
  var m = id ? teamData.find(function (d) { return d.id === id; }) : null;
  var modal = document.getElementById('adminFormModal');
  var body = document.getElementById('adminFormBody');
  var roleVal = m ? m.role : '';

  body.innerHTML =
    '<div class="admin-form">' +
    '<h2>' + (m ? 'Editar Miembro' : 'Agregar Miembro') + '</h2>' +
    '<div class="form-group"><label>Nombre</label><input type="text" id="teamFormName" value="' + (m ? escapeHtml(m.name) : '') + '" /></div>' +
    '<div class="form-group"><label>Rol / Cargo</label><input type="text" id="teamFormRole" value="' + escapeHtml(roleVal) + '" placeholder="Ej: Chef Ejecutivo" /></div>' +
    '<div class="form-group"><label>Descripción</label><textarea id="teamFormDesc" rows="3">' + (m ? escapeHtml(m.description) : '') + '</textarea></div>' +
    '<div class="form-group">' +
    '<label>URL de foto (opcional)</label>' +
    '<input type="text" id="teamFormUrl" value="' + (m ? escapeHtml(m.image) : '') + '" placeholder="https://..." />' +
    '</div>' +
    '<div class="form-group">' +
    '<label>O subir archivo</label>' +
    '<input type="file" id="teamFormFile" accept="image/*" />' +
    '<div class="upload-preview" id="teamFormPreview"><div class="upload-preview-placeholder">Vista previa</div></div>' +
    '</div>' +
    '<div class="form-actions">' +
    '<button class="btn btn-primary" id="teamFormSaveBtn">' + (m ? 'Guardar Cambios' : 'Agregar') + '</button>' +
    '<button class="btn btn-outline admin-form-close">Cancelar</button>' +
    '</div></div>';

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  var fileInput = document.getElementById('teamFormFile');
  var urlInput = document.getElementById('teamFormUrl');
  var preview = document.getElementById('teamFormPreview');

  if (m && m.image) {
    preview.classList.add('has-image');
    preview.innerHTML = '<img src="' + escapeHtml(m.image) + '" alt="Preview" />';
  }

  fileInput.addEventListener('change', function () {
    if (fileInput.files && fileInput.files[0]) {
      fileToBase64(fileInput.files[0]).then(function (dataUrl) {
        return compressImage(dataUrl);
      }).then(function (compressed) {
        urlInput.value = compressed;
        preview.classList.add('has-image');
        preview.innerHTML = '<img src="' + compressed + '" alt="Preview" />';
      });
    }
  });

  document.getElementById('teamFormSaveBtn').addEventListener('click', function () {
    var name = document.getElementById('teamFormName').value.trim();
    var role = document.getElementById('teamFormRole').value.trim();
    var desc = document.getElementById('teamFormDesc').value.trim();
    var image = document.getElementById('teamFormUrl').value.trim();

    if (!name) { showToast('El nombre es obligatorio', 'error'); return; }
    if (!role) { showToast('El rol es obligatorio', 'error'); return; }
    if (!desc) { showToast('La descripción es obligatoria', 'error'); return; }

    if (m) {
      m.name = name;
      m.role = role;
      m.description = desc;
      if (image) m.image = image;
      saveTeam().then(function () {
        showToast('"' + name + '" actualizado', 'success');
        closeAdminForm();
        renderAdminTeamList();
        renderTeam();
      });
    } else {
      teamData.push({ id: teamNextId++, name: name, role: role, description: desc, image: image || '' });
      saveTeam().then(function () {
        showToast('"' + name + '" agregado al equipo', 'success');
        closeAdminForm();
        renderAdminTeamList();
        renderTeam();
      });
    }
  });

  modal.querySelectorAll('.admin-form-close').forEach(function (b) { b.addEventListener('click', closeAdminForm); });
  modal.querySelector('.modal-backdrop').addEventListener('click', closeAdminForm);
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
  Promise.all([loadConfig(), loadMenu(), loadGallery(), loadTeam()]).then(function () {
    applyConfig();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        console.log('SW registrado:', reg.scope);
      }).catch(function (err) {
        console.warn('SW error:', err);
      });
    }
    document.getElementById('themeToggle').addEventListener('click', function () {
      toggleTheme();
      showToast('Tema cambiado a ' + (document.documentElement.getAttribute('data-theme') === 'dark' ? 'oscuro' : 'claro'), 'success', 2000);
    });
    renderGallery();
    renderTeam();
    renderFilters();
    renderSort();
    renderSearch();
    renderMenu();
    setupModal();
    setupAdmin();
    setupDownloadMenu();
    setupMobileNav();
  });
});
