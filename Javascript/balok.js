const prompt = require('prompt-sync')();
let panjang = Number(prompt('masukkan panjang: '))
let lebar = Number(prompt('masukkan lebar: '))
let tinggi = Number(prompt('masukkan tinggi: '))
let luas = 2 * (panjang * lebar + panjang * tinggi + lebar * tinggi)
let volume = panjang * lebar * tinggi

console.log("================================");
console.log("            H A S I L           ");
console.log("================================");

console.log(panjang, lebar, tinggi)
console.log('Luas permukaan balok:', luas)
console.log('Volume balok:', volume)