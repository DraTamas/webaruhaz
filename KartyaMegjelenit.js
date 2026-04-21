import { ADATOK } from "./adat.js";
import { Kartya } from "./Kartya.js";

const termekElem = document.getElementById("termek");

export function kartyaMegjelenit(){
    ADATOK.forEach((obj, index) => {
        const kartya = new Kartya(termekElem, index, obj);
        kartya.megjelenit(termekElem);
    });
}