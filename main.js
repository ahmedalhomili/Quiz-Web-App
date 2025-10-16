// ==================== المتغيرات العامة ====================
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let quizData = [];
let startTime = null;
let timerInterval = null;
let currentLang = 'ar';

// ==================== عناصر DOM ====================
const elements = {
    intro: document.getElementById('intro'),
    quiz: document.getElementById('quiz'),
    preReview: document.getElementById('preReview'),
    result: document.getElementById('result'),
    
    startBtn: document.getElementById('startBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    reviewBtn: document.getElementById('reviewBtn'),
    backToQuizBtn: document.getElementById('backToQuizBtn'),
    finalSubmitBtn: document.getElementById('finalSubmitBtn'),
    restartBtn: document.getElementById('restartBtn'),
    
    question: document.getElementById('question'),
    options: document.getElementById('options'),
    progress: document.getElementById('progress'),
    progressBar: document.getElementById('progressBar'),
    feedback: document.getElementById('feedback'),
    
    checklist: document.getElementById('checklist'),
    unansweredInfo: document.getElementById('unansweredInfo'),
    review: document.getElementById('review'),
    scoreText: document.getElementById('scoreText'),
    scorePercentage: document.getElementById('scorePercentage'),
    
    themeBtn: document.getElementById('themeBtn'),
    langBtn: document.getElementById('langBtn'),
    notify: document.getElementById('notify'),
    timeElapsed: document.getElementById('timeElapsed')
};

// ==================== الوضع المظلم/النهاري ====================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    showNotification(
        newTheme === 'dark' ? 'تم التبديل إلى الوضع المظلم' : 'تم التبديل إلى الوضع النهاري',
        'success'
    );
}

function updateThemeIcon(theme) {
    const icon = elements.themeBtn.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ==================== نظام الترجمة ====================
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    
    // تحديث اتجاه الصفحة
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    
    // ترجمة جميع العناصر
    translateElements();
    
    showNotification(
        currentLang === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English',
        'success'
    );
}

function translateElements() {
    const elements = document.querySelectorAll('[data-ar][data-en]');
    
    elements.forEach(el => {
        const text = currentLang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
        el.textContent = text;
    });
}

// ==================== إشعارات ====================
function showNotification(message, type = 'info') {
    elements.notify.textContent = message;
    elements.notify.className = `notify ${type}`;
    
    setTimeout(() => {
        elements.notify.classList.add('hidden');
    }, 3000);
}

// ==================== مؤقت الاختبار ====================
function startTimer() {
    startTime = Date.now();
    
    timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        
        elements.timeElapsed.textContent = 
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
}

// ==================== بدء الاختبار ====================
function startQuiz() {
    // تحميل الأسئلة من ملف data.js
    if (typeof questions === 'undefined' || !questions.length) {
        showNotification('خطأ: لم يتم العثور على أسئلة!', 'error');
        return;
    }
    
    quizData = [...questions];
    userAnswers = new Array(quizData.length).fill(null);
    currentQuestionIndex = 0;
    score = 0;
    
    // إخفاء المقدمة وعرض الاختبار
    hideAllSections();
    elements.quiz.classList.remove('hidden');
    
    // بدء المؤقت
    startTimer();
    
    // عرض أول سؤال
    showQuestion();
}

// ==================== عرض السؤال ====================
function showQuestion() {
    const question = quizData[currentQuestionIndex];
    
    // تحديث السؤال
    elements.question.textContent = question.question;
    
    // تحديث شريط التقدم
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    elements.progressBar.style.width = `${progress}%`;
    elements.progress.textContent = `السؤال ${currentQuestionIndex + 1} من ${quizData.length}`;
    
    // عرض الخيارات
    elements.options.innerHTML = '';
    question.options.forEach((option, index) => {
        const li = document.createElement('li');
        li.className = 'option';
        li.textContent = option;
        li.dataset.index = index;
        
        // تحديد الإجابة المحفوظة
        if (userAnswers[currentQuestionIndex] === index) {
            li.classList.add('selected');
        }
        
        li.addEventListener('click', () => selectAnswer(index));
        elements.options.appendChild(li);
    });
    
    // إخفاء التغذية الراجعة
    elements.feedback.classList.add('hidden');
    
    // تحديث الأزرار
    updateNavigationButtons();
}

