export default class todoElemView{
    #text
    #szElem = "";
    constructor(text, index, szElem){
        this.#text = text;
        this.index = index;
        this.#szElem = szElem
        this.megjelenit()
        this.textElem = document.querySelector(".text:last-child");
        this.pipaElem = this.textElem.querySelector(".pipa");
        this.ikszElem = this.textElem.querySelector(".iksz");
        this.esemenykezeloTorol()
        this.esemenykezeloElvegez()
    }

    megjelenit(){
        let html = `<p class="text">${this.#text}
                    <button class="pipa">✔</button>
                    <button class="iksz">❌</button></p>`;
        this.#szElem.insertAdjacentHTML("beforeend", html);
    }

    esemenykezeloTorol(){
        this.ikszElem.addEventListener("click", ()=>{
            const e = new CustomEvent("torol", {detail : this.index});  
            window.dispatchEvent(e);
        });
    }

    esemenykezeloElvegez(){
        this.pipaElem.addEventListener("click", ()=>{
            this.textElem.style.color="green";
        });
    }
}