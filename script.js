// START SURPRIS//

function startSurprise() {
    document.getElementById("roast")
        .scrollIntoView({ behavior: "smooth" });

    partyTime();
}


// PYTHON ROAST API

function getRoast() {

    const roastText = document.getElementById("roastText");

    const roasts = [
        "thookam over anything! 😂",
        "You are the CEO of family 🤣",
        "still childish! 😭",
        "minieature colletor! 😂",
        "having positivity even in serupadis! 😂",
        "little princess has changed a mature girl! 🏆",
        "don't trust anyone and you still crying for the person",
        "You fight like a lion and sleep like a panda! 🐼",
    ];

    const randomIndex = Math.floor(Math.random() * roasts.length);

    roastText.innerText = roasts[randomIndex];
}


// BIRTHDAY CAKE

function blowCandles() {

    document.getElementById("flames").style.display = "none";

    document.getElementById("wishMessage").innerText =
        "Your wish has been sent to the universe! 💖✨";

    partyTime();
}


// PHOTO GALLERY

function previewImage(event, number) {

    const file = event.target.files[0];

    if (!file) return;

    const image = document.getElementById(
        "photo" + number
    );

    const label = document.getElementById(
        "label" + number
    );

    const reader = new FileReader();

    reader.onload = function(e) {

        image.src = e.target.result;
        label.style.display = "none";

    };

    reader.readAsDataURL(file);
}


// SISTER QUIZ

function answerQuiz(number) {

    const result =
        document.getElementById("quizResult");

    const answers = {
        1: "Correct! Professional troublemaker! 😂",
        2: "Correct! The family queen has spoken! 😁",
        3: "Obviously! Royal behaviour! 👑"
    };

    result.innerText = answers[number];

    partyTime();
}


// PARTY CONFETTI

function partyTime() {

    const colors = [
        "#ff78bd",
        "#c28aff",
        "#ffe08a",
        "#ffffff",
        "#8ce6dc"
    ];

    for (let i = 0; i < 120; i++) {

        const confetti =
            document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4500);
    }
}


// LOAD FIRST ROAST

window.addEventListener("DOMContentLoaded", getRoast);