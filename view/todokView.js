import todoElemView from "./todoElemView.js";

export default class todokView{
    #szElem = "";
    #allapotLista = [];
    constructor(lista, szElem){
        this.#allapotLista = lista
        this.#szElem = szElem
        this.megjelenit()
    }

    megjelenit(){
        for (let index = 0; index < this.#allapotLista.length; index++) {
            new todoElemView(this.#allapotLista[index], index, this.#szElem)
        }
    }
}