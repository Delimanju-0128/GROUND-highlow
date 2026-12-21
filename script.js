const BASE = 100;
let pot = BASE;
let vault = 0;
let streak = 0;
let cur_card = { value: 7, pattern: "♠" };

const numbers = ["", "", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const pattern = ["♠", "♥", "♦", "♣"];
const multiplier = [1, 1.5, 2, 3, 5, 10];
let multi = 1;

const highbtn = document.getElementById("highbtn");
const lowbtn = document.getElementById("lowbtn");
const cashoutbtn = document.getElementById("cashoutbtn");

if (streak === 0) {
    cashoutbtn.disabled = true;
}
else {
    cashoutbtn.disabled = false;
}

if (streak <= 5) {
    let multi = multiplier[streak];
    document.getElementById("multiplier").textContent = multi;
}
else if (streak > 5) {
    let multi = multiplier[M(streak)];
    document.getElementById("multiplier").textContent = multi;
}

function guessCard(choice) {
    const next_cardvalue = Math.floor(Math.random() * 13) + 2;
    const next_cardpattern = pattern[Math.floor(Math.random() * 4)];
    let next_card = { value: next_cardvalue, pattern: next_cardpattern, number: numbers[next_cardvalue] };
    document.getElementById("next_card").textContent = next_card.pattern + next_card.number;

    if ((choice === "high" && cur_card.value < next_card.value) || (choice === "low" && cur_card.value > next_card.value)) {
        document.getElementById("result").textContent = "결과: " + "CORRECT";
        streak = streak++;
    }
    else if (cur_card.value === next_card.value) {
        document.getElementById("result").textContent = "결과: " + "PUSH";
        streak = streak;
    }
    else {
        document.getElementById("result").textContent = "결과: " + "FALSE";
        streak = 0;
        pot = BASE;
    }
    
    document.getElementById("streak").textContent = streak;
    document.getElementById("pot").textContent = pot;

    highbtn.disabled = true;
    lowbtn.disabled = true;

    setTimeout(() => {
        cur_card = next_card;
        setCard();
        highbtn.disabled = false;
        lowbtn.disabled = false;
    }, 700)

}

function cashOut() {
    vault += pot - BASE;
    document.getElementById("vault").textContent = vault;
    pot = BASE;
    document.getElementById("pot").textContent = pot;
    streak = 0;
    document.getElementById("streak").textContent = streak;
}
