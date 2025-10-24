// Authentication functions
function checkLoginStatus() {
    const currentUser = localStorage.getItem('currentUser');
    
    if (currentUser) {
        const userData = JSON.parse(localStorage.getItem(currentUser));
        if (document.getElementById('userInfo')) {
            document.getElementById('userInfo').textContent = `Xin chào, ${userData.fullname || currentUser}!`;
        }
        updateWalletDisplay();
        return true;
    } else {
        // Redirect to login if not on login/register pages
        if (!window.location.pathname.includes('login.html') && 
            !window.location.pathname.includes('register.html')) {
            window.location.href = 'login.html';
        }
        return false;
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function goHome() {
    window.location.href = 'index.html';
}

// Wallet functions
function updateWalletDisplay() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser && document.getElementById('wallet')) {
        const userData = JSON.parse(localStorage.getItem(currentUser));
        document.getElementById('wallet').textContent = `Ví: ${formatCurrency(userData.balance || 10000)}`;
    }
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(amount);
}

// Initialize auth when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Login form submission
    if (document.getElementById('loginForm')) {
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;
            
            const userData = localStorage.getItem(username);
            
            if (!userData) {
                alert('Tên đăng nhập không tồn tại!');
                return;
            }
            
            const user = JSON.parse(userData);
            
            if (user.password !== password) {
                alert('Mật khẩu không chính xác!');
                return;
            }
            
            localStorage.setItem('currentUser', username);
            window.location.href = 'index.html';
        });
    }
    
    // Register form submission
    if (document.getElementById('registerForm')) {
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullname = document.getElementById('register-fullname').value;
            const username = document.getElementById('register-username').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            
            if (password !== confirmPassword) {
                alert('Mật khẩu xác nhận không khớp!');
                return;
            }
            
            if (password.length < 6) {
                alert('Mật khẩu phải có ít nhất 6 ký tự!');
                return;
            }
            
            if (localStorage.getItem(username)) {
                alert('Tên đăng nhập đã tồn tại!');
                return;
            }
            
            const userData = {
                fullname: fullname,
                username: username,
                password: password,
                balance: 10000
            };
            
            localStorage.setItem(username, JSON.stringify(userData));
            localStorage.setItem('currentUser', username);
            
            alert('Đăng ký thành công! Bạn đã được tặng 10.000đ trong ví.');
            window.location.href = 'index.html';
        });
    }
    
    // Check login status on all pages
    checkLoginStatus();
});