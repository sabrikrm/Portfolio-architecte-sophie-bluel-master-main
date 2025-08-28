const loginForm = document.querySelector('.login-form');

loginForm.addEventListener('submit', async function(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const userData = { email, password };

  console.log('Tentative de connexion avec :', userData);

  try {
    const response = await fetch('http://localhost:5678/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });

    console.log('Réponse brute :', response);

    if (response.status === 200) {
      const data = await response.json();
      console.log('Connexion réussie, données reçues :', data);

      localStorage.setItem('token', data.token);
      localStorage.setItem('userId', data.userId);

      console.log('Token stocké. Redirection en cours...');
      window.location.assign("/FrontEnd/index.html");
    } 
    else if (response.status === 401) {
      displayError('Identifiants incorrects. Veuillez réessayer.');
    } 
    else if (response.status === 404) {
      displayError('Utilisateur non trouvé.');
    } 
    else {
      displayError('Erreur inattendue.');
    }

  } catch (error) {
    console.error('Erreur fetch :', error);
    displayError('Impossible de se connecter au serveur.');
  }
});

// Fonction d'affichage d'erreur
function displayError(message) {
  let errorDiv = document.querySelector('.error-message');
  
  if (!errorDiv) {
    errorDiv = document.createElement('div');
    errorDiv.classList.add('error-message');
    loginForm.appendChild(errorDiv);
  }

  errorDiv.textContent = message;
}

// Gestion Logout si token présent
const token = localStorage.getItem('token');
if (token) {
  const logout = document.querySelector("body > header > nav > ul > li:nth-child(3)");

  const logoutLink = document.createElement("a");
  logoutLink.href = "#";
  logoutLink.textContent = "Logout";

  logout.innerHTML = "";
  logout.appendChild(logoutLink);

  logoutLink.addEventListener("click", (event) => {
    event.preventDefault();
    removeToken();
    window.location.assign("index.html");
  });
}

function removeToken() {
  localStorage.removeItem('token');
  localStorage.removeItem('userId');
}
