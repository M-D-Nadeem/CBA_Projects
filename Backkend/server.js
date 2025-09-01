import express from "express"
const app=express()

app.use("/",(req,res)=>{
    res.send("Hello from Express")
})

app.listen(5004,()=>{
    console.log("Server is up");
    
})