import todoModell from "../modell/todoModell.js";
import todokView from "../view/todokView.js";

export default class todoController{
    #szElem
    #todoModell = {}
    #todoLista = []
    constructor(){
        this.#todoModell = new todoModell()
        this.#todoLista =  [...this.#todoModell.getLista()];
        this.#szElem = document.querySelector("article");
        this.#szElem.innerHTML = "";
        new todokView(this.#todoLista, this.#szElem);
        this.esemenykezelo()
    }

    esemenykezelo(){
        window.addEventListener("kivalaszt", (event)=>{
            
            this.#todoLista =  [...this.#todoModell.getLista()];
            this.#szElem.innerHTML = "";
            new todokView(this.#todoLista, this.#szElem);
        }) 
    }
}