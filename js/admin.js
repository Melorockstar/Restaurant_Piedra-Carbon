function setupAdmin() {
  var loginBtn = document.getElementById('adminLoginBtn');
  var passInput = document.getElementById('adminPass');

  loginBtn.addEventListener('click', function () {
    apiFetch('POST', '/api/auth/login', { password: passInput.value }).then(function (res) {
      setToken(res.token);
      showAdminPanel();
    }).catch(function () {
      if (passInput.value === getStoredPassword()) {
        showToast('Servidor no disponible — los cambios se guardarán solo localmente', 'warning', 5000);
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

    apiFetch('POST', '/api/auth/change-password', { current: current, new: newPass }).then(function () {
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
