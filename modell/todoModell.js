export default class todoModell{
    #lista = ["példa","bevásárlás"];
    constructor(){
        this.listaFeltolt()
    }

    listaFeltolt(text){
        this.#lista.push(text);
    }

    getLista(){
        return this.#lista
    }

    torol(index){
        this.#lista.splice(index, 1);
    }
}