let countEl = document.getElementById("count-el")
console.log(countEl)

let count = 0
function increment() {
    count += 1
    countEl.textContent = count
}

let saveEl = document.getElementById("save-el")

function save() {
    let strCount = count + " - " 
    saveEl.textContent += strCount
    countEl.textContent = 0
    count = 0
    console.log(saveEl.textContent)
}