//Dom elements
const start_screen = document.getElementById("start-screen");
const quiz_screen = document.getElementById("quiz-screen");
const result_screen = document.getElementById("result-screen");
const start_button = document.getElementById("start-btn");
const question_text = document.getElementById ("question-text");
const answers_container = document.getElementById("answers-container");
const current_question_span = document.getElementById("current-question");
const total_questions_span = document.getElementById("total-question");
const score_span = document.getElementById("score");
const final_score_span = document.getElementById("final-score");
const max_score_span = document.getElementById("max-score");
const result_message = document.getElementById("result-message");
const restart_button = document.getElementById("restart-btn");
const progress_bar = document.getElementById("progress");

const quiz_questions = [
    { 
        question: "what is the capital of france?",
         answers: [
            {text: "London", correct: false},
            {text: "Berlin", correct: false},
            {text: "Paris", correct: true},
            {text: "Madrid", correct: false},  
        ],
    },

    {
        question: "Which planet is known as the red planet?",
         answers: [
            {text: "Vensu", correct: false},
            {text: "Mars", correct: true},
            {text: "Satrun", correct: false},
            {text: "Jupitor", correct: false},  
        ],
    }, 

    {
        question: "What is the laargest ocean on earth?",
         answers: [
            {text: "Atlantic", correct: false},
            {text: "Indian", correct: false},
            {text: "Arctic", correct: false},
            {text: "Pacific", correct: true},  
        ],
    }, 

    {
        question: "Which of these is NOT a programming language?",
         answers: [
            {text: "Java", correct: false},
            {text: "Python", correct: false},
            {text: "Banana", correct: true},
            {text: "Java Script", correct: false},  
        ],
    }, 

    {
        question: "What is the chemical symbol for gold?",
         answers: [
            {text: "Go", correct: false},
            {text: "Gd", correct: false},
            {text: "Au", correct: true},
            {text: "Ag", correct: false},  
        ],
    }, 
];

//quiz state vars

let current_question_index = 0;
let score = 0;
let answers_disabled = false;

total_questions_span.textContent = quiz_questions.length;
max_score_span.textContent = quiz_questions.length;

// event listners
start_button.addEventListener("click", start_quiz);
restart_button.addEventListener("click", restart_quiz);

function start_quiz() {
   //  reset variables
   current_question_index = 0;
   score_span.textContent = 0;

   start_screen.classList.remove("active");
   quiz_screen.classList.add("active");

   showQuestion();
}

function showQuestion() {
    // reset state

    answers_disabled = false

    const current_question = quiz_questions[current_question_index]

    current_question_span.textContent = current_question_index + 1

    const progress_percent = (current_question_index/quiz_questions.length) * 100;
    progress_bar.style.width = progress_percent + "%"

    question_text.textContent = current_question.question

    // todo: explain this in a second
    answers_container.innerHTML = "";

    current_question.answers.forEach (answer => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")

        // what is dataset? it is a property of the button element 
        // that allows you to store custom data

        button.dataset.correct = answer.correct

        button.addEventListener("click", select_answer)

        answers_container.appendChild(button);
    })
}

function select_answer(event) {
    // optimization check

    if(answers_disabled) return

    answers_disabled = true

    const select_button = event.target;
    const is_correct = select_button.dataset.correct === "true";

    Array.from(answers_container.children).forEach((button) => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === select_button){
            button.classList.add("incorrect");
        }
    });

    if(is_correct) {
     score++;
     score_span.textContent = score
    }

    setTimeout (() => {
     current_question_index++;

     // check if there are more question or if the quiz is over
     if(current_question_index < quiz_questions.length) {
        showQuestion()
     } else {
        show_results()
     }

    },1000)
}

function show_results () {
    quiz_screen.classList.remove("active")
    result_screen.classList.add("active")

    final_score_span.textContent = score;

    const percentage = (score/quiz_questions.length) * 100

    if(percentage === 100){
        result_message.textContent = "perfct! you are a genius!";
    } else if (percentage >= 80){
        result_message.textContent = "Great job! you know your stuff!";
    } else if (percentage >= 60){
        result_message.textContent = "Good effort! Keep learning!";
    }else if (percentage>= 40){
        result_message.textContent = "Not bad! Try again to improve!";
    } else {
        result_message.textContent = "Keep studying! you'll get better";
    }

}

function restart_quiz() {
    result_screen.classList.remove("active");
    start_quiz();
}
