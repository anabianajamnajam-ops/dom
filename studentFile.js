const quizQuestions = [
    {
        question: "What is the capital of Pakistan?",
        options: ["Faisalabad", "Islamabad", "Karachi", "Lahore"],
        answer: "Islamabad"
    },
    {
        question: "2 + '2' equals?",
        options: ["44", "4", "22", "2"],
        answer: "22"
    },
    {
        question: "Which language is used for web pages?",
        options: ["Python", "HTML", "C++", "Java"],
        answer: "HTML"
    },
    {
        question: "Which tag is used for JavaScript?",
        options: ["<js>", "<script>", "<javascript>", "<code>"],
        answer: "<script>"
    },
    {
        question: "CSS stands for?",
        options: [
            "Cascading Style Sheets",
            "Color Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    }
];

let score = 0;
let current = 0;

function showQuestions() {
    let questionText = document.getElementById("questionText");
    let optionsList = document.getElementById("optionsList");
    let result = document.getElementById("result");


    let q = quizQuestions[current];
    questionText.innerText = q.question;
    optionsList.innerHTML = "";

}

showQuestions();


