let numberToGuess;
let attempts;
const maxAttempts = 1;

// Balance system
let balance = 0;
let currentBet = 0;

// Audio control
let musicStarted = false;

const bgMusic = document.getElementById("bgMusic");
const winSound = document.getElementById("winSound");
const loseSound = document.getElementById("loseSound");


// INIT GAME
function initGame() {
    numberToGuess = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("triesLeft").textContent = maxAttempts;
    document.getElementById("message").textContent = "";
    document.getElementById("balance").textContent = balance.toFixed(2);

    document.getElementById("guessInput").disabled = true;
    document.getElementById("guessBtn").disabled = true;
    document.getElementById("restartBtn").style.display = "none";

    document.getElementById("gameBox").classList.remove("win-animate");

    bgMusic.pause();
    bgMusic.currentTime = 0;
    bgMusic.volume = 0.3;
}

window.onload = initGame;

// SET BALANCE
function setBalance() {
    const balanceInput = document.getElementById("startBalanceInput");
    const amount = Number(balanceInput.value);

    if (!amount || amount <= 0) {
        alert("❗ Enter a valid starting balance");
        return;
    }

    balance = amount;
    document.getElementById("balance").textContent = balance.toFixed(2);

    balanceInput.disabled = true;
    document.getElementById("betInput").disabled = false;
    document.getElementById("guessInput").disabled = false;
    document.getElementById("guessBtn").disabled = false;

    alert("✅ Balance set successfully!");
}

// CHECK GUESS
function checkGuess() {

    if (balance <= 0) {
        alert("❗ Please set your starting balance first");
        return;
    }

    if (!musicStarted) {
        bgMusic.play().catch(() => {});
        musicStarted = true;
    }

    const betInput = document.getElementById("betInput");
    const guessInput = document.getElementById("guessInput");
    const message = document.getElementById("message");
    const triesLeft = document.getElementById("triesLeft");

    currentBet = Number(betInput.value);
    const userGuess = Number(guessInput.value);

    if (!currentBet || currentBet < 1) {
        message.textContent = "❗ Enter a valid bet (R1 or more)";
        return;
    }

    if (currentBet > balance) {
        message.textContent = "❌ Bet exceeds balance";
        return;
    }

    if (userGuess < 1 || userGuess > 100) {
        message.textContent = "❗ Guess between 1 and 100";
        return;
    }

    attempts++;
    triesLeft.textContent = maxAttempts - attempts;

    // 🎉 WIN
    if (userGuess === numberToGuess) {
        const winAmount = currentBet; // 100% profit
        balance += winAmount;

        message.textContent = `🎉 YOU WON! +R${winAmount.toFixed(2)}`;

        bgMusic.pause();
        winSound.play();

        endGame(true);
        return;
    }

    // LOSE
    if (attempts >= maxAttempts) {
        balance -= currentBet;

        message.textContent =
            `❌ You lost! -R${currentBet.toFixed(2)} (Number was ${numberToGuess})`;

        bgMusic.pause();
        loseSound.play();

        endGame(false);
        return;
    }
}

// END GAME
function endGame(won) {
    document.getElementById("balance").textContent = balance.toFixed(2);

    document.getElementById("guessInput").disabled = true;
    document.getElementById("guessBtn").disabled = true;
    document.getElementById("restartBtn").style.display = "block";

    document.getElementById("betInput").value = "";

    if (won) {
        document.getElementById("gameBox").classList.add("win-animate");
    }
}

// RESTART GAME

function restartGame() {
    winSound.pause();
    loseSound.pause();
    bgMusic.pause();

    musicStarted = false;

    numberToGuess = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("triesLeft").textContent = maxAttempts;
    document.getElementById("message").textContent = "";
    document.getElementById("betInput").value = "";

    document.getElementById("guessInput").disabled = false;
    document.getElementById("guessBtn").disabled = false;
    document.getElementById("restartBtn").style.display = "none";

    document.getElementById("gameBox").classList.remove("win-animate");
}

// =====================
// BET SLIP SYSTEM (FIXED)
// =====================

let betSlip = [];
let totalStake = 0;

function addToBetSlip() {
    const betInput = document.getElementById("betInput");
    const betAmount = Number(betInput.value);

    if (!betAmount || betAmount < 1) {
        alert("❗ Enter a valid bet amount");
        return;
    }

    if (betAmount > balance) {
        alert("❌ Bet exceeds available balance");
        return;
    }

    betSlip.push({
        game: "Number Guess Game",
        amount: betAmount
    });

    totalStake += betAmount;
    betInput.value = "";

    updateBetSlip();
}

function updateBetSlip() {
    const betList = document.getElementById("betList");
    const total = document.getElementById("totalStake");

    betList.innerHTML = "";

    if (betSlip.length === 0) {
        betList.innerHTML = "<li>No bets added</li>";
    } else {
        betSlip.forEach((bet, index) => {
            const li = document.createElement("li");
            li.textContent = `🎯 ${bet.game} - R${bet.amount.toFixed(2)}`;
            betList.appendChild(li);
        });
    }

    total.textContent = totalStake.toFixed(2);
}

function placeBets() {
    if (betSlip.length === 0) {
        alert("❗ Add at least one bet to place");
        return;
    }

    if (totalStake > balance) {
        alert("❌ Total stake exceeds balance");
        return;
    }

    balance -= totalStake;
    document.getElementById("balance").textContent = balance.toFixed(2);

    alert(`✅ Bets placed successfully!\nTotal Stake: R${totalStake.toFixed(2)}`);

    betSlip = [];
    totalStake = 0;
    updateBetSlip();
}
