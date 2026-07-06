const db=require("./db");
const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("SmartAgri Server Running...");
});

app.listen(5000, () => {
    console.log("Server Started");
});
app.post("/register",(req,res)=>{

const {fullname,email,password}=req.body;

const sql="INSERT INTO users(fullname,email,password) VALUES(?,?,?)";

db.query(sql,[fullname,email,password],(err,result)=>{

    if(err){
        return res.json(err);
    }

    res.json("User Registered Successfully");

});

});