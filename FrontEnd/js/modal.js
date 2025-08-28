
// modal.js 🪟 Gestion de la modale admin

// Sélecteur principal (ce conteneur doit exister dans index.html)
const modalContainer = document.getElementById('modal-container');

// Fonction : ouvrir la modale
function openModal() {
  console.log('Ouverture de la modale'); // Debug check

  // Si déjà affichée, on sort
  if (!modalContainer.classList.contains('hidden')) return;

  // Injecte la structure de la modale
  modalContainer.innerHTML = `
    <div class="modal">
      <button class="modal-close">&times;</button>
      <div class="modal-content">
        <div class="gallery-view">
          <h2>Galerie photo</h2>
          <div class="photo-gallery">
            <!-- Tu pourras injecter les photos ici -->
          </div>
          <button class="btn-add-photo">Ajouter une photo</button>
        </div>

        <div class="add-photo-view hidden">
          <h2>Ajout photo</h2>
          <form class="add-photo-form">
            <input type="file" name="image" accept="image/*" required />
            <input type="text" name="title" placeholder="Titre" required />
            <select name="category" required>
              <!-- Options à remplir dynamiquement -->
            </select>
            <button type="submit">Valider</button>
          </form>
        </div>
      </div>
    </div>
  `;

  // Affiche la modale
  modalContainer.classList.remove('hidden');

  // Events : fermeture de la modale
  const closeButton = modalContainer.querySelector('.modal-close');
  closeButton.addEventListener('click', closeModal);

  modalContainer.addEventListener('click', (e) => {
    if (e.target === modalContainer) closeModal();
  });

  // Event : passage à l'ajout de photo
  const btnAddPhoto = modalContainer.querySelector('.btn-add-photo');
  btnAddPhoto.addEventListener('click', () => {
    const galleryView = modalContainer.querySelector('.gallery-view');
    const addPhotoView = modalContainer.querySelector('.add-photo-view');

    galleryView.classList.add('hidden');
    addPhotoView.classList.remove('hidden');
  });

  // (optionnel) Gestion du formulaire submit ici si besoin
}

// Fonction : fermer la modale
function closeModal() {
  console.log('Fermeture de la modale'); // Debug check
  modalContainer.classList.add('hidden');
  modalContainer.innerHTML = ''; // Clean up le contenu pour éviter les doublons
}
