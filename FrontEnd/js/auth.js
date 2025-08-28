// auth.js 🛡️ Gestion de l'authentification admin
document.addEventListener('DOMContentLoaded', () => {
    checkAdminMode();
  });
  
  function checkAdminMode() {
    const token = localStorage.getItem('token');
    if (!token) return; // Pas de token ? Pas de mode admin.
  
    // Affiche la bannière admin
    const adminBanner = document.getElementById('admin-banner');
    adminBanner.classList.remove('hidden');
  
    // Crée le bouton Modifier sous "Mes Projets"
    const portfolioTitle = document.querySelector('#portfolio h2');
  
    // Vérifie si le bouton n'existe pas déjà (évite les doublons)
    if (!document.querySelector('.btn-modifier')) {
      const btnModifier = document.createElement('button');
      btnModifier.classList.add('btn-modifier');
      btnModifier.textContent = 'Modifier';
      portfolioTitle.appendChild(btnModifier);
  
      // Ajoute l'événement ouverture de la modale ici ou dans modal.js
      btnModifier.addEventListener('click', () => {
        openModal();
      });
    }
  }
  