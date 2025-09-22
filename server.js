const express = require('express')
const mongoose = require("mongoose");
const cors = require('cors')
const recipeRouter = require('./routers/recipeRouter');
const ingredientRouter = require('./routers/ingredientRouter');
require("dotenv").config()

const app = express();

app.use(cors())
app.use(express.static('public'))
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(recipeRouter)
app.use(ingredientRouter)

app.listen(process.env.PORT, (err)=>{
    if (err) {
        console.log(err);
    }else{
        console.log(`connecté au port : ${process.env.PORT}`);   
    }
})

mongoose.connect("mongodb://localhost:27017/recipetau")



