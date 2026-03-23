import express from 'express';
import jwt from 'jsonwebtoken';
import dotenv from "dotenv"
import { verify } from 'crypto';

dotenv.config()


const router= express.Router();

const verifyToken= async(req,res,next) => {
    try
    {
    const authhead=req.headers.authorization;
    const token= authhead  &&  authhead.split(" ")[1];
    if(!token)
    {
        return res.status(401).json("token is not found")
    }
    else
    {
        const tokenverify= jwt.verify(token,process.env.JWT_SECRET);
        req.user =tokenverify // attach user info from token
        next(); 
        
    }
}
     catch(e)
     {
         res.status(401).json({ message: "Token is invalid" });
        console.log("errror while token verification",e)
     }
}



// all the authenticate user is stored in the reruest by passport.js

router.get("/protected",verifyToken,(req,res)=>
{
    res.json(
        {
            id:req.user.id,
            name:req.user.name,
            email:req.user.email,
            avatar:req.user.avatar,
        }
    )
})

export default router;