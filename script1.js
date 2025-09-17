const cotadorDolar = 5.25
const cotadorEuro = 5.90

let valorEmReais = 100
   
const emDolar = valorEmReais / cotadorDolar 
const emEuro = valorEmReais / cotadorEuro

console.log(`valor em reais: R$ ${valorEmReais}`)
console.log(`valor em dolar: US$ ${emDolar.toFixed(2)}`)
console.log(`valor em euro: € ${emEuro.toFixed(2)}`)