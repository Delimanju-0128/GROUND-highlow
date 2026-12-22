function printinfo() { // 화면에 현재 정보(판돈, 금고, 연승, 배율) 표시
    if (gameOver) return;

    if (streak === 0) { //CASH OUT 버튼 활성화 여부
        cashoutbtn.disabled = true;
    }
    else {
        cashoutbtn.disabled = false;
    }

    multi = calcmulti(streak);
    
    document.getElementById("pot").textContent = pot;
    document.getElementById("vault").textContent = vault;
    document.getElementById("streak").textContent = streak;
    document.getElementById("multiplier").textContent = multi;
}

function printnext_Card() { // 다음 카드를 무작위 선택, 화면에 표시
    let next_cardvalue = Math.floor(Math.random() * 13) + 2;
    let next_cardpattern = pattern[Math.floor(Math.random() * 4)];
    next_card = { value: next_cardvalue, pattern: next_cardpattern, number: numbers[next_cardvalue] };
    document.getElementById("next_card").textContent = next_card.pattern + next_card.number;
}

function setCard() { // 다음 카드로 현재 카드를 바꾸고, 다음 카드를 ?로 초기화
    if (gameOver) return;
    
    document.getElementById("cur_card").textContent = cur_card.pattern + cur_card.number;
    document.getElementById("next_card").textContent = "?";
    document.getElementById("result").textContent = "";
    highbtn.disabled = (cur_card.value === 14);
    lowbtn.disabled = (cur_card.value === 2);
}

function M(s) { // 5연승 이상의 경우에 따른 배율
    return 10 + 5 * (s - 5);
}

function calcmulti(s) { // 연승에 따른 배율 계산
    if (s <= 5) {
       return multiplier[s]
    }
    else {
        return M(s);
    }
}

function getDifficulty(r, choice) { // 현재 카드와 예측에 따른 승률을 바탕으로 난이도 산출
    let p; // p는 적중 확률

    if (choice === "high") {// 선택한 예측에 따른 난이도
        p = (14 - r) / 12;
    }
    else {
        p = (r -2) / 12;
    }

    if (p === 0) { // 현재 카드가 Ace 혹은 2인 경우 불가능한 예측 시 발생할 오류 방지
        return 0;
    }

    let d = 0.5 / p; // d는 난이도 계수
    d = Math.min(3, Math.max(0.5, d));
    d = Math.round(d * 10) / 10; // 소수점 첫째자리 반올림
    return d;
}

function calcGain(s, d) { // 예측 성공 시 얻는 금액 계산
    return Math.round(BASE * (calcmulti(s + 1) - calcmulti(s)) * d / 5) * 5 // 5 배수 반올림
}

function cashOut() { // CASH OUT 시 금고에 수익 저장 및 상태 초기화
    if (gameOver) return;
    vault += pot - BASE;
    pot = BASE;
    streak = 0;
    printinfo();
}

function tick() {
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

function disHLbtn() {
    highbtn.disabled = true; 
    lowbtn.disabled = true;
}

function getGrade(s) {
    if (s >= 2000) return 10;
    if (s >= 1600) return 9;
    if (s >= 1300) return 8;
    if (s >= 1000) return 7;
    if (s >= 800) return 6;
    if (s >= 600) return 5;
    if (s >= 400) return 4;
    if (s >= 200) return 3;
    if (s >= 1) return 2;
    return 1; 
}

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

function sendScore() {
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