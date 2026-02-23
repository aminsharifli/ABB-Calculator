let kCal = document.getElementById("kCal");
let dCal = document.getElementById("dCal");
let aCal = document.getElementById("aCal");
let iCal = document.getElementById("iCal");

let kBtn = document.getElementById("kBtn");
let dBtn = document.getElementById("dBtn");
let aBtn = document.getElementById("aBtn");
let iBtn = document.getElementById("iBtn");

function kredit() {
    kCal.style.display = "block"
    dCal.style.display = "none"
    aCal.style.display = "none"
    iCal.style.display = "none"

    kBtn.classList.add("active")
    dBtn.classList.remove("active")
    aBtn.classList.remove("active")
    iBtn.classList.remove("active")
}
function depozit() {
    kCal.style.display = "none"
    dCal.style.display = "block"
    aCal.style.display = "none"
    iCal.style.display = "none"

    kBtn.classList.remove("active")
    dBtn.classList.add("active")
    aBtn.classList.remove("active")
    iBtn.classList.remove("active")
}
function avto() {
    kCal.style.display = "none"
    dCal.style.display = "none"
    aCal.style.display = "block"
    iCal.style.display = "none"

    kBtn.classList.remove("active")
    dBtn.classList.remove("active")
    aBtn.classList.add("active")
    iBtn.classList.remove("active")
}
function ipoteka() {
    kCal.style.display = "none"
    dCal.style.display = "none"
    aCal.style.display = "none"
    iCal.style.display = "block"

    kBtn.classList.remove("active")
    dBtn.classList.remove("active")
    aBtn.classList.remove("active")
    iBtn.classList.add("active")
}
