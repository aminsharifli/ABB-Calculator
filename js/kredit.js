let ntc1 = document.getElementById('ntc1')
let meb = document.getElementById('meb')
let ntc2 = document.getElementById('ntc2')
let mud = document.getElementById('mud')
let ntc3 = document.getElementById('ntc3')
let fz = document.getElementById('fz')
let Utnc = document.getElementById('Untc')

function hesabla(){
    let a = +meb.value
    let b = +mud.value
    let c = +fz.value
    ntc1.innerHTML=`${a} ₼`
    ntc2.innerHTML=`${b} ay`
    ntc3.innerHTML=`${c} %`
    let x = (c/b)/100
    let y = (a*((x*(1+x)**b)/((1+x)**b-1))).toFixed(2)

    Untc.innerHTML= `${y} ₼`
}