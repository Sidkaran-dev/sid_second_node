const http = require("http");
const fs = require("fs");
const express = require("express");

const app = express();

app.get("/",(req,res)=>{
    res.send("Hello From Home Page");
});

app.get("/about",(req,res)=>{
    res.send("Hello From Aboiut page");
});

app.get("/contact",(req,res)=>{
    res.send("Hello From Contact Page");
});

app.get("/info",(req,res)=>{
    res.send("Hello From Info Page");
});

const myServer=http.createServer(app);
myServer.listen(8000,console.log("Server started"));