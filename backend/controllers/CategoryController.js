import { CategoryModel } from "../models/CategoryModel.js"
import message from "../message.js"
import { generateImageName } from "../helper/helper.js";
import fs from 'fs';


// import fs from 'fs';
// It imports Node.js’s File System (fs) module, which lets you:
// read files --const data = fs.readFileSync('data.txt', 'utf8');
// write files
// delete files -- fs.unlinkSync('data.txt');
// work with folders



const getData = async (req, res) => {
    try {
        const categoryData = await CategoryModel.find({});
        res.status(200).json({
            success: true,
            message: "data fetch successfully",
            data: categoryData,
            imageUrl: "http://localhost:5000/images/category/"
        })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }

}


const getDataById = async (req, res) => {
    try {
        const categoryData = await CategoryModel.findById({ _id: req.params.id });
        res.status(200).json({
            success: true,
            message: "data fetch successfully",
            data: categoryData,
            imageUrl: "http://localhost:5000/images/category/"
        })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }

}
// What Multer Does

// When a user uploads a file through a form 
// (HTML form, React form, Postman, etc.), 
// the browser sends that file as multipart/form-data — not JSON.
// Multer:
//  Parses multipart/form-data
//  It extracts:
//   Text fields → goes into req.body
//  Files → goes into req.file or req.files

const createData = async (req, res) => {



    try {
        const file = req.files.image;
        const categoryExist = await CategoryModel.findOne({ name: req.body.name })
        if (categoryExist) {
            return res.status(409).json({
                success: false,
                message: "Category alredy exists",
            })
        }

        const image = generateImageName(file.name);
        //here .public folder is executed from app.js so we have to give path .public
        const destination = "./public/images/category/" + image;

        file.mv(
            destination,
            async (error) => {
                if (error) {
                    return res.status(500).json({
                        success: false,
                        message: message.image_upload_failed
                    })
                }
                else {
                    await CategoryModel.create(
                        {
                            name: req.body.name,
                            slug: req.body.slug,
                            image_name: image,

                        });
                    res.status(201).json({ success: true, message: message.created })

                }
            }
        )



    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        })

    }

}
const status = async (req, res) => {
    try {
        const objkey = {};
        const id = req.params.id;
        const flag = req.body.flag;
        const categoryExist = await CategoryModel.findById(id);
        if (!categoryExist) {
            return res.status(404).json({
                success: false,
                mesaage: "Category not exists",
            })
        }

        if (flag === "1") { objkey.status = !categoryExist.status }
        else if (flag === "2") { objkey.on_home = !categoryExist.on_home }
        else if (flag === "3") { objkey.is_top = !categoryExist.is_top }
        else if (flag === "4") { objkey.is_best = !categoryExist.is_best }


        const updatedCategory = await CategoryModel.findByIdAndUpdate(
            { _id: id },
            objkey
        )

        res.status(200).json({ success: true, message: "Status updated successfully", data: updatedCategory })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}


const deleteData = async (req, res) => {
    try {
        const id = req.params.id;
        const categoryExist = await CategoryModel.findById(id);

        if (!categoryExist) {
            return res.status(404).json({ success: false, message: message.not_found })
        }

        await CategoryModel.findByIdAndDelete(id);
        res.status(200).json({ message: message.data_deleted, success: true });

        // This code deletes an image file from this folder
        fs.unlinkSync('./public/images/category/' + categoryExist.image_name)



    } catch (error) {
        res.status(500).json({ success: false, message: error.message });

    }
}

const updateData = async (req, res) => {
    try {
        const id = req.params.id;
        let category_image = req.files != null ? req.files.image : null;
        const { name, slug } = req.body;

        const category = await CategoryModel.findById(id);
        if (!category) {
            return res.status(404).json({ success: false, message: message.not_found });
        }

        // Collect updated fields
        const update = {};
        if (name) update.name = name;
        if (slug) update.slug = slug;

        // If image is uploaded
        if (category_image) {
            const newImageName = generateImageName(category_image.name);
            const newImagePath = "./public/images/category/" + newImageName;

            // Move new image
            await category_image.mv(newImagePath);

            // Add new image name in update object
            update.image_name = newImageName;

            // Update DB first
            await CategoryModel.findByIdAndUpdate(id, { $set: update });

            // Delete old image AFTER update success
           // This code deletes an image file from this folder
        fs.unlinkSync('./public/images/category/' + category.image_name);

            return res.status(200).json({ success: true, message: message.update });
        }

        // Case: Only text fields updated
        await CategoryModel.findByIdAndUpdate(id, { $set: update });
        res.status(200).json({ success: true, message: message.update });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}



export { getData, createData, status, deleteData, getDataById, updateData }