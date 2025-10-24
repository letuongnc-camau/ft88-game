// Tai Xiu game logic
let taiXiuBet = null;
let taiXiuNumberBet = null;

document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    generateNumberBets();
    setupTaiXiuEventListeners();
});

function generateNumberBets() {
    const container = document.getElementById('number-bets');
    if (!container) return;
    
    container.innerHTML = '';
    
    for (let i = 4; i <= 17; i++) {
        const betOption = document.createElement('div');
        betOption.className = 'bet-option';
        betOption.textContent = `${i} (1:10)`;
        betOption.dataset.number = i;
        betOption.addEventListener('click', function() {
            document.querySelectorAll('#number-bets .bet-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            this.classList.add('selected');
            taiXiuNumberBet = i;
            taiXiuBet = null;
            document.querySelectorAll('.bet-option[data-bet]').forEach(opt => {
                opt.classList.remove('selected');
            });
        });
        container.appendChild(betOption);
    }
}

function setupTaiXiuEventListeners() {
    // Tai Xiu bet selection
    document.querySelectorAll('.bet-option[data-bet]').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.bet-option[data-bet]').forEach(opt => {
                opt.classList.remove('selected');
            });
            this.classList.add('selected');
            taiXiuBet = this.dataset.bet;
            taiXiuNumberBet = null;
            document.querySelectorAll('#number-bets .bet-option').forEach(opt => {
                opt.classList.remove('selected');
            });
        });
    });
}

function rollTaiXiu() {
    const betAmount = parseInt(document.getElementById('tai-xiu-bet-amount').value);
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
        alert('Vui lòng đăng nhập để chơi game!');
        return;
    }
    
    if (!taiXiuBet && !taiXiuNumberBet) {
        alert('Vui lòng chọn loại cược!');
        return;
    }
    
    if (isNaN(betAmount) || betAmount < 1000) {
        alert('Số tiền cược tối thiểu là 1.000đ!');
        return;
    }
    
    const userData = JSON.parse(localStorage.getItem(currentUser));
    if (userData.balance < betAmount) {
        alert('Số dư trong ví không đủ!');
        return;
    }
    
    // Deduct bet amount
    userData.balance -= betAmount;
    localStorage.setItem(currentUser, JSON.stringify(userData));
    updateWalletDisplay();
    
    // Roll dice
    const dice = document.querySelectorAll('#tai-xiu-dice .dice');
    const results = [];
    
    dice.forEach((die, index) => {
        setTimeout(() => {
            const value = Math.floor(Math.random() * 6) + 1;
            die.textContent = value;
            results.push(value);
            
            if (index === 2) {
                // All dice rolled, calculate result
                setTimeout(() => {
                    calculateTaiXiuResult(results, betAmount);
                }, 500);
            }
        }, (index + 1) * 500);
    });
}

function calculateTaiXiuResult(results, betAmount) {
    const sum = results.reduce((a, b) => a + b, 0);
    const isEven = sum % 2 === 0;
    const isTai = sum >= 11 && sum <= 17;
    const isXiu = sum >= 4 && sum <= 10;
    
    let winAmount = 0;
    let resultText = '';
    
    // Check if player wins
    if (taiXiuBet === 'chan' && isEven) {
        winAmount = betAmount * 2;
        resultText = `Chẵn! Bạn thắng ${formatCurrency(winAmount)}`;
    } else if (taiXiuBet === 'le' && !isEven) {
        winAmount = betAmount * 2;
        resultText = `Lẻ! Bạn thắng ${formatCurrency(winAmount)}`;
    } else if (taiXiuBet === 'tai' && isTai) {
        winAmount = betAmount * 2;
        resultText = `Tài! Bạn thắng ${formatCurrency(winAmount)}`;
    } else if (taiXiuBet === 'xiu' && isXiu) {
        winAmount = betAmount * 2;
        resultText = `Xỉu! Bạn thắng ${formatCurrency(winAmount)}`;
    } else if (taiXiuNumberBet === sum) {
        winAmount = betAmount * 11;
        resultText = `Trúng số ${sum}! Bạn thắng ${formatCurrency(winAmount)}`;
    } else {
        resultText = `Chúc bạn may mắn lần sau! Tổng: ${sum}`;
    }
    
    // Apply win amount if any
    if (winAmount > 0) {
        const currentUser = localStorage.getItem('currentUser');
        const userData = JSON.parse(localStorage.getItem(currentUser));
        userData.balance += winAmount;
        localStorage.setItem(currentUser, JSON.stringify(userData));
        updateWalletDisplay();
    }
    
    document.getElementById('tai-xiu-result').textContent = resultText;
}