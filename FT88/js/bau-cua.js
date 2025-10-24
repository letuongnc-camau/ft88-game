// Bau Cua game logic
let bauCuaBets = [];

document.addEventListener('DOMContentLoaded', function() {
    checkLoginStatus();
    setupBauCuaEventListeners();
});

function setupBauCuaEventListeners() {
    // Bau Cua bet selection
    document.querySelectorAll('.bau-cua-item').forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('selected');
            const itemType = this.dataset.item;
            
            if (this.classList.contains('selected')) {
                if (!bauCuaBets.includes(itemType)) {
                    bauCuaBets.push(itemType);
                }
            } else {
                const index = bauCuaBets.indexOf(itemType);
                if (index > -1) {
                    bauCuaBets.splice(index, 1);
                }
            }
        });
    });
}

function rollBauCua() {
    const betAmount = parseInt(document.getElementById('bau-cua-bet-amount').value);
    const currentUser = localStorage.getItem('currentUser');
    
    if (!currentUser) {
        alert('Vui lòng đăng nhập để chơi game!');
        return;
    }
    
    if (bauCuaBets.length === 0) {
        alert('Vui lòng chọn ít nhất một con vật để cược!');
        return;
    }
    
    if (isNaN(betAmount) || betAmount < 1000) {
        alert('Số tiền cược tối thiểu là 1.000đ!');
        return;
    }
    
    const userData = JSON.parse(localStorage.getItem(currentUser));
    const totalBet = betAmount * bauCuaBets.length;
    
    if (userData.balance < totalBet) {
        alert('Số dư trong ví không đủ!');
        return;
    }
    
    // Deduct bet amount
    userData.balance -= totalBet;
    localStorage.setItem(currentUser, JSON.stringify(userData));
    updateWalletDisplay();
    
    // Roll dice
    const dice = document.querySelectorAll('#bau-cua-dice .dice');
    const results = [];
    const items = ['bau', 'cua', 'tom', 'ca', 'nai', 'ga'];
    
    dice.forEach((die, index) => {
        setTimeout(() => {
            const value = items[Math.floor(Math.random() * items.length)];
            die.textContent = getBauCuaIcon(value);
            results.push(value);
            
            if (index === 2) {
                // All dice rolled, calculate result
                setTimeout(() => {
                    calculateBauCuaResult(results, betAmount);
                }, 500);
            }
        }, (index + 1) * 500);
    });
}

function getBauCuaIcon(item) {
    const icons = {
        'bau': '🏺',
        'cua': '🦀',
        'tom': '🦐',
        'ca': '🐟',
        'nai': '🦌',
        'ga': '🐓'
    };
    return icons[item];
}

function calculateBauCuaResult(results, betAmount) {
    let winAmount = 0;
    let resultText = '';
    
    // Count matches for each bet
    bauCuaBets.forEach(bet => {
        const count = results.filter(result => result === bet).length;
        
        if (count === 1) {
            winAmount += betAmount * 2;
        } else if (count === 2) {
            winAmount += betAmount * 3;
        } else if (count === 3) {
            winAmount += betAmount * 4;
        }
    });
    
    if (winAmount > 0) {
        resultText = `Bạn thắng ${formatCurrency(winAmount)}!`;
        
        // Apply win amount
        const currentUser = localStorage.getItem('currentUser');
        const userData = JSON.parse(localStorage.getItem(currentUser));
        userData.balance += winAmount;
        localStorage.setItem(currentUser, JSON.stringify(userData));
        updateWalletDisplay();
    } else {
        resultText = 'Chúc bạn may mắn lần sau!';
    }
    
    document.getElementById('bau-cua-result').textContent = resultText;
}