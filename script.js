/* ===== LOVE.EXE INTERACTION SYSTEM ===== */
function showMessage(message) {
    const messageBox = document.getElementById("message");
    messageBox.innerText = message;
    messageBox.style.animation = "none";
    setTimeout(() => {
        messageBox.style.animation = "glitch 0.3s";
    }, 10);
}
/* LOGIN */
function login() {
    showMessage("LOGIN SYSTEM : COMING SOON ♡");
}
/* REGISTER */
function register() {
    showMessage("WELCOME NEW LOVER! REGISTRATION OPEN SOON...");
}
/* MAILBOX */
function mailbox() {
    showMessage("MAILBOX : 0 NEW MESSAGES ♡");
}
/* RANDOM LOVE MESSAGE */
const loveMessages = [
    "Someone is thinking about you...",
    "Your soulmate might be closer than you think.",
    "A little love is on its way.",
    "ERROR 404 : LOVE NOT FOUND.",
    "Your heart has received a mysterious signal.",
    "You are someone's favorite notification.",
    "Maybe today is the day.",
    "Please wait... searching for your destiny."
];
/* SECRET HEART */
document.addEventListener("DOMContentLoaded", function () {
    const heart = document.querySelector(".heart");
    if (heart) {
        heart.addEventListener("click", function () {
            const randomMessage =
                loveMessages[
                    Math.floor(Math.random() * loveMessages.length)
                ];
            showMessage(randomMessage);
        });
    }
});
/* SECRET GLITCH */
const style = document.createElement("style");
style.innerHTML = `
@keyframes glitch {
    0% {
        transform: translateX(0);
    }
    25% {
        transform: translateX(-3px);
        color: #ff0000;
    }
    50% {
        transform: translateX(3px);
        color: #ff00cc;
    }
    100% {
        transform: translateX(0);
    }
}
`;
document.head.appendChild(style);
