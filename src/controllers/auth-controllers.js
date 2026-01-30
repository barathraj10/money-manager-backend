import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/user-model.js'

const generateToken=(userId)=>{
    return jwt.sign({id:userId},process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXP
    });
}

const registerUser=async(req,res)=>{
    try{
        const {name,email, password}=req.body;

        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are required"});
        }

        const existing=await User.findOne({email});
        if(existing){
            return res.status(400).json({message:"User already existing"});
        }

        const salt=await bcryptjs.genSalt();
        const hashed=await bcryptjs.hash(password,salt);

        const user=await User.create({
            name,
            email,
            password:hashed
        })

        res.status(201).json({
            message:"Registration successful",
            token:generateToken(user._id),
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })
    }catch(e){
        res.status(500).json({message:e.message})
    }
};

const loginUser=async(req,res)=>{
    try{
        const {email, password}=req.body;

        if(!email || !password){
            return res.status(400).json({message:"All fields are required"})
        }

        const user=await User.findOne({email})
        if(!user) return res.status(400).json({message:"Invalid credentials"});

        const isMatch=await bcryptjs.compare(password, user.password);
        if(!isMatch) return res.status(400).json({message:"Invalid Password"});

        res.json({
            message:"Login Successful",
            token:generateToken(user._id),
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })
    }catch(e){
        res.status(500).json({message:e.message});
    }
}

export {registerUser, loginUser};