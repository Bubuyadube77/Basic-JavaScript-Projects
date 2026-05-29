let num1 = 10
let num2 = 5
let num1El = document.getElementById("num1-el")
num1El.textContent = num1
let num2El = document.getElementById("num2-el")
num2El.textContent = num2

function add() {
    let answer = num1 + num2
    let answerEl = document.getElementById("answer-el")
    answerEl.textContent = answer
}

function subtract() {
    let answer = num1 - num2
    let answerEl = document.getElementById("answer-el")
    answerEl.textContent = answer
}

function divide() {
    let answer = num1 / num2
    let answerEl = document.getElementById("answer-el")
    answerEl.textContent = answer
}

function multiply() {
    let answer = num1 * num2
    let answerEl = document.getElementById("answer-el")
    answerEl.textContent = answer
}



