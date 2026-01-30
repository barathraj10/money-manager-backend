import jwt from 'jsonwebtoken'
import User from '../models/user-model.js'
import dotenv from 'dotenv';

dotenv.config();

const protect = async(req, res, next)=>{
    try{
        const authHead=req.headers.authorization;

        if(!authHead || !authHead.startsWith("Bearer "))
            return res.status(400).json({message:"Not Authorized, No token"});

        const token=authHead.split(" ")[1];
        const decoded=jwt.verify(token, process.env.JWT_SECRET);

        req.user=await User.findById(decoded.id).select("-password");

        if(!req.user) return res.status(401).json({message:"User Not Found!"});

        next();
    }catch(e){
        res.status(401).json({message:e.message});
    }

}

export {protect};