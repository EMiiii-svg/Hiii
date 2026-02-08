const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const rainContainer = document.getElementById("rain-container");
const finalMessage = document.getElementById("finalMessage");
const finalText = document.getElementById("finalText");
const popupContainer = document.getElementById("popup-container");

// ---------- NO button: multiple humorous/pleading popups ----------
const noMessages = [
    "🥺 Are you sure? Think again…",
    "😢 I’m begging here… don’t leave me hanging!",
    "🙈 Seriously? Just one yes…",
    "🤔 Are you trying to make this dramatic?",
    "😳 I prepared snacks for yes only!",
    "😅 Come on, one yes won’t hurt!",
    "🥰 Life is better together, trust me!"
];

noBtn.addEventListener("click", () => {
    // Pick random message
    const msg = noMessages[Math.floor(Math.random() * noMessages.length)];
    createPopup(msg);
});

function createPopup(message) {
    const popup = document.createElement("div");
    popup.className = "popup";
    popup.innerHTML = `<div>${message}</div><button>Okay</button>`;

    // Random position
    const x = Math.random() * (window.innerWidth - 220);
    const y = Math.random() * (window.innerHeight - 120);
    popup.style.left = x + "px";
    popup.style.top = y + "px";

    popupContainer.appendChild(popup);

    popup.querySelector("button").addEventListener("click", () => {
        popup.remove();
    });
}

// ---------- YES button ----------
yesBtn.addEventListener("click", () => {

    document.querySelector(".buttons").style.display = "none";

    // Dramatic + humorous message
    const messages = [
        "She said yes! 💖 My life is now complete.",
        "Finally! The universe is aligned in my favor 🌌",
        "I can now die peacefully… mission accomplished 😎",
        "All my dreams, all my plans, everything makes sense now 😍",
        "Time stops for this moment. I have won the love game 🎉"
    ];

    finalText.innerHTML = messages[Math.floor(Math.random() * messages.length)];

    finalMessage.classList.remove("hidden");
    startRain();
});

// ---------- Rain effect ----------
function startRain() {
    const items = ["💖", "🌸", "🌹", "💐", "💕"];
    setInterval(() => {
        const el = document.createElement("div");
        el.className = "rain-item";
        el.innerText = items[Math.floor(Math.random() * items.length)];
        el.style.left = Math.random() * window.innerWidth + "px";
        el.style.animationDuration = (3 + Math.random() * 3) + "s";
        rainContainer.appendChild(el);
        setTimeout(() => el.remove(), 6000);
    }, 120);
}
