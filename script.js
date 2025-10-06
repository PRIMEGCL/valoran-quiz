const startButton = document.getElementById('start-btn');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn');
const questionContainer = document.getElementById('quiz-container');
const startScreen = document.getElementById('start-screen');
const resultContainer = document.getElementById('result-container');
const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const scoreText = document.getElementById('score');
const currentQuestionEl = document.getElementById('current');

let shuffledQuestions, currentQuestionIndex, score;

const questions = [
  { question: "Quem venceu o VALORANT Champions 2025?", answers: [{ text: "Fnatic", correct: false }, { text: "NRG", correct: true }, { text: "DRX", correct: false }, { text: "Paper Rex", correct: false }] },
  { question: "Quem foi o MVP do Champions 2025?", answers: [{ text: "Ethan", correct: false }, { text: "brawk", correct: true }, { text: "kaajak", correct: false }, { text: "Alfajer", correct: false }] },
  { question: "Qual o prêmio total do Champions 2025?", answers: [{ text: "$1.500.000", correct: false }, { text: "$2.250.000", correct: true }, { text: "$1.000.000", correct: false }, { text: "$3.000.000", correct: false }] },
  { question: "Quantos times participaram do Champions 2025?", answers: [{ text: "12", correct: false }, { text: "16", correct: true }, { text: "14", correct: false }, { text: "20", correct: false }] },
  { question: "Onde foi sediado o Champions 2025?", answers: [{ text: "Londres", correct: false }, { text: "Paris", correct: true }, { text: "Seul", correct: false }, { text: "Los Angeles", correct: false }] },
  { question: "Qual time foi vice-campeão?", answers: [{ text: "Fnatic", correct: true }, { text: "LOUD", correct: false }, { text: "DRX", correct: false }, { text: "Liquid", correct: false }] },
  { question: "Quantos mapas teve a final?", answers: [{ text: "Best of 5", correct: true }, { text: "Best of 3", correct: false }, { text: "Best of 7", correct: false }, { text: "Best of 1", correct: false }] },
  { question: "Qual foi o mapa decisivo da final?", answers: [{ text: "Sunset", correct: false }, { text: "Ascent", correct: true }, { text: "Corrode", correct: false }, { text: "Lotus", correct: false }] },
  { question: "Placar final do mapa decisivo?", answers: [{ text: "13-10", correct: true }, { text: "13-5", correct: false }, { text: "13-8", correct: false }, { text: "13-3", correct: false }] },
  { question: "Qual time conquistou seu título mundial inédito?", answers: [{ text: "NRG", correct: true }, { text: "Fnatic", correct: false }, { text: "DRX", correct: false }, { text: "PRX", correct: false }] },
  { question: "Quem teve mais kills na final?", answers: [{ text: "brawk", correct: true }, { text: "Ethan", correct: false }, { text: "Alfajer", correct: false }, { text: "kaajak", correct: false }] },
  { question: "Em qual mapa a Fnatic fez uma virada?", answers: [{ text: "Corrode", correct: true }, { text: "Lotus", correct: false }, { text: "Sunset", correct: false }, { text: "Abyss", correct: false }] },
  { question: "Qual mapa a Fnatic venceu para empatar a série?", answers: [{ text: "Lotus", correct: true }, { text: "Ascent", correct: false }, { text: "Corrode", correct: false }, { text: "Sunset", correct: false }] },
  { question: "Quem teve ACS próximo de brawk?", answers: [{ text: "Alfajer", correct: true }, { text: "kaajak", correct: false }, { text: "Ethan", correct: false }, { text: "skuba", correct: false }] },
  { question: "Mapa menos escolhido na fase suíça?", answers: [{ text: "Abyss", correct: true }, { text: "Ascent", correct: false }, { text: "Lotus", correct: false }, { text: "Sunset", correct: false }] },
  { question: "Mapas com mais vitórias defensivas?", answers: [{ text: "Abyss e Sunset", correct: true }, { text: "Ascent e Lotus", correct: false }, { text: "Corrode e Haven", correct: false }, { text: "Bind e Sunset", correct: false }] },
  { question: "Quantos mapas a NRG perdeu nas semifinais?", answers: [{ text: "1", correct: true }, { text: "0", correct: false }, { text: "2", correct: false }, { text: "3", correct: false }] },
  { question: "Jogador mais consistente em kills?", answers: [{ text: "brawk", correct: true }, { text: "Ethan", correct: false }, { text: "mada", correct: false }, { text: "skuba", correct: false }] },
  { question: "Estilo de jogo famoso de brawk nas finais?", answers: [{ text: "Controller agressivo", correct: false }, { text: "Duelista", correct: false }, { text: "Sniper", correct: false }, { text: "Odin spam", correct: true }] },
  { question: "Quantos mapas NRG perdeu no torneio?", answers: [{ text: "4", correct: true }, { text: "2", correct: false }, { text: "5", correct: false }, { text: "6", correct: false }] },
  { question: "Em qual posição ficou a MIBR?", answers: [{ text: "5", correct: true }, { text: "6", correct: false }, { text: "4", correct: false }, { text: "7", correct: false }] },
  { question: "Quem foi o (segundo lugar MVP)?", answers: [{ text: "Kaajak", correct: false }, { text: "Aspas", correct: true }, { text: "Cortezia", correct: false }, { text: "Something", correct: false }] },
  { question: "Quem venceu o Champions de 2021?", answers: [{ text: "Gambit", correct: false }, { text: "Kru", correct: false }, { text: "Fnatic", correct: false }, { text: "Acend", correct: true }] },
  { question: "Quais os membros da Acend 2021?", answers: [{ text: "Starxo, Cned, Kiles, BONECOLD e Zeek", correct: true }, { text: "Starxo, Cned, Kiles, MONSTEERR e Vakk", correct: false }, { text: "Starxo, Cned, Roxie, MONSTEERR e Vakk", correct: false }, { text: "Starxo, Cned, L1nk, MONSTEERR e Vakk", correct: false }] },
{ question: "Quem foi o MVP do Champions de 2021?", answers: [{ text: "Cned", correct: false }, { text: "Starxo", correct: false }, { text: "Redgar", correct: false }, { text: "Zeek", correct: true }] },
];

