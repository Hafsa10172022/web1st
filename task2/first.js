(function () {

    const colors = ["red", "blue", "green", "yellow"];
    const buttons = document.querySelectorAll(".btn");
    const resultDiv = document.getElementById("result");

    let gameSequence = [];
    let userSequence = [];
    let userTurn = false;

    function playSound() {
    const sound = document.getElementById("funnySound");
    sound.currentTime = 0;   // restart sound if clicked fast
    sound.play();
} 
    function flashButton(color) {
        const btn = document.querySelector(`[data-color="${color}"]`);
        btn.classList.add("active");
        playSound();

        setTimeout(() => {
            btn.classList.remove("active");
        }, 400);
    }
    function generateSequence() {
        for (let i = 0; i < 3; i++) {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            gameSequence.push(randomColor);
        }
    }
    
    function showSequence() {
        let i = 0;

        const interval = setInterval(() => {
            flashButton(gameSequence[i]);
            i++;

            if (i >= gameSequence.length) {
                clearInterval(interval);
                userTurn = true;
            }
        }, 800);
    }

    function checkSequence() {
        const isCorrect = gameSequence.every((color, index) => color === userSequence[index]);

        resultDiv.textContent = isCorrect
            ? "Correct Sequence!"
            : "Incorrect Sequence!";
    }

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            if (!userTurn) return;

            const color = this.dataset.color;
            flashButton(color);
            userSequence.push(color);

            if (userSequence.length === 3) {
                userTurn = false;
                checkSequence();
            }
        });
    });

    function init() {
        generateSequence();
        setTimeout(showSequence, 500);
    }

    init();

})();