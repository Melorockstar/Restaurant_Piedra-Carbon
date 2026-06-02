function escapeHtml(str) {
  var div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}

function showToast(message, type, duration) {
  type = type || 'success';
  duration = duration || 3000;
  var container = document.getElementById('toastContainer');
  var icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle' };
  var toast = document.createElement('div');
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

function showConfirm(title, message) {
  return new Promise(function (resolve) {
    var overlay = document.createElement('div');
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

window.addEventListener('error', function (e) {
  console.error('Error capturado:', e.message);
  showToast('Ocurrió un error inesperado. La aplicación continúa funcionando.', 'error', 5000);
  return false;
});

window.addEventListener('unhandledrejection', function (e) {
  console.error('Promesa rechazada:', e.reason);
  return false;
});
