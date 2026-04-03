/**
 * Système de Gestion de l'Interface UI & Logique d'Éligibilité
 */

document.addEventListener('DOMContentLoaded', () => {
    loadRoadmap();
    initSnow();
    calculateBudget(); // Initialisation du budget
});

// 1. Fonction pour ouvrir/fermer les tiroirs des programmes
function toggleDetails(elementId) {
    const detailsDiv = document.getElementById(elementId);
    const allDetails = document.querySelectorAll('.card-details');
    allDetails.forEach(div => {
        if (div.id !== elementId && div.classList.contains('open')) {
            div.classList.remove('open');
        }
    });
    detailsDiv.classList.toggle('open');
}

// 2. Gestion de l'Ambiance (Mode Aurore)
function toggleAura() {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');
    body.classList.toggle('aura-mode');
    
    if (body.classList.contains('aura-mode')) {
        btn.innerHTML = "☀️ Mode Classique";
        localStorage.setItem('canadian-theme', 'aura');
    } else {
        btn.innerHTML = "🌌 Mode Aurore";
        localStorage.setItem('canadian-theme', 'classic');
    }
}

// 3. Gestion de la Neige Dynamique
function initSnow() {
    const container = document.createElement('div');
    container.className = 'snow-container';
    document.body.appendChild(container);

    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snow';
        const size = Math.random() * 5 + 2 + 'px';
        snowflake.style.width = size;
        snowflake.style.height = size;
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(snowflake);
    }

    if (localStorage.getItem('canadian-theme') === 'aura') {
        toggleAura();
    }
}

// 4. Moteur Logique de la Roadmap (Utile)
function updateProgress() {
    const checkboxes = document.querySelectorAll('.roadmap-item input');
    const total = checkboxes.length;
    let checked = 0;
    
    const progressData = {};
    checkboxes.forEach((cb, index) => {
        if (cb.checked) checked++;
        progressData[`step${index + 1}`] = cb.checked;
    });

    const percent = Math.round((checked / total) * 100);
    document.getElementById('progress-fill').style.width = percent + '%';
    document.getElementById('progress-text').innerText = percent + '% complété';
    
    localStorage.setItem('canadian-roadmap', JSON.stringify(progressData));
}

function loadRoadmap() {
    const saved = localStorage.getItem('canadian-roadmap');
    if (saved) {
        const data = JSON.parse(saved);
        Object.keys(data).forEach((id, index) => {
            const cb = document.querySelectorAll('.roadmap-item input')[index];
            if (cb) {
                cb.checked = data[id];
            }
        });
        updateProgress();
    }
}

// 5. Moteur Logique : Le Quiz d'Évaluation
let userProfile = { emploi: null, francais: null };

function handleQuiz(question, booleanAnswer) {
    userProfile[question] = booleanAnswer;
    if (question === 'emploi') fadeOutIn('q1', 'q2');
    else if (question === 'francais') {
        fadeOutIn('q2', 'quiz-result');
        calculateRecommendation();
    }
}

function fadeOutIn(hideId, showId) {
    const hideElement = document.getElementById(hideId);
    const showElement = document.getElementById(showId);
    hideElement.style.opacity = 0;
    setTimeout(() => {
        hideElement.classList.add('hidden');
        showElement.classList.remove('hidden');
        showElement.style.opacity = 0;
        setTimeout(() => { showElement.style.opacity = 1; }, 50);
    }, 400);
}

function calculateRecommendation() {
    const resultText = document.getElementById('result-message');
    if (userProfile.emploi && userProfile.francais) {
        resultText.innerHTML = "🎯 <strong>Profil Idéal :</strong> Votre profil bilingue avec offre d'emploi est en or massif ! Vous pouvez cibler le <strong>PPICR</strong>, le <strong>PICA</strong>, le <strong>PPICF</strong>, et même faire exploser votre score sur <strong>Entrée Express</strong> !";
    } else if (userProfile.emploi && !userProfile.francais) {
        resultText.innerHTML = "🌟 <strong>Axe Provincial :</strong> Votre offre d'emploi vous donne l'avantage. Ciblez le <strong>PICA</strong>, le <strong>PPICR</strong>, ou le <strong>PCP</strong> !";
    } else if (!userProfile.emploi && userProfile.francais) {
        resultText.innerHTML = "🗣️ <strong>Axe Francophone :</strong> Visez le <strong>PPICF</strong>. Vous bénéficiez aussi d'un bonus dans <strong>Entrée Express</strong> !";
    } else {
        resultText.innerHTML = "⚡ <strong>Axe Général :</strong> Votre meilleure porte d'entrée est le système <strong>Entrée Express</strong> ou de prospecter une province via le <strong>PCP</strong>.";
    }
}

function resetQuiz() {
    userProfile.emploi = null;
    userProfile.francais = null;
    fadeOutIn('quiz-result', 'q1');
}

// 6. Calculateur de Budget Dynamique
function calculateBudget() {
    const adultCount = parseInt(document.getElementById('adult-count').value) || 0;
    const childCount = parseInt(document.getElementById('child-count').value) || 0;
    const edeCheck = document.getElementById('ede-check').checked;
    const testCheck = document.getElementById('test-check').checked;

    const irccAdult = 1525; // Frais IRCC par adulte (approx)
    const irccChild = 260;  // Frais IRCC par enfant (approx)
    const edeCost = 300;    // Coût moyen EDE
    const testCost = 300;   // Coût moyen Test de langue

    let total = (adultCount * irccAdult) + (childCount * irccChild);
    if (edeCheck) total += edeCost;
    if (testCheck) total += testCost;

    document.getElementById('total-budget').innerText = total.toLocaleString() + ' $';
}

// 7. Gestion du Glossaire
function toggleGlossary(element) {
    element.classList.toggle('active');
}
