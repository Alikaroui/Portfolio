// script.js - Portfolio d'Ali Karoui
// Contenu : 1) mode sombre (bonus)  2) apparition au défilement (bonus)
//           3) validation du formulaire  4) Interaction n° 7 : accordéon
//           5) machine à écrire (bonus)  6) menu hamburger mobile (bonus)

// On signale au CSS que JavaScript fonctionne (voir les règles ".js ..." du CSS)
document.documentElement.classList.add('js');


/* ============================================================
   1. MODE SOMBRE / CLAIR (bonus) - choix mémorisé avec localStorage
   ============================================================ */
const header = document.querySelector('header');
const boutonTheme = document.createElement('button');
boutonTheme.className = 'theme-btn';
boutonTheme.setAttribute('aria-label', 'Changer de thème');
header.appendChild(boutonTheme);

// Applique le thème : change l'attribut data-theme et l'icône du bouton
function appliquerTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  boutonTheme.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Thème de départ : choix enregistré, sinon préférence du système
let themeInitial = 'light';
try {
  themeInitial = localStorage.getItem('theme')
    || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch (e) {
  // localStorage indisponible : on garde le thème clair
}
appliquerTheme(themeInitial);

// Au clic : on bascule et on mémorise
boutonTheme.addEventListener('click', function () {
  const nouveau = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  appliquerTheme(nouveau);
  try { localStorage.setItem('theme', nouveau); } catch (e) { /* ignoré */ }
});


/* ============================================================
   2. APPARITION AU DÉFILEMENT (bonus) + remplissage des barres
   ============================================================ */
// Éléments à animer : sections, cartes, étapes, barres de compétence
const elements = document.querySelectorAll('main section, .carte, .etape, .barre');
elements.forEach(function (el) {
  if (!el.classList.contains('barre')) el.classList.add('reveal');
});

if ('IntersectionObserver' in window) {
  // L'observateur ajoute la classe "visible" quand l'élément entre dans l'écran
  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add('visible');
        observateur.unobserve(entree.target); // une seule fois
      }
    });
  }, { threshold: 0.15 });
  elements.forEach(function (el) { observateur.observe(el); });
} else {
  // Vieux navigateur : on affiche tout directement
  elements.forEach(function (el) { el.classList.add('visible'); });
}


/* ============================================================
   3. VALIDATION DU FORMULAIRE DE CONTACT (page contact.html)
   ============================================================ */
const formulaire = document.getElementById('form-contact');

if (formulaire) {
  const confirmation = document.getElementById('confirmation');

  // Affiche un message d'erreur sous le champ (ou l'efface si message vide)
  function afficherErreur(id, message) {
    const champ = document.getElementById(id);
    document.getElementById('erreur-' + id).textContent = message;
    champ.parentElement.classList.toggle('invalide', message !== '');
  }

  formulaire.addEventListener('submit', function (evenement) {
    evenement.preventDefault();       // on empêche l'envoi réel de la page
    confirmation.textContent = '';
    let valide = true;

    // Champs texte obligatoires
    ['nom', 'prenom'].forEach(function (id) {
      if (document.getElementById(id).value.trim() === '') {
        afficherErreur(id, 'Ce champ est obligatoire.');
        valide = false;
      } else {
        afficherErreur(id, '');
      }
    });

    // Email : obligatoire + format valide (texte@domaine.ext)
    const email = document.getElementById('email').value.trim();
    const formatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
      afficherErreur('email', 'Ce champ est obligatoire.');
      valide = false;
    } else if (!formatEmail.test(email)) {
      afficherErreur('email', 'Format d\'email invalide (exemple : nom@domaine.com).');
      valide = false;
    } else {
      afficherErreur('email', '');
    }

    // Objet : une option doit être choisie
    if (document.getElementById('objet').value === '') {
      afficherErreur('objet', 'Veuillez choisir un objet.');
      valide = false;
    } else {
      afficherErreur('objet', '');
    }

    // Message : obligatoire + au moins 20 caractères
    const message = document.getElementById('message').value.trim();
    if (message === '') {
      afficherErreur('message', 'Ce champ est obligatoire.');
      valide = false;
    } else if (message.length < 20) {
      afficherErreur('message', 'Le message doit contenir au moins 20 caractères (' + message.length + '/20).');
      valide = false;
    } else {
      afficherErreur('message', '');
    }

    // Tout est correct : confirmation + formulaire vidé
    if (valide) {
      confirmation.textContent = 'Merci ! Votre message a bien été envoyé.';
      formulaire.reset();
    }
  });
}


