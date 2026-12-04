// verificateur.js - Mini-projet 1 : vérificateur de force d'un mot de passe

const champ = document.getElementById('mdp');
const caseAfficher = document.getElementById('afficher');
const barre = document.getElementById('force-niveau');
const texte = document.getElementById('force-texte');

// Quelques mots de passe très courants (à éviter absolument)
const courants = ['123456', '123456789', 'password', 'azerty', 'qwerty', 'motdepasse', 'admin', '000000', '111111'];

// Chaque critère : l'identifiant de sa ligne dans la page + une fonction qui teste le mot de passe
const criteres = [
  { id: 'c-longueur',   test: function (mdp) { return mdp.length >= 8; } },
  { id: 'c-minuscule',  test: function (mdp) { return /[a-z]/.test(mdp); } },
  { id: 'c-majuscule',  test: function (mdp) { return /[A-Z]/.test(mdp); } },
  { id: 'c-chiffre',    test: function (mdp) { return /[0-9]/.test(mdp); } },
  { id: 'c-symbole',    test: function (mdp) { return /[^A-Za-z0-9]/.test(mdp); } },
  { id: 'c-long12',     test: function (mdp) { return mdp.length >= 12; } }
];

const libelles = ['', 'Faible', 'Moyen', 'Fort', 'Très fort'];

// Analyse le mot de passe à chaque frappe
function analyser() {
  const mdp = champ.value;
  let score = 0;

  // On coche (classe "ok") chaque critère respecté et on compte les points
  criteres.forEach(function (c) {
    const respecte = c.test(mdp);
    document.getElementById(c.id).classList.toggle('ok', respecte);
    if (respecte) score++;
  });

  barre.className = 'force-niveau';   // on repart de zéro

  if (mdp === '') {
    barre.classList.add('force-0');
    texte.textContent = 'Saisis un mot de passe.';
    return;
  }

  // Mot de passe très courant : toujours faible, même s'il respecte des critères
  if (courants.includes(mdp.toLowerCase())) {
    barre.classList.add('force-1');
    texte.textContent = 'Faible : ce mot de passe est très courant, il serait deviné en quelques secondes.';
    return;
  }

  // Score (0 à 6) -> niveau (1 à 4)
  let niveau;
  if (score <= 2) niveau = 1;
  else if (score <= 4) niveau = 2;
  else if (score === 5) niveau = 3;
  else niveau = 4;

  barre.classList.add('force-' + niveau);
  texte.textContent = libelles[niveau] + ' (' + score + '/6 critères)';
}

champ.addEventListener('input', analyser);

// La case à cocher change le type du champ : password (points) <-> text (visible)
caseAfficher.addEventListener('change', function () {
  champ.type = caseAfficher.checked ? 'text' : 'password';
});

analyser();
