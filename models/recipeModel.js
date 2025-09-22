const mongoose = require("mongoose")


const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "le titre est requis"]
    },
    ingredients: [
        {
            ingredient: {
                type: mongoose.Types.ObjectId,
                ref: "ingredients",
                required: [true, "l'ingredients est requis"]
            },
            qty: {
                type: String,
                required: [true, "qty est requise"]
            }
        }
    ],
    instructions: [
        { type: String }
    ],
    preparationTime: {
        type: Number,
        required: [true, "le temps de prep est requis"]
    },
    cookingTime: {
        type: Number,
        required: [true, "le temps de prep est requis"]

    },
    difficulty: {
        type: String,
        enum: {
            values: ["easy", "medium", "hards"],
            message: "les enums difficulté ne sont pas respectés"
        }
    },
    category: {
        type: String,
        enum: {
            values: ["entrée", "plat", "dessert"],
            message: "les enums des categories ne sont pas respectés"
        }
    },
    image: {
        type: String
    }
})

const recipeModel = mongoose.model("recipes", recipeSchema)
module.exports = recipeModel