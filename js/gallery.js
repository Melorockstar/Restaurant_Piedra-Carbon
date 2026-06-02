var GALLERY_KEY = 'piedraycarbon_gallery';

var INITIAL_GALLERY = [
  { id: 1, title: 'Nuestro Salón', image: '' },
  { id: 2, title: 'Parrilla', image: '' },
  { id: 3, title: 'Platos Especiales', image: '' },
  { id: 4, title: 'Nuestro Equipo', image: '' },
  { id: 5, title: 'Eventos', image: '' },
  { id: 6, title: 'Postres', image: '' }
];

var galleryData = [];
var galleryNextId = 7;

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
