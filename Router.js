import express from "express";
import { Data, Status } from "./Model.js";

class Routes{
    constructor(){
        this.router = express.Router()
        this.data = Data
        this.status = Status
        this.#getRoute()
    }
    
    #getRoute(){
        this.router.get("/data", async (req,res)=>{
            const response = await this.data.findAll()
            return res.status(200).json({ msg: "Fetch Data", response})
        })
        this.router.get("/status", async (req,res)=>{
            const response = await this.status.findAll()
            return res.status(200).json({ msg: "Fetch Status", response})
        })
        this.router.get("/getAll", async (req,res)=>{
            const status = await this.status.findAll()
            const data = await this.data.findAll()
            return res.status(200).json({ msg: "Fetch All", data, status})
        })
    }
}

export default new Routes().router