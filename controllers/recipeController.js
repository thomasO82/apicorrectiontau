const recipeModel = require("../models/recipeModel")

exports.getRecipes = async (req, res) => {
    const query = {}
    if (req.query.search) {
        query.$or = [
            { title: { $regex: req.query.search, $options: "i" } },
            { category: { $regex: req.query.search, $options: "i" } },
        ]
    }
    try {
        const recipes = await recipeModel.find(query).populate("ingredients.ingredient")
        res.json(recipes)
    } catch (error) {
        console.log(error);
        res.json(error)
    }
}

exports.getOneRecipe = async (req, res) => {
    try {
        const recipes = await recipeModel.findById(req.params.id).populate("ingredients.ingredient")
        res.json(recipes)
    } catch (error) {
        console.log(error);
        res.json(error)
    }
}

exports.postRecipe = async (req, res) => {
    try {

        if (req.file) {
            req.body.image = req.file.filename
        }
        const ingredients = JSON.parse(req.body.ingredients).map(e => ({
            ingredient: e.ingredient,
            qty: e.qty
        }))
        const instructions = JSON.parse(req.body.instructions)
        const recipe = new recipeModel({ ...req.body, ingredients, instructions })
        await recipe.save()
        res.json(recipe)
    } catch (error) {
        console.log(error);
        res.json(error)
    }
}

exports.updateRecipe = async (req, res) => {
    try {
        if (req.file) {
            req.body.image = req.file.filename
        }
        const ingredients = JSON.parse(req.body.ingredients).map(e => ({
            ingredient: e.ingredient,
            qty: e.qty
        }))
        const instructions = JSON.parse(req.body.instructions)
        const updatedRecipe = await recipeModel.findByIdAndUpdate(req.params.id, {...req.body, ingredients,instructions}, { runValidators: true, new: true })

        res.json({ message: "recette modifier avec succes", data: updatedRecipe })
    } catch (error) {
        res.json(error)
    }
}


exports.deleteRecipe = async (req, res) => {
    try {
        const deletedRecipe = await recipeModel.findByIdAndDelete(req.params.id)

        res.json({ message: "recette suprimer avec succes", data: deletedRecipe })
    } catch (error) {
        res.json(error)

    }
}