startButton.addEventListener('click', startQuiz);
nextButton.addEventListener('click', () => {
  currentQuestionIndex++;
  setNextQuestion();
});

restartButton.addEventListener('click', () => {
  resultContainer.classList.add('hide');
  startScreen.classList.remove('hide');
});

function startQuiz() {
  startScreen.classList.add('hide');
  questionContainer.classList.remove('hide');
  shuffledQuestions = questions.sort(() => Math.random() - 0.5);

  currentQuestionIndex = 0;
  score = 0;
  setNextQuestion();
}

function setNextQuestion() {
  resetState();
  showQuestion(shuffledQuestions[currentQuestionIndex]);
  currentQuestionEl.innerText = currentQuestionIndex + 1;
}

function showQuestion(question) {
  questionElement.innerText = question.question;
  question.answers.forEach(answer => {
    const button = document.createElement('button');
    button.innerText = answer.text;
    button.classList.add('btn');
    if (answer.correct) button.dataset.correct = answer.correct;
    button.addEventListener('click', selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add('hide');
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === "true";
  if (correct) score++;
  Array.from(answerButtons.children).forEach(button => {
    button.disabled = true;
    if (button.dataset.correct === "true") button.classList.add('correct');
    else button.classList.add('wrong');
  });
  if (currentQuestionIndex < shuffledQuestions.length - 1) {
    nextButton.classList.remove('hide');
  } else {
    showResult();
  }
}

function showResult() {
  questionContainer.classList.add('hide');
  resultContainer.classList.remove('hide');
  scoreText.innerText = `Você acertou ${score} de ${questions.length} perguntas!`;
}
