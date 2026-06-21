const prompt=require('prompt-sync')({sigint:true});
let panjang=Number(prompt('masukkan panjang: '));
let lebar=Number(prompt('masukkan lebar: '));
let luas=panjang*lebar;
let keliling=2*(panjang+lebar);

console.log("================================");
console.log("            H A S I L           ");
console.log("================================");

console.log('Luas permukaan persegipanjang:', luas)
console.log('Keliling persegipanjang:', keliling)