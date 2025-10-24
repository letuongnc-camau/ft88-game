* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background: linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d);
    background-size: 400% 400%;
    animation: gradient 15s ease infinite;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
    color: white;
}

@keyframes gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.container {
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 20px;
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
    width: 100%;
    max-width: 800px;
    overflow: hidden;
    padding: 40px;
    text-align: center;
}

header {
    margin-bottom: 40px;
}

h1 {
    font-size: 4rem;
    margin-bottom: 10px;
    text-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    background: linear-gradient(to right, #ff8a00, #da1b60);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: 3px;
}

h2 {
    font-size: 2.5rem;
    margin-bottom: 30px;
    color: #ff8a00;
}

.subtitle {
    font-size: 1.2rem;
    color: #ddd;
    margin-bottom: 30px;
}

.wallet {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    padding: 15px;
    margin-bottom: 30px;
    font-size: 1.5rem;
    font-weight: bold;
    display: inline-block;
    min-width: 200px;
}

.game-selection {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
    margin-top: 30px;
}

.game-btn {
    background: linear-gradient(to right, #ff8a00, #da1b60);
    color: white;
    border: none;
    border-radius: 10px;
    padding: 15px 25px;
    font-size: 1.2rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 180px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.game-btn:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(255, 138, 0, 0.4);
}

.user-section {
    position: absolute;
    top: 20px;
    right: 20px;
    display: flex;
    gap: 15px;
    align-items: center;
}

.user-info {
    background: rgba(0, 0, 0, 0.5);
    padding: 10px 20px;
    border-radius: 50px;
    font-size: 0.9rem;
}

.logout-btn {
    background: rgba(255, 0, 0, 0.3);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 50px;
    padding: 8px 15px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.logout-btn:hover {
    background: rgba(255, 0, 0, 0.5);
}

footer {
    margin-top: 50px;
    color: #aaa;
    font-size: 0.9rem;
}

/* Form styles */
.form-container {
    padding: 30px;
}

.form-group {
    margin-bottom: 20px;
    text-align: left;
}

label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: #ddd;
}

input {
    width: 100%;
    padding: 12px 15px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 16px;
    transition: border 0.3s;
}

input:focus {
    border-color: #2575fc;
    outline: none;
}

.action-btn {
    background: linear-gradient(to right, #ff8a00, #da1b60);
    color: white;
    border: none;
    border-radius: 5px;
    padding: 12px 25px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    margin: 10px;
    width: 100%;
}

.action-btn:hover {
    transform: scale(1.05);
}

.toggle-form {
    text-align: center;
    margin-top: 20px;
    color: #ddd;
}

.toggle-form a {
    color: #ff8a00;
    text-decoration: none;
    font-weight: 500;
}

.toggle-form a:hover {
    text-decoration: underline;
}

.back-home {
    text-align: center;
    margin-top: 15px;
}

.back-home a {
    color: #ddd;
    text-decoration: none;
}

.back-home a:hover {
    text-decoration: underline;
}

.message {
    text-align: center;
    padding: 10px;
    margin-top: 15px;
    border-radius: 5px;
    display: none;
}

.success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

/* Game specific styles */
.dice-container {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin: 30px 0;
}

.dice {
    width: 80px;
    height: 80px;
    background: white;
    border-radius: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 2rem;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    color: #333;
}

.betting-options {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    margin: 20px 0;
}

.bet-option {
    background: rgba(255, 255, 255, 0.1);
    border: 2px solid transparent;
    border-radius: 8px;
    padding: 10px 15px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.bet-option:hover {
    background: rgba(255, 255, 255, 0.2);
}

.bet-option.selected {
    border-color: #ff8a00;
    background: rgba(255, 138, 0, 0.2);
}

.bet-amount {
    margin: 20px 0;
}

.bet-amount input {
    padding: 10px;
    border-radius: 5px;
    border: none;
    width: 200px;
    text-align: center;
    font-size: 1rem;
}

.result {
    font-size: 1.5rem;
    font-weight: bold;
    margin: 20px 0;
    padding: 15px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.1);
}

/* Bau Cua styles */
.bau-cua-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin: 20px 0;
}

.bau-cua-item {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    padding: 15px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: center;
}

.bau-cua-item:hover {
    background: rgba(255, 255, 255, 0.2);
}

.bau-cua-item.selected {
    border: 2px solid #ff8a00;
    background: rgba(255, 138, 0, 0.2);
}

.bau-cua-icon {
    font-size: 2.5rem;
    margin-bottom: 10px;
}

/* Nap Tien styles */
.amount-options {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    margin: 20px 0;
}

.amount-option {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    padding: 15px 20px;
    cursor: pointer;
    transition: all 0.3s ease;
    min-width: 120px;
}

.amount-option:hover {
    background: rgba(255, 255, 255, 0.2);
}

.amount-option.selected {
    border: 2px solid #ff8a00;
    background: rgba(255, 138, 0, 0.2);
}

.account-info {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    padding: 20px;
    margin: 20px 0;
    text-align: center;
}

.account-number {
    font-size: 1.5rem;
    font-weight: bold;
    margin: 10px 0;
    letter-spacing: 2px;
    color: #ff8a00;
}

@media (max-width: 768px) {
    .game-selection {
        flex-direction: column;
        align-items: center;
    }
    
    .game-btn {
        width: 100%;
        max-width: 250px;
    }
    
    h1 {
        font-size: 2.5rem;
    }
    
    .user-section {
        position: static;
        justify-content: center;
        margin-bottom: 20px;
        flex-wrap: wrap;
    }
    
    .bau-cua-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}