import express from 'express';
import dotenv from 'dotenv';
import connectDB from './src/database/db.js';
import cors from 'cors'
import authRoutes from './src/routes/auth-routes.js';
import transactionRoutes from './src/routes/transaction-routes.js'
import summaryRoutes from './src/routes/summary-routes.js'

dotenv.config();


const app=express()

app.use(cors({
    origin:"*",
    credentials:true
}));
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/transactions",transactionRoutes);
app.use("/api/summary",summaryRoutes)

app.get("/",(req,res)=>{
    console.log("Server running");
    res.send("Money Monk is running here")
})

const PORT=process.env.PORT

const startServer=async()=>{

    try{
        await connectDB();
        app.listen(PORT,()=>console.log("Server running on", PORT));
    }catch(e){
        console.log(e);
    }
};

startServer();
