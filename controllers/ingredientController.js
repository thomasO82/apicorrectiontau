const ingredientModel = require("../models/ingredientModel")

exports.getIngredients = async(req,res)=>{
    try {
        const ingredients = await ingredientModel.find()
        res.json(ingredients) 
    } catch (error) {
        res.json(error)
    }
}

exports.getOneIngredient = async(req,res)=>{
    try {
        const ingredient = await ingredientModel.findById(req.params.id)
        res.json(ingredient) 
    } catch (error) {
        res.json(error)
    }
}

exports.postIngredient = async(req,res)=>{
    try {
        const ingredient = new ingredientModel(req.body)
        await ingredient.save()
        res.json({message : "L'ingredient a bien ete creer", data: ingredient}) 
    } catch (error) {
        res.json(error)
    }
}