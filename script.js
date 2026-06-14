// SOUND EFFECTS
const correctSound = new Audio("sounds/correct.mp3");
const wrongSound = new Audio("sounds/wrong.mp3");

// QUIZ DATA
const quizData = {

html: [
{
question: "What does HTML stand for?",
answers: [
{text: "Hyper Text Markup Language", correct: true},
{text: "Home Tool Markup Language", correct: false},
{text: "Hyper Transfer Machine Language", correct: false},
{text: "Hyper Tool Markup Language", correct: false}
]
},
{
question: "Which tag creates a hyperlink?",
answers: [
{text: "<a>", correct: true},
{text: "<link>", correct: false},
{text: "<href>", correct: false},
{text: "<url>", correct: false}
]
},
{
question: "Which tag inserts an image?",
answers: [
{text: "<img>", correct: true},
{text: "<image>", correct: false},
{text: "<pic>", correct: false},
{text: "<src>", correct: false}
]
},
{
question: "HTML is mainly used for?",
answers: [
{text: "Structure", correct: true},
{text: "Styling", correct: false},
{text: "Database", correct: false},
{text: "Animation", correct: false}
]
},
{
question: "HTML file extension is?",
answers: [
{text: ".html", correct: true},
{text: ".css", correct: false},
{text: ".js", correct: false},
{text: ".java", correct: false}
]
}
],

css: [
{
question: "CSS stands for?",
answers: [
{text: "Cascading Style Sheets", correct: true},
{text: "Creative Style Sheets", correct: false},
{text: "Computer Style Sheets", correct: false},
{text: "Color Style Sheets", correct: false}
]
},
{
question: "Which property changes text color?",
answers: [
{text: "color", correct: true},
{text: "font-color", correct: false},
{text: "text-color", correct: false},
{text: "background", correct: false}
]
},
{
question: "Which property changes background color?",
answers: [
{text: "background-color", correct: true},
{text: "bgcolor", correct: false},
{text: "background", correct: false},
{text: "font-color", correct: false}
]
},
{
question: "Which symbol selects a class?",
answers: [
{text: ".", correct: true},
{text: "#", correct: false},
{text: "*", correct: false},
{text: "@", correct: false}
]
},
{
question: "CSS is used for?",
answers: [
{text: "Styling", correct: true},
{text: "Programming", correct: false},
{text: "Database", correct: false},
{text: "Hosting", correct: false}
]
}
],

js: [
{
question: "JavaScript is used for?",
answers: [
{text: "Interactivity", correct: true},
{text: "Structure", correct: false},
{text: "Database", correct: false},
{text: "Storage", correct: false}
]
},
{
question: "Which keyword declares a variable?",
answers: [
{text: "let", correct: true},
{text: "define", correct: false},
{text: "value", correct: false},
{text: "varr", correct: false}
]
},
{
question: "Which function prints output?",
answers: [
{text: "console.log()", correct: true},
{text: "show()", correct: false},
{text: "print()", correct: false},
{text: "display()", correct: false}
]
},
{
question: "JavaScript file extension?",
answers: [
{text: ".js", correct: true},
{text: ".java", correct: false},
{text: ".css", correct: false},
{text: ".html", correct: false}
]
},
{
question: "Who developed JavaScript?",
answers: [
{text: "Netscape", correct: true},
{text: "Google", correct: false},
{text: "Microsoft", correct: false},
{text: "Apple", correct: false}
]
}
]

};

// VARIABLES
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;

// ELEMENTS
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answerButtons");
const nextBtn = document.getElementById("nextBtn");

// START QUIZ
function startQuiz(category) {

questions = quizData[category];

currentQuestionIndex = 0;
score = 0;

document.getElementById("categoryScreen").classList.add("hidden");
document.getElementById("quizScreen").classList.remove("hidden");

showQuestion();
}

// SHOW QUESTION
function showQuestion() {

resetState();

const currentQuestion = questions[currentQuestionIndex];

document.getElementById("questionCount").innerText =
`Question ${currentQuestionIndex + 1}/${questions.length}`;

questionElement.innerText = currentQuestion.question;

currentQuestion.answers.forEach(answer => {

const button = document.createElement("button");

button.innerText = answer.text;
button.classList.add("answer-btn");

button.addEventListener("click", () => {
selectAnswer(button, answer.correct);
});

answerButtons.appendChild(button);

});

updateProgressBar();
startTimer();
}

// RESET
function resetState() {

clearInterval(timer);

answerButtons.innerHTML = "";

nextBtn.style.display = "none";
}

// TIMER
function startTimer() {

timeLeft = 15;

document.getElementById("timer").innerText =
`⏳ ${timeLeft}s`;

timer = setInterval(() => {

timeLeft--;

document.getElementById("timer").innerText =
`⏳ ${timeLeft}s`;

if(timeLeft <= 0){

clearInterval(timer);

currentQuestionIndex++;

if(currentQuestionIndex < questions.length){
showQuestion();
}else{
showResult();
}

}

},1000);
}

// SELECT ANSWER
function selectAnswer(button, correct) {

clearInterval(timer);

if(correct){

button.classList.add("correct");
score++;

try{
correctSound.play();
}catch(e){}

}else{

button.classList.add("wrong");

try{
wrongSound.play();
}catch(e){}

}

Array.from(answerButtons.children).forEach(btn => {
btn.disabled = true;
});

nextBtn.style.display = "inline-block";
}

// NEXT BUTTON
nextBtn.addEventListener("click", () => {

currentQuestionIndex++;

if(currentQuestionIndex < questions.length){

showQuestion();

}else{

showResult();

}

});

// PROGRESS BAR
function updateProgressBar() {

const progress =
((currentQuestionIndex + 1) / questions.length) * 100;

document.getElementById("progressBar").style.width =
progress + "%";
}

// SHOW RESULT
function showResult() {

document.getElementById("quizScreen").classList.add("hidden");
document.getElementById("resultScreen").classList.remove("hidden");

const percentage =
Math.round((score / questions.length) * 100);

document.getElementById("finalScore").innerText =
`Score: ${score}/${questions.length}`;

document.getElementById("percentage").innerText =
`Percentage: ${percentage}%`;

let message = "";

if(percentage >= 90){
message = "🏆 Excellent!";
}
else if(percentage >= 70){
message = "👍 Good Job!";
}
else{
message = "📚 Keep Practicing!";
}

document.getElementById("message").innerText = message;

// HIGH SCORE
let highScore =
localStorage.getItem("highScore") || 0;

if(score > highScore){

localStorage.setItem("highScore", score);
highScore = score;

}

document.getElementById("highScore").innerText =
highScore;

// CONFETTI
if(percentage >= 80){

confetti({
particleCount: 250,
spread: 180,
origin: { y: 0.6 }
});

}
}

// RESTART
function restartQuiz() {
location.reload();
}

// DARK MODE
document.getElementById("themeToggle")
.addEventListener("click", () => {

document.body.classList.toggle("dark");

const btn =
document.getElementById("themeToggle");

if(document.body.classList.contains("dark")){
btn.innerText = "☀️ Light Mode";
}else{
btn.innerText = "🌙 Dark Mode";
}

});