const BASE = 100;
let pot = BASE;
let vault = 0;
let streak = 0;
let cur_card = { value: 7, pattern: "♠" , number: "7" };

let timeLeft = 30;
let timer;
let startTime;
let gameOver = false;
let maxStreak = 0;

let studentId = "";
let studentName = "";

const numbers = ["", "", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const pattern = ["♠", "♥", "♦", "♣"];
const multiplier = [1, 1.5, 2, 3, 5, 10];
let multi = 1;

const highbtn = document.getElementById("highbtn");
const lowbtn = document.getElementById("lowbtn");
const cashoutbtn = document.getElementById("cashoutbtn");
let next_card;

function guessCard(choice) {
    if (gameOver) return;

    printnext_Card();
    
    if ((choice === "high" && cur_card.value < next_card.value) || (choice === "low" && cur_card.value > next_card.value)) { //예측 성공 여부 판정
        document.getElementById("result").textContent = "CORRECT";
        let d = getDifficulty(cur_card.value, choice);
        pot += calcGain(streak, d);
        streak++;
        
        if (streak > maxStreak) {
            maxStreak = streak;
        }

    }
    else if (cur_card.value === next_card.value) {
        document.getElementById("result").textContent = "PUSH";
    }
    else {
        document.getElementById("result").textContent = "FALSE";
        streak = 0;
        pot = BASE;
    }

    disHLbtn();

    setTimeout(() => { // 0.7초 후에 다음 카드로 현재 카드를 바꾸고, 다음 카드를 ?로 초기화
        cur_card = next_card;
        setCard();
    }, 700)

    printinfo();
}

printinfo();

document.addEventListener("keydown", (e) => {
    if (document.getElementById("gameScreen").hidden || gameOver) return;
    
    if (e.key === "ArrowLeft") {
        e.preventDefault();
        lowbtn.click();
    }
    else if (e.key === "ArrowRight") {
        e.preventDefault();
        highbtn.click();
    }
    else if (e.key === " ") {
        e.preventDefault();
        cashoutbtn.click();
    }
});
