// todo.js - Mini-projet 3 : liste de tâches (sauvegardée avec localStorage)

const formTodo = document.getElementById('form-todo');
const champ = document.getElementById('nouvelle-tache');
const erreur = document.getElementById('erreur-tache');
const liste = document.getElementById('liste-taches');
const compteur = document.getElementById('compteur');

// Chaque tâche est un objet : { texte: "...", fait: true/false }
let taches = [];

// On recharge les tâches enregistrées (si elles existent)
try {
  const enregistrees = JSON.parse(localStorage.getItem('taches'));
  if (Array.isArray(enregistrees)) taches = enregistrees;
} catch (e) {
  taches = [];
}

function sauvegarder() {
  try { localStorage.setItem('taches', JSON.stringify(taches)); } catch (e) { /* ignoré */ }
}

// Reconstruit toute la liste à l'écran à partir du tableau "taches"
function afficher() {
  liste.innerHTML = '';

  taches.forEach(function (tache, i) {
    const li = document.createElement('li');
    if (tache.fait) li.classList.add('fait');

    // Case à cocher : tâche terminée ou non
    const coche = document.createElement('input');
    coche.type = 'checkbox';
    coche.checked = tache.fait;
    coche.setAttribute('aria-label', 'Terminée : ' + tache.texte);
    coche.addEventListener('change', function () {
      taches[i].fait = coche.checked;
      sauvegarder();
      afficher();
    });

    // Texte : on utilise textContent (et non innerHTML) pour ne jamais exécuter de HTML tapé par l'utilisateur
    const texte = document.createElement('span');
    texte.textContent = tache.texte;

    // Bouton supprimer
    const supprimer = document.createElement('button');
    supprimer.type = 'button';
    supprimer.className = 'suppr';
    supprimer.textContent = '✕';
    supprimer.setAttribute('aria-label', 'Supprimer : ' + tache.texte);
    supprimer.addEventListener('click', function () {
      taches.splice(i, 1);   // retire 1 élément à la position i
      sauvegarder();
      afficher();
    });

    li.append(coche, texte, supprimer);
    liste.appendChild(li);
  });

  const restantes = taches.filter(function (t) { return !t.fait; }).length;
  compteur.textContent = taches.length === 0
    ? 'Aucune tâche pour le moment.'
    : restantes + ' tâche(s) restante(s) sur ' + taches.length;
}

// Ajout d'une tâche (bouton Ajouter ou touche Entrée)
formTodo.addEventListener('submit', function (evenement) {
  evenement.preventDefault();
  const texte = champ.value.trim();

  if (texte === '') {
    erreur.textContent = 'Écris une tâche avant de l\'ajouter.';
    return;
  }

  erreur.textContent = '';
  taches.push({ texte: texte, fait: false });
  champ.value = '';
  sauvegarder();
  afficher();
});

afficher();
