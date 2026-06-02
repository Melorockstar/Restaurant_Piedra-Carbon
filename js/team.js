var TEAM_KEY = 'piedraycarbon_team';

var INITIAL_TEAM = [
  { id: 1, name: 'Carlos Rodríguez', role: 'Chef Ejecutivo &amp; Fundador', description: 'Más de 30 años de experiencia en parrillas argentinas. Su pasión por el fuego es el alma del restaurante.', image: '' },
  { id: 2, name: 'María Rodríguez', role: 'Gerente General', description: 'Hija de Carlos, dirige la operación diaria con mano firme y calidez familiar.', image: '' },
  { id: 3, name: 'Pedro Martínez', role: 'Chef de Partida', description: 'Especialista en pastas caseras y salsas. Sus ravioles son leyenda en el barrio.', image: '' },
  { id: 4, name: 'Laura Gómez', role: 'Sommelier', description: 'Selecciona personalmente cada etiqueta de nuestra bodega. Maridajes perfectos.', image: '' }
];

var teamData = [];
var teamNextId = 5;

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
