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

function guessCard(choice) {
    
    if ((choice === "high" && cur_card.value < next_card.value) || (choice === "low" && cur_card.value > next_card.value)) {
        document.getElementById("result").textContent = "결과: " + "CORRECT";
        streak++;
    }
    else if (cur_card.value === next_card.value) {
        document.getElementById("result").textContent = "결과: " + "PUSH";
    }
    else {
        document.getElementById("result").textContent = "결과: " + "FALSE";
        streak = 0;
        pot = BASE;
    }

    highbtn.disabled = true;
    lowbtn.disabled = true;

    setTimeout(() => {
        cur_card = next_card;
        setCard();
        highbtn.disabled = (cur_card.value === 14);
        lowbtn.disabled = (cur_card.value === 2);
    }, 700)

    printinfo();
    printnext_Card();
}

function cashOut() {
    vault += pot - BASE;
    document.getElementById("vault").textContent = vault;
    pot = BASE;
    document.getElementById("pot").textContent = pot;
    streak = 0;
    document.getElementById("streak").textContent = streak;
}

