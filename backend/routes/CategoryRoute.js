import express from 'express'
import { getData,createData,status,deleteData,getDataById,updateData} from '../controllers/CategoryController.js';

import fileUpload from 'express-fileupload';

const CategoryRouter = express.Router();

CategoryRouter.get("/", getData);
CategoryRouter.get("/:id",getDataById);

//  Without createParentPath: true
// You will manually need to create folders before upload.

CategoryRouter.post("/create", 
    fileUpload({createParentPath:true}), createData);
CategoryRouter.patch( "/status/:id",status)
CategoryRouter.delete("/delete/:id",deleteData)
CategoryRouter.put("/update/:id", fileUpload({createParentPath:true}), updateData)

export default CategoryRouter;