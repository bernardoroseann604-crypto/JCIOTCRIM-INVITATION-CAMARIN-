/* =========================
   ELEMENTS
========================= */

const envelopeScreen = document.getElementById("envelope-screen");
const invitationScreen = document.getElementById("invitation-screen");
const finalScreen = document.getElementById("final-screen");

const openBtn = document.getElementById("open-btn");
const continueBtn = document.getElementById("continue-btn");

const popup = document.getElementById("question-popup");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const popupMessage = document.getElementById("popup-message");

const confettiCanvas = document.getElementById("confetti-canvas");

/* =========================
   OPEN ENVELOPE
========================= */

openBtn.addEventListener("click", () => {

    envelopeScreen.style.display = "none";
    invitationScreen.style.display = "flex";

});

/* =========================
   SHOW QUESTION
========================= */

continueBtn.addEventListener("click", () => {

    popup.style.display = "flex";

});

/* =========================
   NO BUTTON LOGIC
========================= */

const messages = [
    "Are you sure? 🥺",
    "Really sure? 😢",
    "Think again... ❤️",
    "Please? 😊",
    "Don't break my heart 💔",
    "Last chance! 😭"
];

let noClicks = 0;
let yesScale = 1;
let noScale = 1;

noBtn.addEventListener("click", () => {

    if (noClicks < messages.length) {
        popupMessage.textContent = messages[noClicks];
    } else {
        popupMessage.textContent = "YES is the better choice! ❤️";
    }

    noClicks++;

    yesScale += 0.15;
    noScale -= 0.1;

    if (noScale < 0.3) {
        noScale = 0.3;
    }

    yesBtn.style.transform = `scale(${yesScale})`;
    noBtn.style.transform = `scale(${noScale})`;

});

/* =========================
   YES BUTTON
========================= */

yesBtn.addEventListener("click", () => {

    popup.style.display = "none";
    invitationScreen.style.display = "none";
    finalScreen.style.display = "flex";

    startConfetti();

});

/* =========================
   SIMPLE CONFETTI
========================= */

const canvas = confettiCanvas;
const ctx = canvas.getContext("2d");

let pieces = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfetti() {

    pieces = [];

    for (let i = 0; i < 180; i++) {

        pieces.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,

            size: Math.random() * 8 + 4,

            speed: Math.random() * 3 + 2,

            color: [
                "#F4A261",
                "#E76F51",
                "#FFD166",
                "#06D6A0",
                "#118AB2",
                "#EF476F"
            ][Math.floor(Math.random() * 6)],

            angle: Math.random() * 360

        });

    }

}

function drawConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(piece => {

        ctx.save();

        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.angle);

        ctx.fillStyle = piece.color;
        ctx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size
        );

        ctx.restore();

        piece.y += piece.speed;
        piece.angle += 0.05;

        if (piece.y > canvas.height + 20) {

            piece.y = -20;
            piece.x = Math.random() * canvas.width;

        }

    });

    requestAnimationFrame(drawConfetti);

}

function startConfetti() {

    createConfetti();
    drawConfetti();

}