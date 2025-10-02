import express from "express";
import router from "./Router.js";

class App{
    constructor(){
        this.app = express()
        this.#middleware()
        this.#connection()
    }

    #middleware(){
        this.app.use(router)
    }

    #connection(){
        this.app.listen(3000, ()=>{
            console.log("Running Port!")
        })
    }
}

export default new App().app
