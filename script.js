
const startBtn = document.getElementById("startBtn");
const surprise = document.getElementById("surprise");

startBtn.addEventListener("click", () => {

    surprise.classList.remove("hidden");

    startBtn.innerText = "🎉 LEVEL UNLOCKED!";
    startBtn.disabled = true;

    surprise.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Celebration particles
    for (let i = 0; i < 60; i++) {

        const particle = document.createElement("div");

        particle.innerText = ["🎉", "✨", "💙", "🔥"][
            Math.floor(Math.random() * 4)
        ];

        particle.style.position = "fixed";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = "-30px";
        particle.style.fontSize = "22px";
        particle.style.zIndex = "999";
        particle.style.pointerEvents = "none";

        document.body.appendChild(particle);

        const duration = 2000 + Math.random() * 2000;

        particle.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: "translateY(110vh) rotate(720deg)", opacity: 0 }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        setTimeout(() => particle.remove(), duration);
    }
});


// FOUR CANDLES

const candles = document.querySelectorAll(".candle");
const candleStatus = document.getElementById("candleStatus");

let extinguished = 0;

candles.forEach((candle) => {

    candle.addEventListener("click", () => {

        if (candle.classList.contains("off")) return;

        candle.classList.add("off");
        extinguished++;

        updateCandles();
    });

});

function updateCandles() {

    const remaining = 4 - extinguished;

    if (remaining === 0) {
        candleStatus.innerText = "✨ ALL CANDLES OFF! MAKE A WISH!";
    } else {
        candleStatus.innerText =
            "🕯️ " + remaining + " candles remaining!";
    }
}


// FINGER CAKE CUTTING

const canvas = document.getElementById("cutCanvas");
const ctx = canvas.getContext("2d");

const cakeScene = document.getElementById("cakeScene");
const cakeMessage = document.getElementById("cakeMessage");

let drawing = false;
let cutDone = false;
let points = [];

function resizeCanvas() {

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);


canvas.addEventListener("pointerdown", (e) => {

    if (extinguished !== 4 || cutDone) return;

    drawing = true;
    points = [];

    canvas.setPointerCapture(e.pointerId);

    const rect = canvas.getBoundingClientRect();

    points.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    });

});


canvas.addEventListener("pointermove", (e) => {

    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();

    const point = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };

    const previous = points[points.length - 1];

    points.push(point);

    // Draw exactly where finger moves

    ctx.beginPath();

    ctx.moveTo(previous.x, previous.y);
    ctx.lineTo(point.x, point.y);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.shadowColor = "#00dfff";
    ctx.shadowBlur = 15;

    ctx.stroke();

});


canvas.addEventListener("pointerup", finishCut);
canvas.addEventListener("pointercancel", finishCut);

function finishCut() {

    if (!drawing) return;

    drawing = false;

    let distance = 0;
    let crossedCake = false;

    const sceneHeight = canvas.clientHeight;

    const cakeTop = sceneHeight - 155;
    const cakeBottom = sceneHeight - 45;

    for (let i = 1; i < points.length; i++) {

        const previous = points[i - 1];
        const current = points[i];

        distance += Math.hypot(
            current.x - previous.x,
            current.y - previous.y
        );

        if (
            (previous.y >= cakeTop && previous.y <= cakeBottom) ||
            (current.y >= cakeTop && current.y <= cakeBottom)
        ) {
            crossedCake = true;
        }
    }

    if (distance > 40 && crossedCake) {

        cutDone = true;

        cakeScene.classList.add("sliced");

        cakeMessage.innerText =
            "🎂 CAKE CUT! HAPPY BIRTHDAY SAGNIK! 🎉";

    }

}


// RESET EVERYTHING

const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", () => {

    extinguished = 0;
    cutDone = false;
    drawing = false;
    points = [];

    candles.forEach(candle => {
        candle.classList.remove("off");
    });

    cakeScene.classList.remove("sliced");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    candleStatus.innerText = "🕯️ 4 candles are burning!";

    cakeMessage.innerText = "";

});
