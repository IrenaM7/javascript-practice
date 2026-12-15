const cwetok = "alokazja";
const kolwoAlokazja = 30;
const cenaOdna_alokazja = 85;
const prodaz1 = 7;
const prodaz2 = 5;
const skidka = 15;
const skidkaProdaz = ((prodaz1 + prodaz2) * cenaOdna_alokazja * skidka) / 100;
const ostatok = kolwoAlokazja - (prodaz1 + prodaz2);
const prodazaItigo = prodaz1 + prodaz2;
const dochod = prodazaItigo * cenaOdna_alokazja;
const dochod_Skidka = dochod - skidkaProdaz;

console.log(ostatok);
console.log(prodazaItigo);
console.log(dochod);
console.log(dochod_Skidka);
console.log(skidkaProdaz);
