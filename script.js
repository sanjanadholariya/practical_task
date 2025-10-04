const guessNumber = () => {
    const guess = document.getElementById("guessInput").value;
    const result = document.getElementById("result");
    let showNumber = document.getElementById("showNumber");
    let totalGuessesNo = localStorage.getItem("totalGuesses") || 0;
    const tryAgainButton = document.getElementById('tryAgainButton')
    const score = localStorage.getItem("score") || 0;


    showNumber = Math.floor(Math.random() * 100);
    console.log(showNumber);

    if (guess < 1 || guess > 100) {
        result.textContent = "Please enter a number between 1 and 100.";
        document.getElementById("tryAgainButton").style.display = "inline"
        return;
    }

    document.getElementById("score").textContent = "Score: " + score;

    document.getElementById("showNumber").textContent = showNumber;

    if (guess === showNumber) {
        result.textContent = " 🥳 You guessed the correct number!";
        document.getElementById("guessButton").disabled = true;
        score++;
    } else if (guess < showNumber) {
        result.textContent = " 😓 Too low! Try again.";

        document.getElementById("guessButton").disabled = true;
    } else {
        result.textContent = " 😓 Too high! Try again.";
        document.getElementById("guessButton").disabled = true;
    }

    totalGuessesNo++;
    

    document.getElementById('totalGuesses').textContent = "Total Guesses: " + totalGuessesNo
    JSON.stringify(localStorage.setItem("totalGuesses", totalGuessesNo));
    JSON.stringify(localStorage.setItem("score", score));
    JSON.stringify(localStorage.setItem("guessList", guess));
    tryAgainButton.style.display = "inline"
    document.getElementById("showNumber").style.display = "block";
    document.getElementById('resetButton').style.display = "inline";


};

const tryAgain = () => {
    document.getElementById("guessButton").disabled = false;
    document.getElementById("result").textContent = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("showNumber").textContent = "";
    const tryAgainButton = document.getElementById('tryAgainButton')
    tryAgainButton.style.display = "none";

    document.getElementById("showNumber").style.display = "none";
}

const resetGame = () => {
    localStorage.removeItem("score");
    localStorage.removeItem("totalGuesses");
    window.location.reload();

    console.log("reset")

    document.getElementById("guessButton").disabled = false;
    document.getElementById("result").textContent = "";
    document.getElementById("guessInput").value = "";
    document.getElementById("showNumber").textContent = "";

}

const previousList = () => {
    let guessList = json.parse(localStorage.getItem("guessList"));

    if (guessList) {
        var tbl = `
    <tr>
    <td>${guessList}</td>
    </tr>
    `
    }
    else {
        var tbl = `
        <tr>
        <td>No previous guesses</td>
        </tr>
        `
    }

    document.getElementById("guessList").innerHTML = tbl;
}