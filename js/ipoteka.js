let faiz4 = document.getElementById('faiz4')
let faiz7 = document.getElementById('faiz7')
let faiz8 = document.getElementById('faiz8')
let faiz11 = document.getElementById('faiz11')
let faiz12 = document.getElementById('faiz12')
let faiz13 = document.getElementById('faiz13')
let ipMebleg = document.getElementById('ipMebleg')
let ipMuddet = document.getElementById('ipMuddet')
let kredMEBLEGLERİ = document.getElementById('kredMEBLEGLERİ')
let MuddetİL = document.getElementById('MuddetİL')
let AyliqKreditOdenis = document.getElementById('AyliqKreditOdenis')
let KreditMeblegleri = document.getElementById('KreditMeblegleri')
let İlkinFaziDERECESİ = document.getElementById('İlkinFaziDERECESİ')
let ilkinFaizD = 4

function ipotekaHesab(){
    let P = +kredMEBLEGLERİ.value
    let A = +MuddetİL.value * 12
    let B = ilkinFaizD / 100 / 12

    let C = P * ((B * (1 + B) ** A) / ((1 + B) ** A - 1))

    ipMebleg.innerHTML = P + " ₼"
    KreditMeblegleri.innerHTML = P + " ₼"
    ipMuddet.innerHTML = MuddetİL.value + " il"

    AyliqKreditOdenis.innerHTML = C.toFixed(2) + " ₼"
}

function faizeBax4() {
    ilkinFaizD = 4
    faiz4.classList.add("active")
    faiz7.classList.remove("active")
    faiz8.classList.remove("active")
    faiz11.classList.remove("active")
    faiz12.classList.remove("active")
    faiz13.classList.remove("active")
    if (faiz4.classList.contains("active")) {
        İlkinFaziDERECESİ.innerHTML = 4 + "%"
    }
    ipotekaHesab()
}
function faizeBax7() {
    ilkinFaizD = 7
    faiz4.classList.remove("active")
    faiz7.classList.add("active")
    faiz8.classList.remove("active")
    faiz11.classList.remove("active")
    faiz12.classList.remove("active")
    faiz13.classList.remove("active")
    if (faiz7.classList.contains("active")) {
        İlkinFaziDERECESİ.innerHTML = 7 + "%"
    }
    ipotekaHesab()
}
function faizeBax8() {
    ilkinFaizD = 8
    faiz4.classList.remove("active")
    faiz7.classList.remove("active")
    faiz8.classList.add("active")
    faiz11.classList.remove("active")
    faiz12.classList.remove("active")
    faiz13.classList.remove("active")
    if (faiz8.classList.contains("active")) {
        İlkinFaziDERECESİ.innerHTML = 8 + "%"
    }
    ipotekaHesab()
}
function faizeBax11() {
    ilkinFaizD = 11
    faiz4.classList.remove("active")
    faiz7.classList.remove("active")
    faiz8.classList.remove("active")
    faiz11.classList.add("active")
    faiz12.classList.remove("active")
    faiz13.classList.remove("active")
    if (faiz11.classList.contains("active")) {
        İlkinFaziDERECESİ.innerHTML = 11 + "%"
    }
    ipotekaHesab()
}
function faizeBax12() {
    ilkinFaizD = 12
    faiz4.classList.remove("active")
    faiz7.classList.remove("active")
    faiz8.classList.remove("active")
    faiz11.classList.remove("active")
    faiz12.classList.add("active")
    faiz13.classList.remove("active")
    if (faiz12.classList.contains("active")) {
        İlkinFaziDERECESİ.innerHTML = 12 + "%"
    }
    ipotekaHesab()
}
function faizeBax13() {
    ilkinFaizD = 13
    faiz4.classList.remove("active")
    faiz7.classList.remove("active")
    faiz8.classList.remove("active")
    faiz11.classList.remove("active")
    faiz12.classList.remove("active")
    faiz13.classList.add("active")
    if (faiz13.classList.contains("active")) {
        İlkinFaziDERECESİ.innerHTML = 13 + "%"
    }
    ipotekaHesab()
}

