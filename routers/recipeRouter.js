const recipeRouter = require("express").Router()
const recipeController = require('../controllers/recipeController')
const upload = require('../middleware/uploads')

recipeRouter.get("/recipes", recipeController.getRecipes)
recipeRouter.get("/recipes/:id", recipeController.getOneRecipe)
recipeRouter.post("/recipes", upload.single("image"), recipeController.postRecipe)
recipeRouter.put("/recipes/:id", upload.single("image"), recipeController.updateRecipe)
recipeRouter.delete("/recipes/:id", recipeController.deleteRecipe)




module.exports = recipeRouter