import mongoose from 'mongoose';

const BrandSchema = new mongoose.Schema({
    name: {
        type: String,
        max: 50,
        required: true
    },
    slug: {
        type: String,
        required: true,
        unique: true

    },
    image_name: {
        type: String,
        required: true,
        unique: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
    on_home: {
        type: Boolean,
        default: false
    },
    is_best: {
        type: Boolean,
        default: false
    },
    is_top: {
        type: Boolean,
        default: false
    }
},
    { timestamps: true }
);

const BrandModel = mongoose.model("Brand", BrandSchema);
export { BrandModel };