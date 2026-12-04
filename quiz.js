// quiz.js - Mini-projet 4 : quiz de cybersécurité

// Les questions : texte, choix possibles, index de la bonne réponse (0 = premier choix), explication
const questions = [
  {
    question: "Qu'est-ce que le phishing (hameçonnage) ?",
    choix: [
      "Un virus qui chiffre les fichiers de l'ordinateur",
      "Une technique qui trompe l'utilisateur (faux mail, faux site) pour voler ses informations",
      "Un logiciel qui filtre le trafic réseau",
      "Une sauvegarde automatique des données"
    ],
    bonne: 1,
    explication: "Les pirates imitent un site ou un message de confiance (banque, réseau social...) pour obtenir mots de passe ou données bancaires."
  },
  {
    question: "Lequel de ces mots de passe est le plus sûr ?",
    choix: ["123456", "azerty", "Tn#9vQ!2rLp8zX", "ali2005"],
    bonne: 2,
    explication: "Un bon mot de passe est long, aléatoire et mélange majuscules, minuscules, chiffres et symboles. Les autres sont très faciles à deviner."
  },
  {
    question: "Que signifie le « S » dans HTTPS ?",
    choix: ["Speed (rapide)", "Server", "Secure : la connexion est chiffrée", "Simple"],
    bonne: 2,
    explication: "HTTPS chiffre les échanges entre ton navigateur et le site, ce qui empêche de lire les données en route."
  },
  {
    question: "Qu'est-ce qu'un ransomware (rançongiciel) ?",
    choix: [
      "Un logiciel malveillant qui chiffre tes fichiers et demande de l'argent pour les rendre",
      "Un antivirus gratuit",
      "Un site de téléchargement légal",
      "Un outil pour accélérer le Wi-Fi"
    ],
    bonne: 0,
    explication: "Les sauvegardes régulières (hors ligne) sont la meilleure protection contre ce type d'attaque."
  },
  {
    question: "À quoi sert l'authentification à deux facteurs (2FA) ?",
    choix: [
      "À créer un mot de passe plus long automatiquement",
      "À supprimer les virus",
      "À ajouter une deuxième preuve d'identité (code, application...) en plus du mot de passe",
      "À cacher son adresse IP"
    ],
    bonne: 2,
    explication: "Même si ton mot de passe est volé, le pirate ne peut pas se connecter sans le second facteur."
  },
  {
    question: "Quel est le rôle d'un pare-feu (firewall) ?",
    choix: [
      "Filtrer le trafic réseau entrant et sortant selon des règles",
      "Réparer les fichiers corrompus",
      "Augmenter la mémoire de l'ordinateur",
      "Envoyer des mails sécurisés"
    ],
    bonne: 0,
    explication: "Le pare-feu autorise ou bloque les connexions selon des règles définies, ce qui limite les accès non désirés."
  }
];

const progression = document.getElementById('progression');
const question = document.getElementById('question');
const choix = document.getElementById('choix');
const explication = document.getElementById('explication');
const suivant = document.getElementById('suivant');

let courante = 0;      // numéro de la question affichée
let score = 0;         // nombre de bonnes réponses
let aRepondu = false;  // empêche de répondre deux fois à la même question
let termine = false;   // true quand le quiz est fini

// Affiche la question courante et ses boutons de réponse
function afficherQuestion() {
  const q = questions[courante];
  aRepondu = false;
  progression.textContent = 'Question ' + (courante + 1) + ' sur ' + questions.length;
  question.textContent = q.question;
  explication.textContent = '';
  choix.innerHTML = '';
  suivant.hidden = true;

  q.choix.forEach(function (texte, i) {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'option';
    bouton.textContent = texte;
    bouton.addEventListener('click', function () { repondre(i); });
    choix.appendChild(bouton);
  });
}

// Traite la réponse choisie
function repondre(i) {
  if (aRepondu) return;
  aRepondu = true;

  const q = questions[courante];
  const boutons = choix.querySelectorAll('.option');

  // On bloque les boutons et on montre la bonne réponse
  boutons.forEach(function (b, k) {
    b.disabled = true;
    if (k === q.bonne) b.classList.add('juste');
  });

  if (i === q.bonne) {
    score++;
    explication.textContent = 'Bonne réponse ! ' + q.explication;
  } else {
    boutons[i].classList.add('faux');
    explication.textContent = 'Raté. ' + q.explication;
  }

  suivant.textContent = (courante === questions.length - 1) ? 'Voir le résultat' : 'Question suivante';
  suivant.hidden = false;
}

// Affiche le score final
function terminer() {
  termine = true;
  progression.textContent = 'Quiz terminé';
  question.textContent = 'Ton score : ' + score + ' / ' + questions.length;
  choix.innerHTML = '';

  if (score === questions.length) explication.textContent = 'Parfait, bravo !';
  else if (score >= questions.length / 2) explication.textContent = 'Bien joué, encore un petit effort !';
  else explication.textContent = 'Continue à apprendre, tu vas progresser.';

  suivant.textContent = 'Recommencer';
}

suivant.addEventListener('click', function () {
  if (termine) {            // "Recommencer"
    courante = 0;
    score = 0;
    termine = false;
    afficherQuestion();
  } else {
    courante++;
    if (courante < questions.length) afficherQuestion();
    else terminer();
  }
});

afficherQuestion();
