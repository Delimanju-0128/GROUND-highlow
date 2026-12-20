const BASE = 100;
let money = BASE;
let vault = 0;
let streak = 0;
let cur_card = { value: 7, pattern: "♠" };

const numbers = ["", "", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const pattern = ["♠", "♥", "♦", "♣"];

function getCard() {
    const next_cardvalue = Math.floor(Math.random() * 13) + 2;
    const next_cardpattern = pattern[Math.floor(Math.random() * 4)];
    let next_card = { value: next_cardvalue, pattern: next_cardpattern, number: numbers[next_cardvalue] };
    document.getElementById("next_card").textContent = next_card.pattern + next_card.number;
    return next_card;
}

