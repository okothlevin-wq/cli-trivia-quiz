// trivia.js - CLI Trivia Quiz Game
// Run with: node trivia.js

const readline = require('readline');

// Create readline interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Trivia questions: array of objects
const questions = [
    {
        question: "What is the capital of France?",
        choices: ["A) Berlin", "B) Madrid", "C) Paris", "D) Rome"],
        correct: "C"
    },
    {
        question: "Which planet is known as the Red Planet?",
        choices: ["A) Venus", "B) Mars", "C) Jupiter", "D) Saturn"],
        correct: "B"
    },
    {
        question: "Who painted the Mona Lisa?",
        choices: ["A) Vincent van Gogh", "B) Pablo Picasso", "C) Leonardo da Vinci", "D) Michelangelo"],
        correct: "C"
    },
    {
        question: "What is the largest ocean on Earth?",
        choices: ["A) Atlantic Ocean", "B) Indian Ocean", "C) Arctic Ocean", "D) Pacific Ocean"],
        correct: "D"
    },
    {
        question: "In which year did the Titanic sink?",
        choices: ["A) 1912", "B) 1905", "C) 1920", "D) 1898"],
        correct: "A"
    }
];

let score = 0;
let currentQuestionIndex = 0;
let timeLeft = 15; // seconds per question
let timerInterval;

// Utility: Ask a question and return a Promise
function askQuestion(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

// Display a single question with choices
function displayQuestion() {
    const q = questions[currentQuestionIndex];
    console.clear(); // Clear screen for better UX
    console.log(`\n=== Trivia Quiz ===\n`);
    console.log(`Question ${currentQuestionIndex + 1}/${questions.length}`);
    console.log(`Time left: ${timeLeft} seconds\n`);
    console.log(q.question);
    q.choices.forEach(choice => console.log(choice));
    console.log();
}

// Start timer for each question
function startTimer() {
    timeLeft = 15;
    timerInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            console.log("\n⏰ Time's up!\n");
            handleAnswer(""); // Empty answer = wrong
        } else {
            // Refresh display to show updated timer
            displayQuestion();
            rl.prompt();
        }
    }, 1000);
}

// Handle user answer
async function handleAnswer(userAnswer) {
    clearInterval(timerInterval);
    const q = questions[currentQuestionIndex];
    const normalizedAnswer = userAnswer.trim().toUpperCase();

    let isCorrect = false;
    if (normalizedAnswer === q.correct) {
        isCorrect = true;
        score++;
        console.log("✅ Correct!\n");
    } else {
        console.log(`❌ Incorrect. The correct answer is ${q.correct}.\n`);
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        await new Promise(resolve => setTimeout(resolve, 2000)); // Pause for feedback
        askNextQuestion();
    } else {
        await new Promise(resolve => setTimeout(resolve, 2000));
        showFinalResults();
    }
}

// Ask the next question
function askNextQuestion() {
    displayQuestion();
    startTimer();

    askQuestion("Your answer (A/B/C/D): ")
        .then(answer => handleAnswer(answer))
        .catch(err => console.error(err));
}

// Show final score and feedback
function showFinalResults() {
    console.clear();
    console.log(`\n🎉 Quiz Complete! 🎉\n`);
    console.log(`You answered ${score} out of ${questions.length} questions correctly.\n`);

    const percentage = (score / questions.length) * 100;

    if (percentage === 100) {
        console.log("🏆 Perfect score! You're a trivia master!");
    } else if (percentage >= 80) {
        console.log("🌟 Excellent job!");
    } else if (percentage >= 60) {
        console.log("👍 Good effort!");
    } else {
        console.log("📚 Keep practicing – you'll get better!");
    }

    console.log(`\nThanks for playing!\n`);
    rl.close();
}

// Start the game
function startGame() {
    console.clear();
    console.log("Welcome to the CLI Trivia Quiz!\n");
    console.log("You will have 15 seconds to answer each question.");
    console.log("Let's begin!\n");

    askQuestion("Press ENTER to start the quiz...")
        .then(() => {
            currentQuestionIndex = 0;
            score = 0;
            askNextQuestion();
        });
}

// Bonus: Use array iteration method (map) to show summary (optional enhancement)
function showQuestionSummary() {
    console.log("\nQuestion Summary:");
    questions.map((q, index) => {
        console.log(`${index + 1}. ${q.question} → Correct: ${q.correct}`);
    });
}

// Start the game when script runs
startGame();