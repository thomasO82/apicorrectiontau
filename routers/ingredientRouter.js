const ingredientRouter = require('express').Router()
const ingredientController = require('../controllers/ingredientController')

ingredientRouter.get("/ingredients" ,ingredientController.getIngredients)
ingredientRouter.get("/ingredients/:id" ,ingredientController.getOneIngredient)
ingredientRouter.post("/ingredients", ingredientController.postIngredient)


module.exports = ingredientRouter