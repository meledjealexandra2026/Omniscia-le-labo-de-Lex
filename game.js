// --- 1. SÉLECTION DES ÉLÉMENTS ---
// On crée des constantes pour "pointer" les éléments du HTML
const btnAnalyser = document.getElementById('btnAnalyser');
const btnReset = document.getElementById('btnReset');
const formulaire = document.getElementById('formulaire');
const profilGenere = document.getElementById('profilGenere');

const inputPrenom = document.getElementById('prenom');
const messageBienvenue = document.getElementById('messageBienvenue');
const analyseIA = document.getElementById('analyseIA');

// --- 2. LOGIQUE DE L'ANALYSEUR ---
btnAnalyser.addEventListener('click', () => {
    const prenom = inputPrenom.value.trim();

    // Vérification : On s'assure que le prénom n'est pas vide
    if (prenom === "") {
        alert("Alexandra a besoin d'un prénom pour lancer l'analyse... ✿");
        return;
    }

    // Effet "Labo" : On change le texte du bouton pendant l'analyse
    btnAnalyser.textContent = "Analyse en cours...";
    btnAnalyser.disabled = true;

    // On simule un petit temps de réflexion (1.5 seconde) pour le côté IA
    setTimeout(() => {
        // On cache le formulaire et on affiche le profil
        formulaire.style.display = "none";
        profilGenere.style.display = "block";

        // Personnalisation du message avec tes thèmes (Astro/Psycho/Tech)
        messageBienvenue.textContent = `✦ Profil généré pour ${prenom} ✦`;
        
        analyseIA.innerHTML = `
            <p>Bienvenue dans ton espace personnalisé. D'après mes calculs numériques et ton empreinte vibratoire :</p>
            <ul>
                <li><strong>Plan Psychologique :</strong> Tu possèdes une grande soif de découverte et un esprit ouvert aux nouveaux univers.</li>
                <li><strong>Plan Astrologique :</strong> Les astres indiquent une période idéale pour l'expression créative et l'écriture.</li>
                <li><strong>Plan Numérique :</strong> Ta connexion avec la technologie est un outil puissant pour manifester tes idées.</li>
            </ul>
            <p><em>"Tout comme Alexandra, rappelle-toi que l'astrologie et la technologie ne sont que des miroirs de ton potentiel infini."</em></p>
        `;
        
        // On remet le bouton à son état initial pour la prochaine fois
        btnAnalyser.textContent = "Créer mon profil astro IA";
        btnAnalyser.disabled = false;
    }, 1500);
});

// --- 3. LOGIQUE POUR QUITTER / RÉINITIALISER ---
btnReset.addEventListener('click', () => {
    // On cache le profil et on remontre le formulaire
    profilGenere.style.display = "none";
    formulaire.style.display = "block";
    
    // On vide le champ prénom pour le prochain visiteur
    inputPrenom.value = "";
});