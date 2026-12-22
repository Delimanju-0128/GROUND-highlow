function printinfo() { // 화면에 현재 정보(판돈, 금고, 연승, 배율) 표시
    if (streak === 0) { //CASH OUT 버튼 활성화 여부
        cashoutbtn.disabled = true;
    }
    else {
        cashoutbtn.disabled = false;
    }
    
    document.getElementById("pot").textContent = pot;
    document.getElementById("vault").textContent = vault;
    document.getElementById("streak").textContent = streak;
    document.getElementById("multiplier").textContent = multi;
}

function printnext_Card() { // 다음 카드를 화면에 표시
    let next_cardvalue = Math.floor(Math.random() * 13) + 2;
    let next_cardpattern = pattern[Math.floor(Math.random() * 4)];
    next_card = { value: next_cardvalue, pattern: next_cardpattern, number: numbers[next_cardvalue] };
    document.getElementById("next_card").textContent = next_card.pattern + next_card.number;
}

function setCard() { // 다음 카드로 현재 카드를 바꾸고, 다음 카드를 ?로 초기화
    document.getElementById("cur_card").textContent = cur_card.pattern + cur_card.number;
    document.getElementById("next_card").textContent = "?";
    document.getElementById("result").textContent = "결과: ";
    highbtn.disabled = (cur_card.value === 14);
    lowbtn.disabled = (cur_card.value === 2);
}

function M(s) {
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

function getDifferent(r, choice) {
    const r = cur_card.value;
}

if (choice === "high") {
    let p = (14 - r)/12
}

function cashOut() {
    vault += pot - BASE;
    pot = BASE;
    streak = 0;
    printinfo();
}
