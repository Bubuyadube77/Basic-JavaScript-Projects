let fighters = ["🐉", "🐥", "🐊","💩", "🦍", "🐢", "🐩", "🦭", "🦀", "🐝", "🤖", "🐘", "🐸", "🕷","🐆", "🦕", "🦁"]

let stageEl = document.getElementById("stage")
let fightButton = document.getElementById("fightButton-el")


fightButton.addEventListener("click", function(){
    let emoji1 = Math.floor( Math.random() * fighters.length )
    let emoji2 = Math.floor( Math.random() * fighters.length )
    let outcome = fighters[emoji1] + " vs " + fighters[emoji2]
    stageEl.textContent = outcome
})

