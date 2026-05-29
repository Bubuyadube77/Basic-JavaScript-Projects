let welcomeEl = document.getElementById("welcome-el")
let name = "Bubuya"
let greeting = "Welcome back "

welcomeEl.innerText = greeting + name

// welcomeEl.innerText = welcomeEl.innerText + " 👋"

welcomeEl.innerText += " 👋"