// Quiz State
let currentQuestion = 0;
let userAnswers = [];
let score = 0;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const reviewScreen = document.getElementById('review-screen');

const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const reviewBtn = document.getElementById('review-btn');
const restartBtn = document.getElementById('restart-btn');
const backToResultsBtn = document.getElementById('back-to-results-btn');

const questionNumber = document.getElementById('question-number');
const lessonTag = document.getElementById('lesson-tag');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progress = document.getElementById('progress');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
prevBtn.addEventListener('click', previousQuestion);
nextBtn.addEventListener('click', nextQuestion);
reviewBtn.addEventListener('click', showReview);
restartBtn.addEventListener('click', restartQuiz);
backToResultsBtn.addEventListener('click', () => {
    showScreen(resultScreen);
});

// Initialize
function startQuiz() {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);
    score = 0;
    showScreen(quizScreen);
    displayQuestion();
}

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function displayQuestion() {
    const question = questions[currentQuestion];
    
    // Update question info
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    lessonTag.textContent = `Lesson ${question.lesson}`;
    questionText.textContent = question.question;
    
    // Update progress bar
    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
    progress.style.width = progressPercent + '%';
    
    // Display options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectOption(index));
        
        // Highlight if already selected
        if (userAnswers[currentQuestion] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // Update button states
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.textContent = currentQuestion === questions.length - 1 ? 'Finish' : 'Next';
}

function selectOption(index) {
    userAnswers[currentQuestion] = index;
    
    // Update UI
    document.querySelectorAll('.option').forEach((opt, i) => {
        opt.classList.remove('selected');
        if (i === index) {
            opt.classList.add('selected');
        }
    });
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    // Calculate score
    score = 0;
    questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
    
    displayResults();
    showScreen(resultScreen);
}

function displayResults() {
    const percentage = Math.round((score / questions.length) * 100);
    const wrongCount = questions.length - score;
    
    document.getElementById('score-percentage').textContent = percentage + '%';
    document.getElementById('correct-count').textContent = score;
    document.getElementById('wrong-count').textContent = wrongCount;
    document.getElementById('total-count').textContent = questions.length;
    
    // Calculate lesson breakdown
    const lessonStats = {};
    questions.forEach((question, index) => {
        const lesson = question.lesson;
        if (!lessonStats[lesson]) {
            lessonStats[lesson] = { correct: 0, total: 0 };
        }
        lessonStats[lesson].total++;
        if (userAnswers[index] === question.correct) {
            lessonStats[lesson].correct++;
        }
    });
    
    // Display lesson breakdown
    const lessonStatsContainer = document.getElementById('lesson-stats');
    lessonStatsContainer.innerHTML = '';
    
    Object.keys(lessonStats).sort().forEach(lesson => {
        const stats = lessonStats[lesson];
        const lessonPercent = Math.round((stats.correct / stats.total) * 100);
        
        const statDiv = document.createElement('div');
        statDiv.className = 'lesson-stat';
        statDiv.innerHTML = `
            <h4>Lesson ${lesson}</h4>
            <p><strong>${stats.correct}/${stats.total}</strong> correct</p>
            <p>${lessonPercent}%</p>
        `;
        lessonStatsContainer.appendChild(statDiv);
    });
}

function showReview() {
    const reviewContainer = document.getElementById('review-container');
    reviewContainer.innerHTML = '';
    
    questions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
        
        let html = `
            <div class="review-question">
                <strong>Question ${index + 1} (Lesson ${question.lesson}):</strong> ${question.question}
            </div>
        `;
        
        if (userAnswer !== null) {
            html += `
                <div class="review-answer ${isCorrect ? 'correct-answer' : 'wrong-answer'}">
                    <span class="answer-label">Your Answer:</span> ${question.options[userAnswer]}
                </div>
            `;
        } else {
            html += `
                <div class="review-answer wrong-answer">
                    <span class="answer-label">Your Answer:</span> No answer selected
                </div>
            `;
        }
        
        if (!isCorrect) {
            html += `
                <div class="review-answer correct-answer">
                    <span class="answer-label">Correct Answer:</span> ${question.options[question.correct]}
                </div>
            `;
        }
        
        reviewItem.innerHTML = html;
        reviewContainer.appendChild(reviewItem);
    });
    
    showScreen(reviewScreen);
}

function restartQuiz() {
    startQuiz();
}
