const prompt=require('prompt-sync')({sigint:true});
let luasAlas=Number(prompt('masukkan luas alas: '));
let tinggi=Number(prompt('masukkan tinggi: '));
let keliling=Number(prompt('masukkan keliling: '));
let luasPermukaan=luasAlas*2+tinggi*keliling;
let kelilingAlas=Number(prompt('masukkan keliling alas: '));
let volume=luasAlas*tinggi;

console.log("================================");
console.log("            H A S I L           ");
console.log("================================");

console.log('Luas permukaan prisma segitiga:', luasPermukaan)
console.log('Volume prisma segitiga:', volume) 
console.log('Keliling prisma segitiga:', keliling)
