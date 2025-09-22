const mongoose = require("mongoose")

const ingredientSchema = mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: [true, 'le nom est requis']
    }
})

const ingredientModel = mongoose.model('ingredients', ingredientSchema)
module.exports = ingredientModel