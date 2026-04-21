import { ADATOK } from "./adat.js";
import { kartyaMegjelenit } from "./KartyaMegjelenit.js";
import Termeksormegjelenit from "./Termeksormegjelenit.js";

const kosarElem = document.getElementById("tarolo");

const kosar = []; 

kartyaMegjelenit();

const kosarKezelo = new Termeksormegjelenit(kosar, kosarElem);

window.addEventListener("kivalaszt", (event) => {
    const index = event.detail;
    const termek = ADATOK[index];

    const letezik = kosar.find(item => item.nev === termek.nev);

    if (letezik) {
        letezik.db++;
    } else {
        kosar.push({ ...termek, db: 1 });
    }

    kosarKezelo.megjelenit();
});