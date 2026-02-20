import { BrandModel } from "../models/BrandModel.js";
import message from "../message.js";
import { generateImageName } from "../helper/helper.js";
import fs from 'fs';
import { error } from "console";

const getBrandData = async (req, res) => {
    try {
        const brandData = await BrandModel.find({});

        res.status(200).json({
            success: true,
            message: message.dataFetchSuccess,
            data: brandData,
            imageUrl: "http://localhost:5000/images/brand/"
        })
    }

    catch (error) {
    res.status(500).json({ success: false, message: error.message });
}
}

const getBrandDatabyId = async (req, res) => {
    try {
        const id = req.params.id;
        console.log("brandID",id);
        const brandData = await BrandModel.findById(id);
        if (!brandData) {
            return res.status(404).json({
                success: false,
                message: message.dataNotFound,

            })

        }
        else {
            res.status(200).json({
                success: true,
                message: message.dataFetchSuccess,
                data: brandData,
                imageUrl: "http://localhost:5000/images/brand/"
            })
        }

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });

    }
}

//status code409 means conflict

const createBrandData = async (req, res) => {
    try {
        const file = req.files.image;
        const brandExist = await BrandModel.findOne({ name: req.body.name });
        if (brandExist) {
            return res.status(409).json({
                success: false,
                message: "Brand already exist"
            })
        }
       
            const image = generateImageName(file.name);
            const destinationPath = "./public/images/brand/" + image;
            file.mv(destinationPath, async (error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        message: message.image_upload_failed
                    })
                }
                else {
                    await BrandModel.create({
                        name: req.body.name,
                        slug: req.body.slug,
                        image_name: image
                    })
                    return res.status(201).json({
                        success: true,
                        message: message.created
                    })
                }
            })
        


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const BrandStatus = async (req, res) => {
    try {
        const objkey = {};
        const id = req.params.id;
        const flag = req.body.flag;
        console.log("brandStatusID",id);
        console.log("flag",flag);
        const brand = await BrandModel.findById(id);
        if (!brand) {
            return res.status(404).json({
                success: false,
                message: message.dataNotFound
            })
        }

        if (flag === "1") { objkey.status = !brand.status }
        else if (flag === "2") { objkey.on_home = !brand.on_home }
        else if (flag === "3") { objkey.is_top = !brand.is_top }
        else if (flag === "4") { objkey.is_best = !brand.is_best }

        const updateBrandStatus = await BrandModel.findByIdAndUpdate(
            {_id: id},
            objkey,
            { new: true }
        )
        res.status(200).json({
            success: true,
            message: "Status updated",
            data: updateBrandStatus
        })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

const BrandDeleteData = async (req, res) => {
    try {
        const id = req.params.id;
        const BrandExist = await BrandModel.findById(id);

        if (!BrandExist) {
            return res.status(404).json({ success: false, message: message.not_found })
        }

        await BrandModel.findByIdAndDelete(id);
        res.status(200).json({ message: message.data_deleted, success: true });

        // This code deletes an image file from this folder
        fs.unlinkSync('./public/images/brand/' + BrandExist.image_name)


    } catch (error) {
        res.status(500).json({ success: false, message: error.message });

    }
}

const BrandUpdateData = async (req, res) => {
    try {
        const id = req.params.id;
       
        console.log("UpdatebrandID",id);
         const brandImage = req.files.image;
        console.log("brandImage",brandImage);
        const { name, slug } = req.body;
        const BrandExist = await BrandModel.findById(id);
        console.log("BrandExist",BrandExist);
        if (!BrandExist) {
            return res.status(404).json({ success: false, message: message.not_found });

        }
        

        
        const update = {};
        // Collect updated fields
        if (name) update.name = name;
        if (slug) update.slug = slug;

        // If image is uploaded
        if (brandImage) {
            const image = generateImageName(brandImage.name);
            const destinationPath = "./public/images/brand/" + image;
            await brandImage.mv(destinationPath);
            update.image_name = image;

            await BrandModel.findByIdAndUpdate(id, { $set: update });
            fs.unlinkSync('./public/images/brand/' + BrandExist.image_name);

            return res.status(200).json({ success: true, message: message.update });
        }
        else {
            await BrandModel.findByIdAndUpdate(id, { $set: update })
            res.status(200).json({ success: true, message: message.update });
        }


    } catch (error) {
        res.status(500).json({ success: false, message: error.message });

    }
}


export { getBrandData, getBrandDatabyId, createBrandData, BrandStatus, BrandDeleteData, BrandUpdateData };