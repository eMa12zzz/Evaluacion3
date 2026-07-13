import nodemailer from "nodemailer"
import crypto from "crypto"
import jsonwebtoken from "jsonwebtoken"
import bcrypt from "bycript"

import clientsM from "../../models/clients.js"

import { config } from "../../../confg.js";

const registerC={};

registerC.register = async (req,res) => {
    try {
        let{
           name,
           email,
           password,
           isVerified,
           loginAttempts,
           timeOut 
        }=req.body

        const existClient =await clientsM.findOne({email});
        if (existClient) {
            return res.status(400).json({message:"The client already exist"})
        }

        const passwordHash = await bcrypt.hash(password,10)

        const newClient = new clientsM({
            name,
           email,
           password: passwordHash,
           isVerified: isVerified || false,
           loginAttempts,
           timeOut 
        })

        await newClient.save();

        const verificationCode = crypto.randomBytes(3).toString("hex");
        const tokenCode = jsonwebtoken.sign(
            {email, verificationCode},
            config.JWT.secret,
            {expiresIn:"15m"}
        )

        res.cookie("verificaionTokenCookie", tokenCode, {
            maxAge: 15*60*1000,
        })

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{
                user: config.email.user_email,
                pass: config.email.user_password
            },
        });

        const mailOptions={
            from: config.email.user_email,
            to: email,
            subject: "Verification code",
            text: "Your verification code is:" + verificationCode
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log(error);
                return res.status(500).json({message:"Error sending email"})
            }

            return res.status(200).json({message:"email sent successfully"})
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"Internal Server Error"})
    }
}

 registerC.verifyCode = async (req,res) => {
        try {
            const {verificationCode} = req.body;
            const token = req.cookies.verificaionTokenCookie;
            
            const decoded = jsonwebtoken.verify(token, config.JWT.secret);
            const {email, verificationCode: storedCode} = decoded;

            if (verificationCode !== storedCode) {
                return res.status(400).json({message:"Invalid verification code"})
            }
            const client = await clientsM.findOne({email});
            client.isVerified = true;
            await client.save();

            res.clearCookie("verificaionTokenCookie");
            res.json({message:"Email verified successfully"})
        } catch (error) {
            console.log(error);
            return res.status(500).json({message:"Internal Server Error"})
        }
    }

export default registerC;