import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true,
            maxlength:150
        },
        slug:{
            type:String,
            required:true,
            trim:true,
            unique:true,
        },
        thumbnail:{
            type:String,
            required:true,
        },
        original_price:{
            type:Number,
            required:true,
        },
        discounted_percentage:{
            type:Number,
            default:0,
        },
        final_price:{
            type:Number,
            required:true,
        },
        category_id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Category"
        },
        color_id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Color"
        },
        brand_id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Brand"
        }

    },
    {
        timestamps: true
    })

    const ProductModel = mongoose.model("Product",ProductSchema);
    export {ProductModel};