function printinfo() {
    document.getElementById("multiplier").textContent = multi;
    document.getElementById("streak").textContent = streak;
    document.getElementById("pot").textContent = pot;
    document.getElementById("vault").textContent = vault;
    
    if (streak === 0) {
        cashoutbtn.disabled = true;
    }
    else {
        cashoutbtn.disabled = false;
    }

    if (streak <= 5) {
        multi = multiplier[streak];
        document.getElementById("multiplier").textContent = multi;
    }
    else if (streak > 5) {
        multi = multiplier[M(streak)];
        document.getElementById("multiplier").textContent = multi;
    }
}

function setCard() {
    document.getElementById("cur_card").textContent = cur_card.pattern + cur_card.number;
    document.getElementById("next_card").textContent = "?";
    document.getElementById("result").textContent = "결과: ";
}

function M(s) {
    return 10 + 5 * (s - 5);
}
