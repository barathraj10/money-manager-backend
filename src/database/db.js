// Username:barathrajoffl_db_user
// Password:money-manager

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config()

const DB_URI=process.env.MONGO_DB_URI

if(!DB_URI){
    throw new Error("Mongo DB not connected!")
}

const connectDB=async()=>{
    try{
        mongoose.connect(DB_URI);
        console.log("Database connected successfully!");
    }catch(e){
        console.log("Error connecting Database:",e);
        process.exit(1);
    }
}

export default connectDB;