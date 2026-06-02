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
