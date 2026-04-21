import { ADATOK } from "./adat.js";

export class Kartya{
    constructor(szuloElem, index, obj){
        this.obj = obj;
        this.index = index;
        this.termekElem = null;
        this.szuloElem = szuloElem;
    }

    megjelenit() {
        this.szuloElem.insertAdjacentHTML("beforeend", `
            <div class="kep">
                <img src="${this.obj.src}" alt="${this.obj.nev}">
                <p class="cim">${this.obj.nev}</p>
                <p class="leiras">${this.obj.leir}</p>
            </div>
            `);

            this.termekElem = this.szuloElem.lastElementChild;

            this.termekElem.addEventListener("click", () => {

                document.querySelectorAll(".kep").forEach(elem => {
                    if (elem !== this.termekElem) {
                        elem.classList.remove("aktiv");
                    }
                });

                this.termekElem.classList.toggle("aktiv");
                
                const esemeny = new CustomEvent("kivalaszt", {
                    detail: this.index
                })
                window.dispatchEvent(esemeny);
            })
    }


}