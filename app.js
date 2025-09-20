const express = require('express');
const path = require('path');
const app = express();

const publicFolderPath = path.resolve(__dirname, './public');
app.use(express.static(publicFolderPath));

app.listen(3000, ()=>{
    console.log('Esta corriendo en el puerto 3000')
});

app.get('/index', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/index.html'))
});

app.get('/babbage', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/babbage.html'))
});

app.get('/berners', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/berners-lee.html'))
});

app.get('/clarke', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/clarke.html'))
});

app.get('/hamilton', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/hamilton.html'))
});

app.get('/hopper', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/hopper.html'))
});

app.get('/turing', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/turing.html'))
});

app.get('/lovelace', (req, res)=>{
    res.sendFile(path.resolve(__dirname, './pages/lovelace.html'))
});