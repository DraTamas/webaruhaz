import Termeksor from "./Termeksor.js";

export default class Termeksormegjelenit {
    constructor(lista, szuloElem){
        this.lista = lista;
        this.szuloElem = szuloElem;
        this.megjelenit();
        this.esemenyKezeles();
    }

    esemenyKezeles(){

        window.addEventListener("kosarPlusz",(e)=>{
            this.lista[e.detail].db++;
            this.megjelenit();
        });

        window.addEventListener("kosarMinusz",(e)=>{
            if(this.lista[e.detail].db > 1){
                this.lista[e.detail].db--;
            }
            this.megjelenit();
        });

        window.addEventListener("kosarTorles",(e)=>{
            this.lista.splice(e.detail, 1);
            this.megjelenit();
        });
    }

    megjelenit(){
        this.szuloElem.innerHTML = "";

        this.lista.forEach((obj,index) => {
            new Termeksor(obj,index,this.szuloElem);
        });
    }
}