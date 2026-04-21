export default class Termeksor {
    #obj = {};
    #index = 0;
    constructor(obj = { db, nev }, index, szuloElem) {
        this.#obj = obj;
        this.szuloElem = szuloElem;
        this.#index = index;
        this.megjelenit();
    }
    megjelenit() {
        this.szuloElem.insertAdjacentHTML("beforeend", `);
            <div class="tarolo">
                <p>${this.#obj.nev}| darabszam: ${this.#obj.db}</p>
                <button class= "kosarba">+</button>
                <button class="torles">-</button>
            </div>`);

        const elem = this.szuloElem.lastElementChild;

        elem.querySelector(".kosarba").addEvenetListener("click", () =>{
            window.dispatchEvent(new CustomEvent("kosarPlusz", {
                detail: this.#index
            }));
        });

        elem.querySelector(".torles").addEvenetListener("click", () =>{
            window.dispatchEvent(new CustomEvent("kosarMinusz", {
                detail: this.#index
            }));
        });
        
    }
}