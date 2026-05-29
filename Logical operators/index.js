let hasCompletedCourse = true
let giveCertificate = true

if (hasCompletedCourse === true && giveCertificate === true) {
    generateCertificate()
}

if (hasCompletedCourse === true){
    if (giveCertificate === true) {
        generateCertificate()
    }
}

function generateCertificate() {
    console.log("Generating Certificate.......")
}


let hasSolvedChallenge = false
let hasHintsLeft = false

if (hasSolvedChallenge === false && hasHintsLeft === false) {
    showSolution()
}

else {
    console.log("Hint........")
}

function showSolution() {
    console.log("Showing Solution......")
}


let likesDocumentaries = true
let likesStartups = true

if (likesDocumentaries === true || likesStartups === false) {
    recommendMovie()
}

function recommendMovie() {
    console.log("Hey, check out this new film we think you will like")
}