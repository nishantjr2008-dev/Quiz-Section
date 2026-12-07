const questions = [
    {
        text: 'Which tag is a heading?',
        choices: ['h1', 'p', 'div'],
        answer: 0
    },
    {
        text: 'Which language styles a page?',
        choices: ['CSS', 'SQL', 'C++'],
        answer: 0
    },
    {
        text: 'How many days in a week?',
        choices: ['5', '7', '9'],
        answer: 1
    }
];

let index = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreElement = document.getElementById('score');

function render() {
    // Display the current question
    questionElement.textContent = questions[index].text;

    // Clear previous answers and feedback
    answersElement.innerHTML = '';
    feedbackElement.textContent = '';

    // Reset answer status
    answered = false;

    // Hide Next button until an answer is selected
    nextButton.style.display = 'none';

    // Create answer buttons
    questions[index].choices.forEach((choice, i) => {
        const button = document.createElement('button');

        button.textContent = choice;

        button.onclick = () => {
            // Prevent answering more than once
            if (answered) return;

            answered = true;

            // Disable all answer buttons
            const buttons = answersElement.querySelectorAll('button');
            buttons.forEach(btn => btn.disabled = true);

            // Check the answer
            if (i === questions[index].answer) {
                score++;
                feedbackElement.textContent = 'Correct!';
            } else {
                feedbackElement.textContent = 'Incorrect!';
            }

            // Show Next button
            nextButton.style.display = 'inline-block';
        };

        answersElement.appendChild(button);
    });
}

// Next button functionality
nextButton.onclick = () => {
    // Require an answer before moving forward
    if (!answered) return;

    index++;

    // Check whether all questions are completed
    if (index >= questions.length) {
        questionElement.style.display = 'none';
        answersElement.style.display = 'none';
        nextButton.style.display = 'none';
        feedbackElement.style.display = 'none';

        scoreElement.textContent = `Final Score: ${score} / ${questions.length}`;
    } else {
        render();
    }
};

// Start the quiz
render();