const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");


const port=8000;

const app=express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors()); 

mongoose.connect("mongodb://127.0.0.1:27017/expense")
.then(()=>{console.log("Successfully DB connected")})
.catch((err)=>{console.log("There is an error: ",err)});

const userAmount=new mongoose.Schema({
    amount:{
        type: String,
        required: true
    }
})

const amount=mongoose.model("useramount",userAmount);


app.post("/account",async (req,res)=>{
    const body=req.body;
    if(!body||!body.amount){
        return res.status(400).json({ msg: "All fields are required" })
    }
    const data=await amount.create({
        amount: body.amount
    })
    console.log(req.body)

    return res.json({ msg: "ok" });

})



app.listen(port,()=>{
    console.log(`SERVER STARTED AT PORT: ${port}`);
})
