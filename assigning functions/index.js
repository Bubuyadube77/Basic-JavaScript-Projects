/* let player1 = 130
let player2 = 120

function getFastestTime() {
    if (player1 < player2) {
        return player1
    }
    else if (player2 < player1) {
        return player2
    }
    else {
        return player1
    }
} 

let fastestTime = getFastestTime()
console.log(fastestTime)

function getRaceTime() {
    return player1 + player2
}

let totalRaceTime = getRaceTime()
console.log(totalRaceTime)

let randomNumber = Math.random() * 6

console.log(randomNumber) 

let flooredNumber = Math.floor(3.45956965)
console.log(flooredNumber)

let flooredNumber1 = Math.floor(Math.random() * 6)
console.log(flooredNumber1)

let flooredNumber2 = Math.floor(Math.random() * 6) + 1
console.log(flooredNumber2) */

function rollDice() {
    let outCome = Math.floor(Math.random() * 6) + 1
    console.log(outCome)
}

rollDice()