const emojis = ["🍕","🍔","🍟","🌭","🍩","🍪","🍒","🍉"];
let cards = [...emojis, ...emojis]; // duplicate to make pairs

// Shuffle
cards.sort(() => Math.random() - 0.5);

// Add cards to page
const game = document.querySelector(".game-container");

cards.forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
        <div class="front"></div>
        <div class="back">${emoji}</div>
    `;
    game.appendChild(card);
});

// Game Logic
let firstCard = null;
let lockBoard = false;

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {

        if (lockBoard || card === firstCard) return;

        card.classList.add("flip");

        if (!firstCard) {
            firstCard = card;
        } 
        else {
            const firstEmoji = firstCard.querySelector(".back").textContent;
            const secondEmoji = card.querySelector(".back").textContent;

            if (firstEmoji === secondEmoji) {
                firstCard = null; // matched
            } 
            else {
                lockBoard = true;
                setTimeout(() => {
                    firstCard.classList.remove("flip");
                    card.classList.remove("flip");
                    firstCard = null;
                    lockBoard = false;
                }, 1000);
            }
        }
    });
});