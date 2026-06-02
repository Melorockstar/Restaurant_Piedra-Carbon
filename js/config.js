var THEME_KEY = 'piedraycarbon_theme';
var CONFIG_KEY = 'piedraycarbon_config';
var AUTH_KEY = 'piedraycarbon_auth';
var DEFAULT_PASSWORD = 'admin123';

var DEFAULT_CONFIG = {
  phone: '1234567890',
  telegramUser: 'piedraycarbon',
  phoneDisplay: '+1 (234) 567-890',
  address: 'Av. Principal 1234, Ciudad',
  mapsUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0168878894476!2d-58.38375908477044!3d-34.603738880459535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4aa9f0a6da5edb%3A0x11bead4e234e558b!2sObelisco!5e0!3m2!1ses!2sar!4v1'
};

var CONFIG = {};

function loadTheme() {
  var theme = localStorage.getItem(THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
  var current = document.documentElement.getAttribute('data-theme');
  var next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
}

function loadConfig() {
  return apiFetch('GET', '/api/config').then(function (data) {
    if (data && data.phone) {
      CONFIG = data;
      localStorage.setItem(CONFIG_KEY, JSON.stringify(data));
      return;
    }
    throw new Error('invalid');
  }).catch(function () {
    var stored = localStorage.getItem(CONFIG_KEY);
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

function getPhone() { return CONFIG.phone || DEFAULT_CONFIG.phone; }

function getTelegramUser() { return CONFIG.telegramUser || DEFAULT_CONFIG.telegramUser; }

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
