import mongoose from 'mongoose'

const transactionSchema=mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    type:{
        type:String,
        required:true,
        enum:["income", "expense"]
    },
    amount:{
        type:Number,
        required:true,
        min:1
    },
    category:{
        type:String,
        required:true,
        trim:true
    },
    division:{
        type:String,
        required:true,
        enum:["office", "personal"]
    },
    description:{
        type:String,
        default:"",
        trim:true,
    }
},{timestamps:true});

const Transaction=mongoose.model("Transaction", transactionSchema);

export default Transaction;