/* ============================================================
   4. INTERACTION N° 7 : ACCORDÉON (page competences.html)
      Un clic déplie / replie une étape, une seule ouverte à la fois
   ============================================================ */
const boutonsEtapes = document.querySelectorAll('.etape-titre');

boutonsEtapes.forEach(function (bouton) {
  bouton.addEventListener('click', function () {
    const etape = bouton.closest('.etape');
    const etaitOuverte = etape.classList.contains('ouvert');

    // 1) on referme toutes les étapes
    document.querySelectorAll('.etape').forEach(function (e) {
      e.classList.remove('ouvert');
      e.querySelector('.etape-titre').setAttribute('aria-expanded', 'false');
    });

    // 2) on ouvre celle cliquée (sauf si elle était déjà ouverte : elle reste fermée)
    if (!etaitOuverte) {
      etape.classList.add('ouvert');
      bouton.setAttribute('aria-expanded', 'true');
    }
  });
});


/* ============================================================
   5. EFFET « MACHINE À ÉCRIRE » (bonus) - slogan de la page d'accueil
   ============================================================ */
const slogan = document.querySelector('.slogan');
const animationsReduites = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// On ne lance l'effet que sur la page d'accueil, et si l'utilisateur n'a pas demandé moins d'animations
if (slogan && !animationsReduites) {
  const phrases = [
    "Étudiant en licence en sciences informatiques à l'ISIMA",
    "Futur ingénieur en cybersécurité",
    "Passionné par l'apprentissage en autonomie",
    "À la recherche d'un stage et de projets"
  ];
  let numeroPhrase = 0;      // phrase en cours
  let nbLettres = 0;         // nombre de lettres affichées
  let enEffacement = false;  // true = on efface, false = on écrit

  slogan.classList.add('curseur');

  function machineAEcrire() {
    const phrase = phrases[numeroPhrase];

    if (!enEffacement) {
      nbLettres++;                                   // on ajoute une lettre
      slogan.textContent = phrase.slice(0, nbLettres);
      if (nbLettres === phrase.length) {             // phrase terminée : pause puis effacement
        enEffacement = true;
        setTimeout(machineAEcrire, 1800);
        return;
      }
    } else {
      nbLettres--;                                   // on enlève une lettre
      slogan.textContent = phrase.slice(0, nbLettres);
      if (nbLettres === 0) {                         // tout effacé : phrase suivante
        enEffacement = false;
        numeroPhrase = (numeroPhrase + 1) % phrases.length;
      }
    }
    setTimeout(machineAEcrire, enEffacement ? 40 : 80);  // effacer est plus rapide qu'écrire
  }

  machineAEcrire();
}


/* ============================================================
   6. MENU HAMBURGER SUR MOBILE (bonus - interaction n° 6)
      Le bouton ☰ est créé ici ; le CSS le montre seulement sur petits écrans
   ============================================================ */
const boutonMenu = document.createElement('button');
boutonMenu.className = 'menu-btn';
boutonMenu.textContent = '☰';
boutonMenu.setAttribute('aria-label', 'Ouvrir le menu');
boutonMenu.setAttribute('aria-expanded', 'false');
header.appendChild(boutonMenu);

// Ouvre ou ferme le menu (classe "menu-ouvert" sur le header)
function basculerMenu(ouvrir) {
  header.classList.toggle('menu-ouvert', ouvrir);
  boutonMenu.textContent = ouvrir ? '✕' : '☰';
  boutonMenu.setAttribute('aria-expanded', String(ouvrir));
}

boutonMenu.addEventListener('click', function () {
  basculerMenu(!header.classList.contains('menu-ouvert'));
});

// La touche Échap ferme le menu
document.addEventListener('keydown', function (evenement) {
  if (evenement.key === 'Escape') basculerMenu(false);
});
