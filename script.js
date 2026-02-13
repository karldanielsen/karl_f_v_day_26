(function () {
  const askScreen = document.getElementById("ask-screen");
  const introScreen = document.getElementById("intro-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const failureScreen = document.getElementById("failure-screen");
  const noScreen = document.getElementById("no-screen");
  const btnYes = document.getElementById("btn-yes");
  const btnOkay = document.getElementById("btn-okay");
  const quizContainer = document.getElementById("quiz-container");

  // Quiz data: question, 4 answers, correctIndex (0–3), image (shown on Correct! page)
  const quizQuestions = [
    {
      question: "Where was our first date?",
      answers: ["Good Bar", "Good Room", "French Film Festival", "Forma Pasta Factory"],
      correctIndex: 3,
      image: "./forma.jpeg", // e.g. "img/question1.jpg" — shown after correct answer
    },
    {
      question: "When is our anniversary?",
      answers: ["March 3rd", "February 4th", "November 23rd", "March 6th"],
      correctIndex: 0,
      image: "./cozy.webp", // e.g. "img/question1.jpg" — shown after correct answer
    },
    {
      question: "What is my favorite season?",
      answers: ["Winter", "Spring", "Summer", "Fall"],
      correctIndex: 3,
      image: "./fall.jpg", // e.g. "img/question1.jpg" — shown after correct answer
    },
    {
      question: "When is my birthday?",
      answers: ["January 1st", "November 28th", "December 25th", "March 22nd"],
      correctIndex: 1,
      image: "./bday.jpg", // e.g. "img/question1.jpg" — shown after correct answer
    },
    {
      question: "How much do I love you?",
      answers: ["5", "7", "100", "100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"],
      correctIndex: 3,
      image: "", // e.g. "img/question1.jpg" — shown after correct answer
    },
  ];

  let currentQuestionIndex = 0;

  const main = document.querySelector("main");

  function showScreen(active) {
    [askScreen, introScreen, quizScreen, failureScreen, noScreen].forEach(function (el) {
      el.classList.remove("active");
      el.setAttribute("hidden", "");
    });
    active.classList.add("active");
    active.removeAttribute("hidden");
    if (active === quizScreen) {
      main.classList.add("quiz-active");
    } else {
      main.classList.remove("quiz-active");
    }
  }

  function renderQuestion() {
    const q = quizQuestions[currentQuestionIndex];
    if (!q) {
      quizContainer.innerHTML = "<p class='quiz-placeholder'>No questions yet — add some to <code>quizQuestions</code> in script.js!</p>";
      return;
    }
    const answersHtml = q.answers
      .map(function (a, i) {
        return '<button type="button" class="btn btn-answer" data-index="' + i + '">' + a + "</button>";
      })
      .join("");
    quizContainer.innerHTML =
      '<div class="quiz-question">' +
      '<p class="quiz-question-text">' +
      q.question +
      "</p>" +
      '<div class="quiz-answers">' +
      answersHtml +
      "</div>" +
      "</div>";
    quizContainer.querySelectorAll(".btn-answer").forEach(function (btn) {
      btn.addEventListener("click", onAnswerClick);
    });
  }

  function showCorrectPage() {
    const q = quizQuestions[currentQuestionIndex];
    const imgHtml = q.image
      ? '<img class="quiz-image" src="' + q.image + '" alt="">'
      : "";
    quizContainer.innerHTML =
      '<div class="quiz-feedback">' +
      imgHtml +
      '<p class="quiz-correct-text">Correct!</p>' +
      '<button type="button" class="btn btn-next">Next</button>' +
      "</div>";
    quizContainer.querySelector(".btn-next").addEventListener("click", onNextClick);
  }

  function onAnswerClick(e) {
    const chosen = parseInt(e.target.getAttribute("data-index"), 10);
    const q = quizQuestions[currentQuestionIndex];
    if (chosen === q.correctIndex) {
      showCorrectPage();
    } else {
      showScreen(failureScreen);
    }
  }

  function showFinalPage() {
    quizContainer.innerHTML =
      '<div class="quiz-feedback quiz-final">' +
      '<p class="quiz-final-text">You passed the quiz Valentine!</p>' +
      '<div class="quiz-final-frame">' +
      '<span class="heart heart-tl" aria-hidden="true">♥</span>' +
      '<span class="heart heart-tr" aria-hidden="true">♥</span>' +
      '<span class="heart heart-bl" aria-hidden="true">♥</span>' +
      '<span class="heart heart-br" aria-hidden="true">♥</span>' +
      '<span class="heart heart-ml" aria-hidden="true">♥</span>' +
      '<span class="heart heart-mr" aria-hidden="true">♥</span>' +
      '<span class="heart heart-tm" aria-hidden="true">♥</span>' +
      '<span class="heart heart-bm" aria-hidden="true">♥</span>' +
      '<div class="quiz-final-images">' +
      '<img class="quiz-final-image" src="./love.png" alt="">' +
      '</div>' +
      '</div>' +
      '<p class="quiz-final-text">I love you, Francesca!</p>' +
      "</div>";
  }

  function onNextClick() {
    currentQuestionIndex += 1;
    if (currentQuestionIndex < quizQuestions.length) {
      renderQuestion();
    } else {
      showFinalPage();
    }
  }

  function startQuiz() {
    currentQuestionIndex = 0;
    renderQuestion();
  }

  document.getElementById("btn-no").addEventListener("click", function () {
    showScreen(noScreen);
  });

  btnYes.addEventListener("click", function () {
    showScreen(introScreen);
  });

  btnOkay.addEventListener("click", function () {
    showScreen(quizScreen);
    startQuiz();
  });

  document.getElementById("btn-refresh").addEventListener("click", function () {
    location.reload();
  });

  document.getElementById("btn-no-refresh").addEventListener("click", function () {
    location.reload();
  });
})();
