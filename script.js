// Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

// Smooth Scrolling
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 100) {
        navbar.classList.add('shadow-xl');
    } else {
        navbar.classList.remove('shadow-xl');
    }
});

// Image Modal Functions
function showImage(src, title) {
    document.getElementById('modal-img').src = src;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('imageModal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('imageModal').classList.add('hidden');
    document.body.style.overflow = 'auto';
}

document.getElementById('imageModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Quiz Interativo
const quizData = [
    {
        question: "Qual é a principal causa do desperdício alimentar em casa?",
        options: ["Falta de planejamento", "Excesso de cozimento", "Compras impulsivas", "Todas as anteriores"],
        correct: 3,
        feedback: "Todas as opções contribuem! Planejar compras e refeições pode reduzir significativamente o desperdício. Veja mais em <a href='#solucoes' class='underline'>Soluções</a>."
    },
    {
        question: "Quantos alimentos são desperdiçados globalmente por ano?",
        options: ["10%", "20%", "1/3", "50%"],
        correct: 2,
        feedback: "Cerca de 1/3 dos alimentos produzidos no mundo são desperdiçados. Confira mais dados em <a href='#estatisticas' class='underline'>Estatísticas</a>."
    }
];
let currentQuestion = 0;
let quizScore = 0;

function loadQuiz() {
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const feedbackEl = document.getElementById('quiz-feedback');
    const scoreEl = document.getElementById('quiz-score');
    
    questionEl.textContent = quizData[currentQuestion].question;
    optionsEl.innerHTML = '';
    quizData[currentQuestion].options.forEach((option, index) => {
        optionsEl.innerHTML += `
            <div>
                <input type="radio" name="quiz" id="option${index}" value="${index}">
                <label for="option${index}" class="text-white">${option}</label>
            </div>
        `;
    });
    feedbackEl.textContent = '';
    scoreEl.textContent = `Pontuação: ${quizScore}/${quizData.length}`;
}

function checkAnswer() {
    const selected = document.querySelector('input[name="quiz"]:checked');
    const feedbackEl = document.getElementById('quiz-feedback');
    if (!selected) {
        feedbackEl.textContent = "Por favor, selecione uma opção!";
        return;
    }
    const answer = parseInt(selected.value);
    if (answer === quizData[currentQuestion].correct) {
        quizScore++;
        feedbackEl.innerHTML = `<span class="text-green-300">${quizData[currentQuestion].feedback}</span>`;
    } else {
        feedbackEl.innerHTML = `<span class="text-red-300">Errado! ${quizData[currentQuestion].feedback}</span>`;
    }
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        setTimeout(loadQuiz, 1000);
    } else {
        document.getElementById('quiz-container').innerHTML = `
            <h3 class="text-xl font-semibold text-white">Fim do Quiz!</h3>
            <p class="text-white">Sua pontuação: ${quizScore}/${quizData.length}</p>
            <p class="text-white">Obrigado por participar! Veja mais em <a href="#solucoes" class="underline">Soluções</a>.</p>
        `;
    }
    document.getElementById('quiz-score').textContent = `Pontuação: ${quizScore}/${quizData.length}`;
}

loadQuiz();

// Calculadora de Desperdício
let wasteChart = null;
function calculateWaste() {
    const bananas = parseInt(document.getElementById('bananas').value) || 0;
    const rice = parseFloat(document.getElementById('rice').value) || 0;
    const co2PerBanana = 0.4; // kg CO2 por banana
    const co2PerRice = 4; // kg CO2 por kg de arroz
    const costPerBanana = 0.5; // R$ por banana
    const costPerRice = 5; // R$ por kg de arroz

    const totalCO2 = (bananas * co2PerBanana + rice * co2PerRice).toFixed(2);
    const totalCost = (bananas * costPerBanana + rice * costPerRice).toFixed(2);
    const mealsSaved = Math.round((bananas * 1 + rice * 4) / 0.5); // Estimativa de refeições

    document.getElementById('calc-results').innerHTML = `
        <p><strong>Impacto Ambiental:</strong> ${totalCO2} kg de CO₂ por semana</p>
        <p><strong>Impacto Financeiro:</strong> R$ ${totalCost} por semana</p>
        <p><strong>Refeições Potenciais:</strong> Cerca de ${mealsSaved} refeições poderiam ser salvas</p>
        <p>Veja como reduzir isso em <a href="#solucoes" class="underline">Soluções</a>!</p>
    `;

    if (wasteChart) wasteChart.destroy();
    const ctx = document.getElementById('wasteChart').getContext('2d');
    wasteChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['CO₂ (kg)', 'Custo (R$)', 'Refeições'],
            datasets: [{
                label: 'Impacto do Desperdício',
                data: [totalCO2, totalCost, mealsSaved],
                backgroundColor: ['#16a34a', '#f97316', '#7c3aed']
            }]
        },
        options: {
            scales: {
                y: { beginAtZero: true }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Desafios Semanais
function loadChallenge() {
    const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
    const challengeDays = document.getElementById('challenge-days');
    const streakEl = document.getElementById('challenge-streak');
    let progress = JSON.parse(localStorage.getItem('challengeProgress')) || Array(7).fill(false);
    let streak = progress.filter(day => day).length;

    challengeDays.innerHTML = '';
    days.forEach((day, index) => {
        challengeDays.innerHTML += `
            <div>
                <input type="checkbox" id="day${index}" ${progress[index] ? 'checked' : ''} onchange="updateChallenge(${index})">
                <label for="day${index}" class="text-white">${day}</label>
            </div>
        `;
    });
    streakEl.textContent = `Sequência: ${streak}/7 dias`;
}

function updateChallenge(index) {
    let progress = JSON.parse(localStorage.getItem('challengeProgress')) || Array(7).fill(false);
    progress[index] = !progress[index];
    localStorage.setItem('challengeProgress', JSON.stringify(progress));
    loadChallenge();
}

function downloadCertificate() {
    let progress = JSON.parse(localStorage.getItem('challengeProgress')) || Array(7).fill(false);
    let streak = progress.filter(day => day).length;
    if (streak === 7) {
        const link = document.createElement('a');
        link.href = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg=='; // Placeholder base64
        link.download = 'certificado-semana-sem-desperdicio.png';
        link.click();
        alert('Parabéns por completar o desafio! Certificado baixado.');
    } else {
        alert('Complete todos os dias para baixar o certificado!');
    }
}

loadChallenge();

// Jogo Simples
let gameScore = 0;
const draggables = document.querySelectorAll('.draggable');
const dropzones = document.querySelectorAll('.dropzone');

draggables.forEach(item => {
    item.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', e.target.dataset.type);
    });
});

dropzones.forEach(zone => {
    zone.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('text/plain');
        const target = zone.dataset.target;
        if (type === target) {
            gameScore += 10;
            zone.classList.add('correct');
            setTimeout(() => zone.classList.remove('correct'), 1000);
        } else {
            gameScore = Math.max(0, gameScore - 5);
            zone.classList.add('incorrect');
            setTimeout(() => zone.classList.remove('incorrect'), 1000);
        }
        document.getElementById('game-score').textContent = `Pontuação: ${gameScore}`;
    });
});

// Enquete
let pollChart = null;
function loadPoll() {
    const pollData = JSON.parse(localStorage.getItem('pollData')) || {
        Frutas: 0,
        Vegetais: 0,
        Pães: 0,
        Outros: 0
    };
    if (pollChart) pollChart.destroy();
    const ctx = document.getElementById('pollChart').getContext('2d');
    pollChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Frutas', 'Vegetais', 'Pães', 'Outros'],
            datasets: [{
                data: [pollData.Frutas, pollData.Vegetais, pollData.Pães, pollData.Outros],
                backgroundColor: ['#16a34a', '#f97316', '#7c3aed', '#dc2626']
            }]
        },
        options: {
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

function vote(option) {
    let pollData = JSON.parse(localStorage.getItem('pollData')) || {
        Frutas: 0,
        Vegetais: 0,
        Pães: 0,
        Outros: 0
    };
    pollData[option]++;
    localStorage.setItem('pollData', JSON.stringify(pollData));
    loadPoll();
}

loadPoll();