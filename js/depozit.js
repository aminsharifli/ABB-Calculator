let hay = document.getElementById('hay')
let hil = document.getElementById('hil')
let azn = document.getElementById('azn')
let usd = document.getElementById('usd')
let umQazanc = document.getElementById('umQazanc')
let odeFaiz = document.getElementById('odeFaiz')
let Faiz = document.getElementById('Faiz')
let deyisenPul = document.getElementById('deyisenPul')
let hesabPULL = document.getElementById('hesabPULL')
let pulTip = document.getElementById('pulTip')
let muddetSecim = document.getElementById("muddetSecim")
let muddet1 = document.getElementById('muddet1')
let muddet2 = document.getElementById('muddet2')
let muddet3 = document.getElementById('muddet3')
let muddet4 = document.getElementById('muddet4')

let secilmisMuddet = 3
let month = 3

let azeFaiz = 8
let useFaiz1 = 2
let useFaiz2 = 2.5

function heray(){
    hay.classList.add("active")
    hil.classList.remove("active")
    muddet()
}
function heril(){
    hay.classList.remove("active")
    hil.classList.add("active")
    muddet()
}
function AZN(){
    azn.classList.add("active")
    usd.classList.remove("active")
    muddet()
}
function USD(){
    azn.classList.remove("active")
    usd.classList.add("active")
    muddet()
}

function hesablaPul(){
    deyisenPul.innerHTML = hesabPULL.value
    muddet()
}

function muddet() {
    let a1 = +hesabPULL.value
    // her ay - azn
    let x1 = (a1 / 50) * month
    let x2 = (a1 / 150) * month
    // her il - azn
    let y1 = (a1 / 50) * month
    let y2 = (a1 / 12.5) * month
    // her ay - usd
    let z1 = (a1 / 200) * month
    let z2 = (a1 / 600) * month
    // her il - usd
    let b1 = (a1 / 160) * month
    let b2 = (a1 / 40) * month

    if (hay.classList.contains("active") && azn.classList.contains("active")) {
        odeFaiz.innerHTML = x2.toFixed(2) + " ₼"
        umQazanc.innerHTML = x1.toFixed(2) + " ₼"
        Faiz.innerHTML = azeFaiz + " %"
        pulTip.innerHTML = " ₼"
        muddet1.style.display = "block"
        muddet2.style.display = "none"
        muddet3.style.display = "none"
        muddet4.style.display = "none"
    }
    else if (hil.classList.contains("active") && azn.classList.contains("active")) {
        odeFaiz.innerHTML = y2.toFixed(2) + " ₼"
        umQazanc.innerHTML = y1.toFixed(2) + " ₼"
        Faiz.innerHTML = azeFaiz + " %"
        pulTip.innerHTML = " ₼"
        muddet1.style.display = "none"
        muddet2.style.display = "block"
        muddet3.style.display = "none"
        muddet4.style.display = "none"
    }
    else if (hay.classList.contains("active") && usd.classList.contains("active")) {
        odeFaiz.innerHTML = z2.toFixed(2) + " $"
        umQazanc.innerHTML = z1.toFixed(2) + " $"
        Faiz.innerHTML = useFaiz1 + " %"
        pulTip.innerHTML =" $"
        muddet1.style.display = "none"
        muddet2.style.display = "none"
        muddet3.style.display = "block"
        muddet4.style.display = "none"
    }
    else if (hil.classList.contains("active") && usd.classList.contains("active")) {
        odeFaiz.innerHTML = b2.toFixed(2) + " $"
        umQazanc.innerHTML = b1.toFixed(2) + " $"
        Faiz.innerHTML = useFaiz2 + " %"
        pulTip.innerHTML =" $"
        muddet1.style.display = "none"
        muddet2.style.display = "none"
        muddet3.style.display = "none"
        muddet4.style.display = "block"
    }
    
}
function muddett(element) {
    let parent = element.parentElement;
    let buttons = parent.querySelectorAll('button');

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }

    element.classList.add('active');

    month = +element.innerText;
    muddet();

}

