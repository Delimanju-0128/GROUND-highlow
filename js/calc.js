// 계산 공식 (배율, 난이도, 판돈 증가량, 등급)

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
