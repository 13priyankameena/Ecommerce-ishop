import mongoose from 'mongoose'

const ColorSchema = new mongoose.Schema({
    name: {
        type: String,
        max: 20,
        required: true
    },
    slug:{
        type:String,
        unique:true
    },
    code: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: Boolean,
        default: true
    }
},
    {
        timestamps: true
    }
)

const ColorModel = mongoose.model("Color",ColorSchema)
export {ColorModel}; 