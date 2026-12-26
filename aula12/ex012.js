var agora = new Date()
var hora = agora.getDay()
console.log(`Agora são exatamente ${hora} horas`)
if (hora < 12) {
    console.log(`Bomn dia!`)
} else if (hora <= 18) {
    console.log(`Boa Tarde!`)
} else {
    console.log(`Boa Note!`)
}

// Condição Aninhada