import { ColorModel } from "../models/ColorModel.js";
import message from "../message.js"

const getData = async (req, res) => {
    try {
        const colors = await ColorModel.find();
        res.status(200).json({ success: true, message: "Colors Found", data:colors })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}


const getDataById = async (req, res) => {
    try {
        const id = req.params.id;
        const color = await ColorModel.findById({ _id: id })
        res.status(200).json({ success: true, message: "Color Find", data:color })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })

    }
}


const createData = async (req, res) => {
    try {
        const color = await ColorModel.findOne({ name: req.body.name })

        if (color) {
            res.status(409).json({ success: false, message: "Color already Exist" })
        }
        else {
            const name = req.body.name;
            const slug = req.body.slug;
            const code = req.body.code;
            console.log(name, slug, code);

            const newColor = await ColorModel.create
                ({
                    name: name,
                    slug: slug,
                    code: code
                }

                )

            res.status(201).json({ success: true, message: "color created successfully", data: newColor })
        }



    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }

}


const status = async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id);
        const color = await ColorModel.findById(id);
        if (!color) {
            res.status(404).json({ success: false, message: message.not_found })
        }

        const updateStatus = await ColorModel.findByIdAndUpdate({ _id: id }, { $set: { status: !color.status } }, { new: true })
        console.log("updatestatus", updateStatus)
        res.status(200).json({ success: true, message: "status updated", data: updateStatus })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: message.catch_error,
        })
    }
}

const deleteData = async (req, res) => {
    try {
        const id = req.params.id;
        const color = ColorModel.findById({ _id: id });
        if (!color) {
            res.status(404).json({ success: false, message: message.not_found })
        }
        await ColorModel.findByIdAndDelete(id)
        res.status(200).json({ message: message.data_deleted, success: true });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

const editColor = async (req, res) => {
    try {
        const id = req.params.id;
        console.log("color id",id)
        const update = {};
        const { name, slug, code } = req.body;
        const color = await ColorModel.findById(id);
        if (!color) {
            res.status(404).json({ success: false, message: message.not_found })
        }

        //collect update field
        if (name) update.name = name;
        if (slug) update.slug = slug;
        if (code) update.code = code;

        //update DB
        const editColor = await ColorModel.findByIdAndUpdate(id, { $set: update })
        res.status(200).json({ message: message.update, success: true, data: editColor })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

export { getData, createData, getDataById, status, deleteData, editColor }