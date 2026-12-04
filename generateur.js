// generateur.js - Mini-projet 2 : générateur de mot de passe sécurisé

const MAJUSCULES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MINUSCULES = 'abcdefghijklmnopqrstuvwxyz';
const CHIFFRES = '0123456789';
const SYMBOLES = '!@#$%^&*()-_=+[]{};:,.?';

const curseur = document.getElementById('longueur');
const affichageLongueur = document.getElementById('valeur-longueur');
const resultat = document.getElementById('resultat');
const message = document.getElementById('message-copie');

// Nombre aléatoire entre 0 et max-1.
// On utilise crypto.getRandomValues (aléatoire cryptographique) et non Math.random(),
// car Math.random() est prévisible : il ne convient pas pour la sécurité.
function aleatoire(max) {
  const tableau = new Uint32Array(1);
  crypto.getRandomValues(tableau);
  return tableau[0] % max;
}

function generer() {
  message.textContent = '';

  // On rassemble les jeux de caractères cochés
  const jeux = [];
  if (document.getElementById('maj').checked) jeux.push(MAJUSCULES);
  if (document.getElementById('min').checked) jeux.push(MINUSCULES);
  if (document.getElementById('chi').checked) jeux.push(CHIFFRES);
  if (document.getElementById('sym').checked) jeux.push(SYMBOLES);

  if (jeux.length === 0) {
    resultat.value = '';
    message.textContent = 'Choisis au moins un type de caractères.';
    return;
  }

  const longueur = Number(curseur.value);
  const tous = jeux.join('');
  const caracteres = [];

  // 1) Un caractère de chaque jeu choisi (pour être sûr d'avoir chaque type)
  jeux.forEach(function (jeu) {
    caracteres.push(jeu[aleatoire(jeu.length)]);
  });

  // 2) On complète jusqu'à la longueur demandée
  while (caracteres.length < longueur) {
    caracteres.push(tous[aleatoire(tous.length)]);
  }

  // 3) On mélange (algorithme de Fisher-Yates) pour que les premiers caractères ne soient pas prévisibles
  for (let i = caracteres.length - 1; i > 0; i--) {
    const j = aleatoire(i + 1);
    const temp = caracteres[i];
    caracteres[i] = caracteres[j];
    caracteres[j] = temp;
  }

  resultat.value = caracteres.join('');
}

// Copie le mot de passe dans le presse-papiers
function copier() {
  if (resultat.value === '') return;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(resultat.value).then(function () {
      message.textContent = 'Copié dans le presse-papiers !';
    }).catch(function () {
      resultat.select();
      message.textContent = 'Sélectionné : appuie sur Ctrl+C pour copier.';
    });
  } else {
    resultat.select();
    message.textContent = 'Sélectionné : appuie sur Ctrl+C pour copier.';
  }
}

curseur.addEventListener('input', function () {
  affichageLongueur.textContent = curseur.value;
});
document.getElementById('generer').addEventListener('click', generer);
document.getElementById('copier').addEventListener('click', copier);

generer();   // un premier mot de passe dès l'ouverture de la page
