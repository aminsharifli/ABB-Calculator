let avtoQiymet = document.getElementById('avtoQiymet')
let ilkOden = document.getElementById('ilkOden')
let kreditMud = document.getElementById('kreditMud')
let aQiymet = document.getElementById('aQiymet')
let odenisFaiz = document.getElementById('odenisFai')
let kreditAy = document.getElementById('kreditAy')
let ilkFaizDerecesi = document.getElementById('ilkFaizDerecesi')
let ayliqOdenis = document.getElementById('ayliqOdenis')
let kreditMeblegi = document.getElementById('kreditMeblegi')
let komissiya = document.getElementById('komissiya')
let ayliqUmumiOdenis = document.getElementById('ayliqUmumiOdenis')
faizDerecesi = 14

function avtoHesab(){
    let q1 = +avtoQiymet.value
    let w1 = +ilkOden.value
    let e1 = +kreditMud.value
    
    let ilkFaiz = q1*w1/100
    let KreditQiymet = q1 - ilkFaiz
    let ayliqFaizDerece = faizDerecesi/100/12
    let odemeliOlunan = KreditQiymet*((ayliqFaizDerece*(1+ayliqFaizDerece)**e1)/((1+ayliqFaizDerece)**e1 - 1))

    ayliqOdenis.innerHTML = odemeliOlunan.toFixed(2) + " ₼"
    ayliqUmumiOdenis.innerHTML = (odemeliOlunan*e1).toFixed(2) + " ₼"
    kreditMeblegi.innerHTML = KreditQiymet.toFixed(2) + " ₼"
    komissiya.innerHTML = (KreditQiymet*0.005).toFixed(2) + " ₼"
    aQiymet.innerHTML = q1 + " ₼"
    odenisFai.innerHTML = w1 + " %"
    kreditAy.innerHTML = e1 + " ay"
}
function Elektrik() {
    elec.classList.add("active")
    hibr.classList.remove("active")
    dige.classList.remove("active")
    if (elec.classList.contains("active")) {
        ilkOden.value = 10
        faizDerecesi = 14
        ilkFaizDerecesi.innerHTML = faizDerecesi + " %"
    }
    avtoHesab()
}
function Hibrid() {
    elec.classList.remove("active")
    hibr.classList.add("active")
    dige.classList.remove("active")
    if (hibr.classList.contains("active")) {
        ilkOden.value = 20
        faizDerecesi = 14.5
        ilkFaizDerecesi.innerHTML = faizDerecesi + " %"
    }
    avtoHesab()
}
function Diger() {
    elec.classList.remove("active")
    hibr.classList.remove("active")
    dige.classList.add("active")
    if (dige.classList.contains("active")) {
        ilkOden.value = 40
        faizDerecesi = 15
        ilkFaizDerecesi.innerHTML = faizDerecesi + " %"
    }
    avtoHesab()
}