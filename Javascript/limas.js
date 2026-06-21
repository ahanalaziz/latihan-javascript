const prompt = require('prompt-sync')({ sigint: true });

let Lalas = Number(prompt('Masukan luas alas : '));
let tinggi = Number(prompt('Masukan tinggi : '));
let sclubung = Number(prompt('Masukan sisi selubung : '));

let Volume = (1/3) * Lalas * tinggi;
let Luasp = Lalas + sclubung; // luas permukaan = alas + selubung

console.log('===============');
console.log('   H A S I L   ');
console.log('---------------');

console.log(`Volume limas\t: ${Volume.toFixed(2)} cm³`);
console.log(`Luas alas\t: ${Lalas.toFixed(2)} cm²`);
console.log(`Luas permukaan\t: ${Luasp.toFixed(2)} cm²`);