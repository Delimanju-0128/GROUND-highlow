const BASE = 100;
let money = BASE;
let vault = 0;
let streak = 0;
let cur_card = { value: 7, pattern: "♠" };

const numbers = ["", "", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const pattern = ["♠", "♥", "♦", "♣"];

function guessCard(choice) {
    const next_cardvalue = Math.floor(Math.random() * 13) + 2;
    const next_cardpattern = pattern[Math.floor(Math.random() * 4)];
    let next_card = { value: next_cardvalue, pattern: next_cardpattern, number: numbers[next_cardvalue] };
    document.getElementById("next_card").textContent = next_card.pattern + next_card.number;

    if ((choice === "high" && cur_card.value < next_card.value) || (choice === "low" && cur_card.value > next_card.value)) {
        document.getElementById("result").textContent = "결과: " + "CORRECT";
        streak = streak + 1;
    }
    else if (cur_card.value === next_card.value) {
        document.getElementById("result").textContent = "결과: " + "PUSH";
        streak = streak;
    }
    else {
        document.getElementById("result").textContent = "결과: " + "FALSE";
        streak = 0;
        money = BASE;
    }
    
    document.getElementById("streak").textContent = streak;

    highbtn.disabled = true;
    lowbtn.disabled = true;

    setTimeout(() => {
        cur_card = next_card;
        document.getElementById("cur_card").textContent = cur_card.pattern + cur_card.number;
        document.getElementById("next_card").textContent = "?";
        document.getElementById("result").textContent = "결과: ";
        highbtn.disabled = false;
        lowbtn.disabled = false;
    }, 700)

}
