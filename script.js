// // ===== DATA =====
const questions = [
    {
        question: "Which is the largest animal in the world?", // Fixed: "larget" → "largest"
        answers: [
            { text: "Shark", correct: false}, // Fixed: "Text" → "text" (lowercase for consistency)
            { text: "Blue Whale", correct: true}, // Fixed: "blue white" → "Blue Whale"
            { text: "Elephant", correct: false},
            { text: "Giraffe", correct: false},
        ]
    },
    {
        question: "Which is the tallest animal in the world?",
        answers: [
            { text: "Shark", correct: false},
            { text: "Blue Whale", correct: false},
            { text: "Elephant", correct: false}, // Fixed: "elephat" → "Elephant"
            { text: "Giraffe", correct: true},
        ]
    },
    {
        question: "Which is the largest continent in the world?", // Fixed: "larget" → "largest"
        answers: [
            { text: "Africa", correct: false},
            { text: "Europe", correct: false}, // Fixed: "europ" → "Europe"
            { text: "Asia", correct: true},
            { text: "North America", correct: false},
        ]
    },
    {
        question: "Which is the capital city of Egypt?",
        answers: [
            { text: "Cairo", correct: true},
            { text: "Alexandria", correct: false}, // Fixed: "blue white" → proper answer
            { text: "Giza", correct: false}, // Fixed: "elephat" → proper answer
            { text: "Luxor", correct: false}, // Fixed: "giraffe" → proper answer
        ]
    }
]; 

// ===== DOM ELEMENTS =====
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

// ===== STATE VARIABLES =====
let currentQuestionIndex = 0;
let score = 0;

// ===== FUNCTIONS =====

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next"; // Fixed: "innerhtml" → "innerHTML" (case-sensitive!)
    showQuestion();
}

function showQuestion() {
    resetState(); // Fixed: "restState" → "resetState"
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    // Fixed: Removed line break in middle of statement
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button"); // Fixed: "currentElement" → "createElement"
        button.innerHTML = answer.text; // Fixed: "Text" → "text" (lowercase)
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer); // Fixed: "addEventlistner" → "addEventListener"
    }); 
}

function resetState() { // Fixed: "restState" → "resetState"
    nextButton.style.display = "none";
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild); // Fixed: "appendChild" → "removeChild"
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState(); // Fixed: "restState" → "resetState"
    // Fixed: Used backticks for template literals instead of single quotes
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again"; // Fixed: capitalization
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

// Fixed: Removed comma after "click", added proper arrow function
nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();

/* 
====================================
DETAILED BUG EXPLANATIONS:
====================================

1. **Spelling Errors in Data:**
   - "larget" → "largest" (typo in questions)
   - "blue white" → "Blue Whale" (incorrect animal name)
   - "elephat" → "Elephant" (typo)
   - "europ" → "Europe" (typo)
   - Wrong answers in Egypt question (had animal names instead of cities)

2. **Case Sensitivity Errors:**
   - "innerhtml" → "innerHTML" (JavaScript is case-sensitive!)
   - "Text" → "text" (inconsistent property naming)
   - "addEventlistner" → "addEventListener" (typo)

3. **Wrong Method Names:**
   - "document.currentElement" → "document.createElement"
   - "restState" → "resetState" (inconsistent naming)

4. **Logic Error in resetState():**
   - Used "appendChild" when should use "removeChild"
   - appendChild adds elements, removeChild removes them
   - This would cause buttons to accumulate instead of clearing

5. **Template Literal Syntax:**
   - Used single quotes 'you scored ${score}...' 
   - Should use backticks `You scored ${score}...`
   - Single quotes treat ${} as literal text, not variables

6. **Event Listener Syntax:**
   - Had comma after "click": addEventListener("click"),
   - Should be: addEventListener("click", () => {})
   - The comma breaks the syntax

7. **Line Break in Statement:**
   - Had: currentQuestion.
     question
   - Should be on one line or properly concatenated
   - JavaScript can break on unexpected line breaks

====================================
IMPACT OF BUGS:
====================================
- Most bugs would cause the app to completely fail
- Console would show errors like "undefined is not a function"
- Buttons wouldn't be created or cleared properly
- Score wouldn't display correctly
- Event listeners wouldn't attach

All bugs are now fixed and the quiz should work perfectly!
*/