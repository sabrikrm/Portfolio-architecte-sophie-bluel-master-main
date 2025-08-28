// script.js 🗂️ Gestion de la galerie principale

// Sélecteurs DOM
const galleryContainer = document.querySelector('.gallery');
const filterContainer = document.querySelector('.filters');

// Tableau global des travaux
let works = [];

// 🟢 Fonction pour récupérer les works depuis l'API
async function fetchApiWorks() {
  try {
    const response = await fetch('http://localhost:5678/api/works');
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des travaux');
    }

    works = await response.json(); // Met à jour le tableau global
    console.log('Travaux récupérés:', works);

    workDisplay(); // Affiche directement après récupération

  } catch (error) {
    console.error('Erreur dans fetchApiWorks() :', error);
  }
}

// 🟢 Fonction pour afficher les works dans la galerie principale
function workDisplay() {
  galleryContainer.innerHTML = ''; // Vide la galerie avant d'afficher

  works.forEach(work => {
    const figure = document.createElement('figure');
    const img = document.createElement('img');
    img.src = work.imageUrl;
    img.alt = work.title;

    const caption = document.createElement('figcaption');
    caption.textContent = work.title;

    figure.appendChild(img);
    figure.appendChild(caption);
    galleryContainer.appendChild(figure);
  });
}

// 🟢 Fonction pour créer les filtres par catégorie
async function createCategoryFilters() {
  try {
    const response = await fetch('http://localhost:5678/api/categories');
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des catégories');
    }

    const categories = await response.json();

    // Ajoute le filtre "Tous"
    const allButton = document.createElement('button');
    allButton.textContent = 'Tous';
    allButton.classList.add('filter-btn', 'active');

    allButton.addEventListener('click', () => {
      workDisplay(); // Affiche tous les travaux
      setActiveFilter(allButton);
    });

    filterContainer.appendChild(allButton);

    categories.forEach(category => {
      const button = document.createElement('button');
      button.textContent = category.name;
      button.classList.add('filter-btn');

      button.addEventListener('click', () => {
        const filteredWorks = works.filter(work => work.category.id === category.id);
        galleryContainer.innerHTML = '';
        filteredWorks.forEach(work => {
          const figure = document.createElement('figure');
          const img = document.createElement('img');
          img.src = work.imageUrl;
          img.alt = work.title;

          const caption = document.createElement('figcaption');
          caption.textContent = work.title;

          figure.appendChild(img);
          figure.appendChild(caption);
          galleryContainer.appendChild(figure);
        });

        setActiveFilter(button);
      });

      filterContainer.appendChild(button);
    });

  } catch (error) {
    console.error('Erreur dans createCategoryFilters() :', error);
  }
}

// 🟢 Fonction pour gérer l'état actif des filtres
function setActiveFilter(activeButton) {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => button.classList.remove('active'));
  activeButton.classList.add('active');
}

// 🟢 Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
  fetchApiWorks();
  createCategoryFilters();
});
