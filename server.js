const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

let gameState={pieces:[]};

app.post("/save",(req,res)=>{
 gameState.pieces=req.body.pieces;
 res.json({ok:true});
});

app.get("/load",(req,res)=>{
 res.json(gameState);
});

app.listen(3000,()=>{
 console.log("http://localhost:3000");
});