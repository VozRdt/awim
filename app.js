// Global Quiz State
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let attemptsLeft = 3;
let score = 0;
let isAnswered = false; // Tracks if current question has been resolved (either correct or 3 failed attempts)

// DOM Elements
const chapterBadge = document.getElementById("chapter-badge");
const categoryBadge = document.getElementById("category-badge");
const questionText = document.getElementById("question-text");
const questionCount = document.getElementById("question-count");
const scoreValue = document.getElementById("score-value");
const answerInput = document.getElementById("answer-input");
const quizForm = document.getElementById("quiz-form");
const submitBtn = document.getElementById("submit-btn");
const feedbackText = document.getElementById("feedback-text");
const heartsContainer = document.getElementById("hearts-container");
const nextBtn = document.getElementById("next-btn");
const quizCard = document.getElementById("quiz-card");

// Initialize Quiz
function initQuiz() {
  if (typeof quizQuestions === "undefined" || quizQuestions.length === 0) {
    alert("Database soal kosong atau tidak dapat ditemukan!");
    return;
  }
  
  // Shuffle all questions completely
  shuffledQuestions = shuffleArray([...quizQuestions]);
  currentQuestionIndex = 0;
  score = 0;
  scoreValue.textContent = score;
  
  loadQuestion();
}

// Fisher-Yates Shuffle Algorithm
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Load current question to UI
function loadQuestion() {
  isAnswered = false;
  attemptsLeft = 3;
  
  // Update state UI
  updateHeartsUI();
  feedbackText.textContent = "";
  feedbackText.className = "feedback-text";
  nextBtn.classList.add("hidden");
  submitBtn.disabled = false;
  answerInput.disabled = false;
  answerInput.value = "";
  answerInput.focus();
  
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  
  // Set content
  chapterBadge.textContent = `Chapter ${currentQuestion.chapter}`;
  categoryBadge.textContent = `${currentQuestion.category} (${currentQuestion.type})`;
  questionText.textContent = currentQuestion.indonesian;
  
  // Update count
  questionCount.textContent = `${currentQuestionIndex + 1}/${shuffledQuestions.length}`;
}

// Handle Check Answer Form Submission
quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (isAnswered) return;
  
  const userAnswer = answerInput.value.trim().toLowerCase();
  const currentQuestion = shuffledQuestions[currentQuestionIndex];
  const correctAnswer = currentQuestion.english.trim().toLowerCase();
  
  if (!userAnswer) return;
  
  if (userAnswer === correctAnswer) {
    // Correct Answer flow
    handleSuccess();
  } else {
    // Incorrect Answer flow
    handleFailure();
  }
});

function handleSuccess() {
  isAnswered = true;
  score += 1;
  scoreValue.textContent = score;
  
  feedbackText.textContent = "Luar biasa! Jawabanmu benar! 🎉";
  feedbackText.className = "feedback-text success";
  
  disableInputs();
  showNextButton();
}

function handleFailure() {
  attemptsLeft--;
  updateHeartsUI();
  
  // Trigger shake animation on input
  answerInput.classList.add("shake");
  setTimeout(() => {
    answerInput.classList.remove("shake");
  }, 500);
  
  if (attemptsLeft > 0) {
    feedbackText.textContent = `Salah! Sisa kesempatan: ${attemptsLeft}x lagi. Coba lagi!`;
    feedbackText.className = "feedback-text error";
    answerInput.value = "";
    answerInput.focus();
  } else {
    // 3 times failed flow
    isAnswered = true;
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    
    feedbackText.innerHTML = `Kesempatan habis! Jawaban yang benar adalah: <strong>${currentQuestion.english}</strong>`;
    feedbackText.className = "feedback-text correct-answer-reveal";
    
    disableInputs();
    showNextButton();
  }
}

function updateHeartsUI() {
  const hearts = heartsContainer.children;
  for (let i = 0; i < 3; i++) {
    if (i < attemptsLeft) {
      hearts[i].classList.add("active");
    } else {
      hearts[i].classList.remove("active");
    }
  }
}

function disableInputs() {
  answerInput.disabled = true;
  submitBtn.disabled = true;
}

function showNextButton() {
  nextBtn.classList.remove("hidden");
  nextBtn.focus();
}

// Handle Next Question Click
nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  
  if (currentQuestionIndex < shuffledQuestions.length) {
    loadQuestion();
  } else {
    // Quiz completed
    showQuizCompletion();
  }
});

function showQuizCompletion() {
  chapterBadge.textContent = "Selesai";
  categoryBadge.textContent = "Final";
  questionText.textContent = "Kuis Selesai!";
  
  feedbackText.innerHTML = `Selamat! Kamu menyelesaikan kuis dengan skor akhir <strong>${score}</strong> dari <strong>${shuffledQuestions.length}</strong> soal.`;
  feedbackText.className = "feedback-text success";
  
  heartsContainer.innerHTML = "";
  answerInput.classList.add("hidden");
  submitBtn.classList.add("hidden");
  nextBtn.classList.add("hidden");
  
  // Add a restart button
  const restartBtn = document.createElement("button");
  restartBtn.className = "btn btn-primary";
  restartBtn.style.width = "100%";
  restartBtn.textContent = "Mulai Kuis Lagi";
  restartBtn.addEventListener("click", () => {
    // Restore layout
    answerInput.classList.remove("hidden");
    submitBtn.classList.remove("hidden");
    heartsContainer.innerHTML = `
      <span class="heart active">❤️</span>
      <span class="heart active">❤️</span>
      <span class="heart active">❤️</span>
    `;
    initQuiz();
    restartBtn.remove();
  });
  
  document.querySelector(".quiz-interaction").appendChild(restartBtn);
}

// Run Kuis
window.onload = initQuiz;
