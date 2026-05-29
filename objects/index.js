/*
Exercise 1

airBnb = {
    houseLocation: ["LA", "New-York", "Washingtion", "Nevada", "Las-Vegas"],
    availableHouses: 250,
    numberOfBedrooms: [1, 2, 3, 4, 5],
    availability: true
}

console.log(airBnb.houseLocation)
console.log(airBnb.availableHouses)

Exercise 2

personalInfo = {
    name: "Bubuya",
    age: 31,
    country: "Zimbabwe"
}

function logData() {
    console.log(personalInfo.name + " is " + personalInfo.age + " years old and lives in " + personalInfo.country)
}

logData()

//Exercise 3

let age = 5

function discountGiver() {
    if (age < 6) {
        console.log("Free")
    }

    else if (5 < age < 18) {
        console.log("Child Discount")
    }

    else if (17 < age < 27) {
        console.log("Student Discount")
    }

    else if (26 < age < 67) {
        console.log("Full Price")
    }

    else {
        console.log("Senior Citizen discount")
    }
}

discountGiver()

//Exercise 4

let largeCountries = ["China", "India", "USA", "Russia", "Canada"]

for (let i = 0; i < largeCountries.length; i += 1) {
    console.log(largeCountries[i])
}


//Exercise 5

let largeCountries = ["Tuvalu", "India", "USA", "Russia", "Monaco"]

console.log(largeCountries)
largeCountries.shift()
console.log(largeCountries)
largeCountries.pop()
console.log(largeCountries)
largeCountries.push("Canada")
console.log(largeCountries)
largeCountries.unshift("China")
console.log(largeCountries)


// Exercise 6

let dayOfTheMonth = 31
let weekday = "Friday"

if (dayOfTheMonth === 13 && weekday === "Friday") {
    console.log("Its Friday the 13th")
}

else {
    console.log("Normal Friday")
}



let item = ["rock", "paper", "scissors"]

function randomItem() {
    let chosenItem = Math.floor(Math.random()*3) + 1

    if (chosenItem === 1) {
        console.log(item[0])
    }
    else if (chosenItem === 2) {
        console.log(item[1])
    }
    else {
        console.log(item[2])
    }
}

randomItem()

*/

/* let item = ["rock", "paper", "scissors"]

function randomItem() {
    let chosenItem = Math.floor(Math.random()*3) 
    return item[chosenItem]
}

console.log(randomItem())

*/

let item = ["rock", "paper", "scissors"]

function randomItem() {
    let chosenItem = Math.floor(Math.random()*3) + 1

    if (chosenItem === 1) {
        return (item[0])
    }
    else if (chosenItem === 2) {
        return (item[1])
    }
    else {
        return (item[2])
    }
}

console.log(randomItem())