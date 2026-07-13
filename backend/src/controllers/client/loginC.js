import bcrypt from "bcrypt"
import jsonwebtoken from "jsonwebtoken"

import modelC from "../../models/clients.js"

import { config } from "../../../confg.js"

const loginClients = {}

loginClients.login = async (req,res) => {
    try {
        const {email, password}= req.body;
        const userFoud = await modelC.findOne({email})
        if (!userFoud) {
            return res.status(404).json({message:"Clients not found"})
        }

        if (userFoud.timeOut&&userFoud.timeOut>Date.now()) {
            return res.status(403).json({message:"Cuenta bloqueada"})
        }

        const isMatch = await bcrypt.compare(password, userFoud.password)

        if(!isMatch){
            userFoud.loginAttempts=(userFoud.loginAttempts||0)+1;

            if (userFoud.loginAttempts>=5) {
                userFoud.timeOut=Date.now()+15*60*1000;
                userFoud.loginAttempts=0;

                await userFoud.save();
                return res.status(403).json({message:"bloqueado papu"})
            }
            await userFoud.save();
            return res.status(403).json({message:"incorrecto"})
        }

        userFoud.loginAttempts=0;
        userFoud.timeOut=null;
        await userFoud.save();

        const token = jsonwebtoken.sign(
            {id:userFoud._id,userType:"clients"},
            config.JWT.secret,
            {expiresIn:"30d"}
        )

        res.cookie("authCookie, token");
        return res.status(200).json({message:"exito"})
    } catch (error) {
        console.log(error + "Error")
        return res.status(500).json("Internal server error") 
    }
}

export default loginClients;