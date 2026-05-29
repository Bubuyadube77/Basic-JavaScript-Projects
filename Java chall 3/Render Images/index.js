// Create a function that renders the three team images
// Use a for loop, template strings (``), plus equals (+=)
// .innerHTML to solve the challenge.

const imgs = [
    "images/hip1.jpg",
    "images/hip2.jpg",
    "images/hip3.jpg"
]

let containerEl = document.getElementById("container")

/* 

option 1

function renderImage(){
    for(let i=0; i<imgs.length; i++) {
        containerEl.innerHTML +=`<img class="team-img" src="${imgs[i]}">`
    }
}

renderImage()*/


function renderImage(){
    let imgsDom = ""
    for(let i=0; i<imgs.length; i++) {
        imgsDom +=`<img alt="Employee in the company" class="team-img" src="${imgs[i]}">`
    }
    containerEl.innerHTML = imgsDom
}

renderImage()