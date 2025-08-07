const questions = [
  {
    question: "Azərbaycanın paytaxtı hansıdır?",
    options: ["Zaqatala", "Bakı", "Sumqayıt"],
    correct: 0
  },
  {
    question: "Sahibin ən sevdiyi qapı növü hansıdır?",
    options: ["Çöl qapısı", "Test qapısı", "Mətbəx qapısı"],
    correct: 1
  },
  {
    question: "Sevinc səhv qapını seçsə, nə olar?",
    options: ["Qapı qırılar", "Oyundan çıxar", "Səkinə gülər"],
    correct: 2
  },
  {
    question: "1 + 1 = ?",
    options: ["2", "11", "Pencək"],
    correct: 2
  },
  {
    question: "Səkinə səhv cavab verəndə nə edir?",
    options: ["Ağlayır", "Yenidən klikləyir", "Sevinci günahlandırır"],
    correct: 2
  },
  {
    question: "Bakı haradadır?",
    options: ["Azərbaycanda", "Afrikada", "Marsda"],
    correct: 2
  },
  {
    question: "Qaranlıqda ən yaxşı dost kimdir?",
    options: ["Sevinc", "Lampa", "Pikachu"],
    correct: 0
  },
  {
    question: " Hansı qapı heç vaxt açılmır??",
    options: ["Giriş qapısı", "Qapıçı", "Çıxış qapısı"],
    correct: 1
  },
  {
    question: "Sevinc hansı fənni sevir?",
    options: ["Riyaziyyat", "Fizika", "Qapıologiya"],
    correct: 2
  },
  {
    question: "Sevinc nə üçün günəş kimi işıqlıdır?",
    options: ["Çünki onun təbəssümü çox gözəldir", "Çünki o çox sakitdir", "aaaaa Salaak"],
    correct: 0
  },
  {
    question: "Zarafat nədir?",
    options: ["Dərs", "Gülüş səbəbi", "Yuxu"],
    correct: 1
  },
  {
    question: "Günəş hansı planetin ətrafında fırlanır?",
    options: ["Yer", "Səkinə", "Ay"],
    correct: 1
  },
  {
    question: "Sahib hansı ixtisası oxuyur?",
    options: ["Qapı mühəndisliyi", "Tibb", "Rəssamlıq"],
    correct: 0
  },
  {
    question: "Səkinə dostları arasında niyə hər zaman ən çox sevilir?",
    options: ["Aaaay şapşikkkkk", "Çünki o həmişə dürüstdür", "Çünki o tez-tez əsəbiləşir"],
    correct: 1
  },
  {
    question: "Oyunun sonunda nə olacaq?",
    options: ["Konfeti", "Sürpriz", "Hamısı"],
    correct: 2
  },
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const doors = document.querySelectorAll(".door");
const messageEl = document.getElementById("message");
const nextBtn = document.getElementById("nextButton");
const scoreBox = document.getElementById("scoreBox");

function loadQuestion() {
  const q = questions[current];
  questionEl.textContent = `Sual ${current + 1}: ${q.question}`;
  messageEl.textContent = "";
  doors.forEach((door, index) => {
    door.classList.remove("correct", "wrong");
    door.querySelector(".option-text").textContent = q.options[index];
    door.style.pointerEvents = "auto";
  });
  nextBtn.style.display = "none";
}

function handleAnswer(index) {
  const q = questions[current];
  const correctIndex = q.correct;

  doors.forEach((door, i) => {
    door.style.pointerEvents = "none";
    if (i === correctIndex) door.classList.add("correct");
    else if (i === index) door.classList.add("wrong");
  });

  if (index === correctIndex) {
    messageEl.textContent = "✅ Doğrudur! Sən əjdahasan.";
    score++;
  } else {
    const funnyMessages = [
      " Aşko bunu necee sehv ede bilersen ",
      " Sözüm yoxduda sene ",
      " Get ASAN xidmətə",
      " Sərfdi səRF  ",
      " Salaaaaaaaaam natarsan",
    ];
    const randomMsg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
    messageEl.innerHTML = `❌ Yanlış! Düz cavab: <b>${q.options[correctIndex]}</b><br><small style="color:#facc15;">${randomMsg}</small>`;
  }

  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  current++;
  if (current >= questions.length) {
    showScore();
  } else {
    loadQuestion();
    nextBtn.style.display = "none";
  }
}

function showScore() {
  questionEl.textContent = "Təbriklər! Oyunu bitirdin!";
  messageEl.textContent = "";
  scoreBox.textContent = `Sənin nəticən: ${score} / ${questions.length}`;
  nextBtn.style.display = "none";
  doors.forEach(door => door.style.display = "none");

  // Konfeti effekti (yalnız yazı ilə)
  const confetti = document.createElement("div");
  confetti.innerHTML = "🎉🎊 SUPER! 🎊🎉";
  confetti.style.fontSize = "40px";
  confetti.style.marginTop = "20px";
  confetti.style.color = "#facc15";
  scoreBox.appendChild(confetti);
  scoreBox.style.display = "block";
}

// Event listener-lər
doors.forEach((door, index) => {
  door.addEventListener("click", () => handleAnswer(index));
});

nextBtn.addEventListener("click", nextQuestion);

// İlk sualı yüklə
loadQuestion();
