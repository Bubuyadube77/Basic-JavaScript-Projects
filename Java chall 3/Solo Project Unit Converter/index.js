let inputEl = document.getElementById("data-entry")
let convertBtn = document.getElementById("convert-btn")
let lengthEl = document.getElementById("length")
let volumeEl = document.getElementById("volume")
let massEl = document.getElementById("mass")

const meterToFeet = 3.281
const litreToGallon = 0.264
const kiloToPound = 2.205
let currentValue = 0

function convert(value, rate) {
    return{
        multiply : (value * rate).toFixed(3),
        divide : (value / rate).toFixed(3)
    }
}

convertBtn.addEventListener("click", function() {
    let currentValue = Number(inputEl.value)
    let length = convert(currentValue, meterToFeet)
    let volume = convert(currentValue, litreToGallon)
    let mass = convert(currentValue, kiloToPound)

    lengthEl.textContent = `${currentValue} metres = ${length.multiply} feet | ${currentValue} feet = ${length.divide} metres`
    volumeEl.textContent = `${currentValue} litres = ${volume.multiply} gallons | ${currentValue} gallons = ${volume.divide} litres`
    massEl.textContent = `${currentValue} kilograms = ${mass.multiply} pounds | ${currentValue} pounds = ${mass.divide} kilograms`
})