// ==================== اختيار الإجابة ====================
function selectAnswer(index) {
    // Prevent double-selection while feedback is showing
    if (elements.options.classList.contains('locked')) return;

    const question = quizData[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = index;

    // تحديث واجهة الخيارات
    const options = elements.options.querySelectorAll('.option');
    options.forEach((opt) => {
        opt.classList.remove('selected', 'correct', 'wrong');
        opt.style.pointerEvents = '';
    });

    const correctIndex = question.correct;
    const selectedEl = options[index];

    // Lock options to prevent further clicks while showing feedback
    elements.options.classList.add('locked');
    options.forEach(opt => opt.style.pointerEvents = 'none');

    if (index === correctIndex) {
        // correct selection
        selectedEl.classList.add('correct');
        elements.feedback.textContent = currentLang === 'ar' ? 'إجابة صحيحة' : 'Correct!';
        elements.feedback.classList.remove('hidden');
        elements.feedback.classList.remove('wrong');
        elements.feedback.classList.add('correct');
    } else {
        // wrong selection - mark chosen wrong and reveal correct
        selectedEl.classList.add('wrong');
        if (options[correctIndex]) options[correctIndex].classList.add('correct');
        elements.feedback.textContent = currentLang === 'ar' ? 'إجابة خاطئة' : 'Wrong!';
        elements.feedback.classList.remove('hidden');
        elements.feedback.classList.remove('correct');
        elements.feedback.classList.add('wrong');
    }

    // Auto-advance after a short delay so user can see feedback
    setTimeout(() => {
        // hide feedback and unlock
        elements.feedback.classList.add('hidden');
        elements.options.classList.remove('locked');
        options.forEach(opt => {
            opt.style.pointerEvents = '';
        });

        // Move to next question or to pre-review if last
        if (currentQuestionIndex < quizData.length - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else {
            showPreReview();
        }
    }, 900);
}

// ==================== التنقل ====================
function updateNavigationButtons() {
    elements.prevBtn.disabled = currentQuestionIndex === 0;
    elements.nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? 'إنهاء' : 'التالي';
}

function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showPreReview();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

// ==================== شاشة المراجعة ====================
function showPreReview() {
    hideAllSections();
    elements.preReview.classList.remove('hidden');
    
    // عد الأسئلة غير المجاب عليها
    const unanswered = userAnswers.filter(a => a === null).length;
    const answered = quizData.length - unanswered;
    
    elements.unansweredInfo.textContent = 
        `لقد أجبت على ${answered} من ${quizData.length} سؤال. ${unanswered > 0 ? `لم تجب على ${unanswered} سؤال.` : 'أحسنت! أجبت على جميع الأسئلة.'}`;
    
    // عرض قائمة الأسئلة
    elements.checklist.innerHTML = '';
    userAnswers.forEach((answer, index) => {
        const div = document.createElement('div');
        div.className = `question-check ${answer !== null ? 'answered' : 'unanswered'}`;
        div.textContent = index + 1;
        div.addEventListener('click', () => {
            currentQuestionIndex = index;
            hideAllSections();
            elements.quiz.classList.remove('hidden');
            showQuestion();
        });
        elements.checklist.appendChild(div);
    });
}

// ==================== إنهاء الاختبار ====================
function submitQuiz() {
    stopTimer();
    
    // حساب النتيجة
    score = 0;
    quizData.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            score++;
        }
    });
    
    // عرض النتيجة
    showResult();
}

// ==================== عرض النتيجة ====================
function showResult() {
    hideAllSections();
    elements.result.classList.remove('hidden');
    
    const percentage = Math.round((score / quizData.length) * 100);
    
    // تحديث النص
    elements.scoreText.textContent = `${score} / ${quizData.length}`;
    elements.scorePercentage.textContent = `${percentage}%`;
    
    // رسم الدائرة
    animateScoreCircle(percentage);
    
    // عرض مراجعة الأسئلة الخاطئة
    showDetailedReview();
}

function animateScoreCircle(percentage) {
    const circle = document.getElementById('scoreCircle');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = circumference;
    
    setTimeout(() => {
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
        
        // تغيير اللون حسب النتيجة
        if (percentage >= 80) {
            circle.style.stroke = '#10b981';
        } else if (percentage >= 60) {
            circle.style.stroke = '#f59e0b';
        } else {
            circle.style.stroke = '#ef4444';
        }
    }, 100);
}

function showDetailedReview() {
    elements.review.innerHTML = '<h3 style="margin-bottom: 1.5rem;">مراجعة الإجابات</h3>';
    
    quizData.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === question.correct;
        
        const div = document.createElement('div');
        div.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
        
        div.innerHTML = `
            <div class="review-question">
                <strong>السؤال ${index + 1}:</strong> ${question.question}
            </div>
            ${!isCorrect ? `
                <div class="review-answer your-answer">
                    <strong>إجابتك:</strong> ${userAnswer !== null ? question.options[userAnswer] : 'لم تجب'}
                </div>
            ` : ''}
            <div class="review-answer correct-answer">
                <strong>الإجابة الصحيحة:</strong> ${question.options[question.correct]}
            </div>
        `;
        
        elements.review.appendChild(div);
    });
}

// ==================== إعادة الاختبار ====================
function restartQuiz() {
    hideAllSections();
    elements.intro.classList.remove('hidden');
    
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    quizData = [];
    stopTimer();
    
    if (elements.timeElapsed) {
        elements.timeElapsed.textContent = '00:00';
    }
}

// ==================== إخفاء جميع الأقسام ====================
function hideAllSections() {
    elements.intro.classList.add('hidden');
    elements.quiz.classList.add('hidden');
    elements.preReview.classList.add('hidden');
    elements.result.classList.add('hidden');
}

// ==================== مستمعي الأحداث ====================
function initEventListeners() {
    // أزرار الاختبار
    elements.startBtn.addEventListener('click', startQuiz);
    elements.nextBtn.addEventListener('click', nextQuestion);
    elements.prevBtn.addEventListener('click', prevQuestion);
    elements.reviewBtn.addEventListener('click', showPreReview);
    elements.backToQuizBtn.addEventListener('click', () => {
        hideAllSections();
        elements.quiz.classList.remove('hidden');
        showQuestion();
    });
    elements.finalSubmitBtn.addEventListener('click', submitQuiz);
    elements.restartBtn.addEventListener('click', restartQuiz);
    
    // أزرار التحكم
    elements.themeBtn.addEventListener('click', toggleTheme);
    elements.langBtn.addEventListener('click', toggleLanguage);
}

// ==================== التهيئة ====================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initEventListeners();
    
    console.log('✅ تطبيق الاختبار جاهز!');
});