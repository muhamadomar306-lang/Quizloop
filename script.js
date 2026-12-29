const quizzes = [
    [
        {
            q: "What is the largest planet?",
            a: ["Earth", "Jupiter", "Mars"],
            c: 1
        },
        {
            q: "What is the capital of France?",
            a: ["Paris", "Rome", "Berlin"],
            c: 0
        },
        {
            q: "How many days are in a week?",
            a: ["5", "7", "9"],
            c: 1
        }
    ],

    [
        {
            q: "What do you enjoy most?",
            a: ["Socializing", "Quiet time"],
            c: null
        },
        {
            q: "What is your ideal weekend?",
            a: ["Meeting friends", "Relaxing at home"],
            c: null
        }
    ],

    [
        {
            q: "Who makes Xbox?",
            a: ["Sony", "Microsoft", "Nintendo"],
            c: 1
        },
        {
            q: "Who is Mario's brother?",
            a: ["Luigi", "Link", "Kirby"],
            c: 0
        },
        {
            q: "What are Minecraft's main building units?",
            a: ["Blocks", "Coins", "Cards"],
            c: 0
        }
    ],

    [
        {
            q: "What is the largest ocean?",
            a: ["Atlantic", "Pacific", "Indian"],
            c: 1
        },
        {
            q: "Which element has the symbol Au?",
            a: ["Gold", "Silver", "Iron"],
            c: 0
        },
        {
            q: "What is 12 × 12?",
            a: ["124", "144", "164"],
            c: 1
        }
    ]
];

const panel = document.getElementById("quiz-panel");

document.querySelectorAll(".play-button").forEach(button => {
    button.addEventListener("click", () => {
        startQuiz(Number(button.dataset.quiz));
    });
});

function startQuiz(id) {
    let step = 0;
    let score = 0;
    let social = 0;

    const questions = quizzes[id];

    panel.hidden = false;

    function showQuestion() {
        panel.replaceChildren();

        const progress = document.createElement("progress");
        progress.max = questions.length;
        progress.value = step;
        progress.setAttribute("aria-label", "Quiz progress");
        panel.appendChild(progress);

        const title = document.createElement("h2");

        if (step === questions.length) {
            if (id === 1) {
                title.textContent = social === 1
                    ? "You enjoy a mix of social and quiet time!"
                    : social === 2
                    ? "You enjoy social activities!"
                    : "You enjoy quiet time!";
            } else {
                title.textContent =
                    `Finished! Score: ${score}/${questions.length}`;
            }

            panel.appendChild(title);

            const retry = document.createElement("button");
            retry.textContent = "Play Again";

            retry.onclick = () => startQuiz(id);

            panel.appendChild(retry);

            const back = document.createElement("button");
            back.textContent = "Back to Quizzes";

            back.onclick = () => {
                panel.hidden = true;
                document.getElementById("quizzes").scrollIntoView();
            };

            panel.appendChild(back);
            return;
        }

        const item = questions[step];

        title.textContent = `${step + 1}. ${item.q}`;
        panel.appendChild(title);

        item.a.forEach((answer, index) => {
            const choice = document.createElement("button");
            choice.textContent = answer;

            choice.onclick = () => {
                if (item.c !== null && index === item.c) {
                    score++;
                }

                if (id === 1 && index === 0) {
                    social++;
                }

                step++;
                showQuestion();
            };

            panel.appendChild(choice);
        });
    }

    showQuestion();
    panel.scrollIntoView({ behavior: "smooth" });
}