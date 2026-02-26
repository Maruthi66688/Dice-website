function rollDice() {
    const dice = document.getElementById("dice");

    // Add rotation class
    dice.classList.add("roll");

    // Generate number after animation starts
    setTimeout(() => {
        const randomNumber = Math.floor(Math.random() * 6) + 1;
        dice.innerText = randomNumber;
    }, 300);

    // Remove animation class so it can repeat
    setTimeout(() => {
        dice.classList.remove("roll");
    }, 600);
}