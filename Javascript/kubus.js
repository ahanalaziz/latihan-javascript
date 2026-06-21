const prompt = require('prompt-sync')({sigint:true});
let sisi = Number(prompt('masukkan sisi: '))
let luas = sisi * sisi
let volume = sisi * sisi * sisi

console.log("================================");
console.log("            H A S I L           ");
console.log("================================");

console.log(sisi)
console.log('Luas permukaan persegi:', luas)
console.log('Volume persegi:', volume)