const express = require('express');
const app = express();

const db = require('./db');

require('dotenv').config();

const PORT = process.env.PORT || 3000;
 
 

const bodyParse = require('body-parser');
app.use(bodyParse.json());


app.get('/',(req,res)=>{
    res.send('Welcom Vishal Bhardwaj');
})

const menuRoute = require('./Routers/menuRoute');

const personRouter = require('./Routers/personRoute');

app.use('/person',personRouter);
app.use('/menu',menuRoute);
 

app.listen(PORT,()=>{
    console.log('Listening on port 3000');
})