import express from 'express'
import { getData, createData, getDataById, status,deleteData, editColor} from '../controllers/ColorController.js';

const ColorRouter = express.Router();

ColorRouter.get('/',getData);
ColorRouter.post('/create',createData);
ColorRouter.get("/:id",getDataById);
ColorRouter.patch("/status/:id",status)
ColorRouter.delete("/delete/:id",deleteData)
ColorRouter.put("/update/:id",editColor)

export default ColorRouter;