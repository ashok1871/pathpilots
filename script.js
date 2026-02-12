document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderDiscovery();
    renderStories();
    renderParentGuidance();
    setupQuiz();
    setupNavigation();
}

/* --- Feature 2: Career Discovery --- */
function renderDiscovery() {
    const container = document.getElementById('career-grid');
    const filterContainer = document.getElementById('category-filter');

    if (!container || !filterContainer) return;

    // Render Filters
    const categories = ['all', ...careersData.map(c => c.id)];
    filterContainer.innerHTML = categories.map(cat =>
        `<button class="filter-btn ${cat === 'all' ? 'active' : ''}" data-filter="${cat}">
            ${cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>`
    ).join('');

    // Initial Render
    renderCareers('all');

    // Filter Logic
    filterContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Update Active State
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Render
            renderCareers(e.target.dataset.filter);
        }
    });
}

function renderCareers(filter) {
    const container = document.getElementById('career-grid');
    container.innerHTML = '';

    careersData.forEach(category => {
        if (filter !== 'all' && category.id !== filter) return;

        category.options.forEach(option => {
            const card = document.createElement('div');
            card.className = 'career-card';
            card.style.borderTop = `4px solid ${category.color || '#ccc'}`;

            card.innerHTML = `
                <div class="career-icon" style="color: ${category.color}">${category.icon}</div>
                <h3>${option.title}</h3>
                <p>${option.description}</p>
                <div class="career-details">
                    <p><strong>Eligibility:</strong> ${option.eligibility}</p>
                    <p><strong>Pathway:</strong> ${option.pathway}</p>
                    <p><strong>Skills:</strong> ${option.skills}</p>
                    <p><strong>Prospects:</strong> ${option.prospects}</p>
                    <button class="btn btn-primary" style="margin-top:10px; font-size: 0.8rem; padding: 8px 16px;">Read More</button>
                </div>
            `;

            // Expand logic
            card.addEventListener('click', () => {
                const wasExpanded = card.classList.contains('expanded');
                // Close others (optional, maybe nice for mobile)
                document.querySelectorAll('.career-card').forEach(c => c.classList.remove('expanded'));

                if (!wasExpanded) {
                    card.classList.add('expanded');
                }
            });

            container.appendChild(card);
        });
    });
}

/* --- Feature 3: Interactive Quiz --- */
let currentQuestionIndex = 0;
let scores = { science: 0, commerce: 0, arts: 0, vocational: 0 };

function setupQuiz() {
    const startBtn = document.getElementById('start-quiz-btn');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            document.getElementById('quiz-intro').style.display = 'none';
            document.getElementById('quiz-questions').style.display = 'block';
            renderQuestion();
        });
    }
}

function renderQuestion() {
    const container = document.getElementById('quiz-question-container');
    const question = quizQuestions[currentQuestionIndex];

    // Update Progress
    const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;
    document.getElementById('quiz-progress').style.width = `${progress}%`;

    const html = `
        <h3>${question.question}</h3>
        <div class="options-list">
            ${question.options.map((opt, idx) => `
                <button class="quiz-option" onclick="handleAnswer('${opt.type}')">
                    ${opt.text}
                </button>
            `).join('')}
        </div>
    `;

    container.innerHTML = html;
}

window.handleAnswer = function (type) {
    if (scores[type] !== undefined) scores[type]++;

    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        renderQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    document.getElementById('quiz-questions').style.display = 'none';
    const resultContainer = document.getElementById('quiz-results');
    resultContainer.style.display = 'block';

    // Find max score
    const winner = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    const winningCategory = careersData.find(c => c.id === winner);

    resultContainer.innerHTML = `
        <h2>You might enjoy: <span style="color:${winningCategory.color}">${winningCategory.title}</span></h2>
        <p style="font-size: 1.2rem; margin: 20px 0;">${winningCategory.description}</p>
        <p>Based on your answers, this stream seems to align with your interests!</p>
        <button class="btn btn-primary" onclick="window.location.hash='#discovery'; document.querySelector('[data-filter=${winner}]').click();">Explore ${winningCategory.title} Careers</button>
        <button class="btn" onclick="location.reload()" style="margin-top: 10px;">Retake Quiz</button>
    `;

    document.getElementById('quiz-progress').style.width = '100%';
}

/* --- Feature 4: Stories --- */
function renderStories() {
    const container = document.getElementById('stories-scroll');
    if (!container) return;

    container.innerHTML = storiesData.map(story => `
        <div class="story-card">
            <div class="story-header">
                <div class="story-avatar">${story.image}</div>
                <div>
                    <h4>${story.name}</h4>
                    <small>${story.role}</small>
                </div>
            </div>
            <p>"${story.story}"</p>
        </div>
    `).join('');
}

/* --- Feature 5: Parent Guidance --- */
function renderParentGuidance() {
    const container = document.getElementById('parent-guidance-list');
    if (!container) return;

    container.innerHTML = parentGuidanceData.map((item, idx) => `
        <div class="accordion-item">
            <button class="accordion-header" onclick="toggleAccordion(${idx})">
                ${item.title}
                <span>▼</span>
            </button>
            <div class="accordion-content" id="acc-${idx}">
                <p>${item.content}</p>
            </div>
        </div>
    `).join('');
}

window.toggleAccordion = function (idx) {
    const content = document.getElementById(`acc-${idx}`);
    const isOpen = content.classList.contains('open');

    // Close all first
    document.querySelectorAll('.accordion-content').forEach(el => el.classList.remove('open'));

    if (!isOpen) {
        content.classList.add('open');
    }
};

/* --- Navigation --- */
function setupNavigation() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}
