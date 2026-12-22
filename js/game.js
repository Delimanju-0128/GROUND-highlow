// 게임 상태, 진행 흐름, 타이머, 키보드, 점수 전송

let studentId = "";
let studentName = "";

let timeLeft = 30;
let timer;
let startTime;
let maxStreak = 0;
let gameOver = false;

const BASE = 100;
let pot = BASE;
let vault = 0;
let streak = 0;
let cur_card = { value: 7, pattern: "♠" , number: "7" };

const highbtn = document.getElementById("highbtn");
const lowbtn = document.getElementById("lowbtn");
const cashoutbtn = document.getElementById("cashoutbtn");
let next_card;

const numbers = ["", "", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const pattern = ["♠", "♥", "♦", "♣"];
const multiplier = [1, 1.5, 2, 3, 5, 10];
let multi = 1;

function startGame() {
    studentId = document.getElementById("studentId").value.trim();
    studentName = document.getElementById("studentName").value.trim();

    if (studentId === "" || studentName === "") {
        document.getElementById("startMsg").textContent = "학번과 이름을 입력하세요";
        return;
    }
    else {
        document.getElementById("startScreen").hidden = true;
        document.getElementById("gameScreen").hidden = false;
        startTime = Date.now();
        timer = setInterval(tick, 10);
    }
}

function guessCard(choice) {
    if (gameOver) return;

    printnext_Card();
    
    if ((choice === "high" && cur_card.value < next_card.value) || (choice === "low" && cur_card.value > next_card.value)) { //예측 성공 여부 판정
        document.getElementById("result").textContent = "CORRECT";
        let d = getDifficulty(cur_card.value, choice);
        pot += calcGain(streak, d);
        streak++;
        
        if (streak > maxStreak) { // 최대 콤보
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

function cashOut() { // CASH OUT 시 금고에 수익 저장 및 상태 초기화
    if (gameOver) return;
    vault += pot - BASE;
    pot = BASE;
    streak = 0;
    printinfo();
}

function tick() { // 타이머 작동
    let elapsed = (Date.now() - startTime) / 1000;
    timeLeft = 30 - elapsed;

    if (timeLeft <= 0) {
        timeLeft = 0;
        endgame();
    }
    document.getElementById("time").textContent = timeLeft.toFixed(2);
}

function endgame() {
    gameOver = true;
    clearInterval(timer);
    disHLbtn();
    cashoutbtn.disabled = true;
    document.getElementById("finalName").textContent = studentName;
    document.getElementById("finalScore").textContent = vault;
    document.getElementById("finalGrade").textContent = getGrade(vault);
    document.getElementById("finalMaxStreak").textContent = maxStreak;
    document.getElementById("resultScreen").hidden = false;
    document.getElementById("result").textContent = "FINAL SCORE: " + vault;
    sendScore();
}

function sendScore() { // 서버에 결과 전송
    const data = {
        studentId: studentId,
        studentName: studentName,
        score: vault,
        grade: getGrade(vault),
        maxStreak: maxStreak
    };

    console.log("보낼 데이터", data);

    fetch("/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
});
}

printinfo();

document.addEventListener("keydown", (e) => { // 키보드 제어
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
