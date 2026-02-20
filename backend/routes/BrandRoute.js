import {getBrandData, getBrandDatabyId, createBrandData, BrandStatus, BrandDeleteData, BrandUpdateData} from '../controllers/BrandController.js';
import express from 'express';
import fileUpload from "express-fileupload";

const BrandRouter = express.Router();

BrandRouter.get('/',getBrandData);
BrandRouter.get('/:id',getBrandDatabyId);
BrandRouter.post('/create',fileUpload({createParentPath:true}),createBrandData);
BrandRouter.patch('/status/:id',BrandStatus);
BrandRouter.put('/update/:id',fileUpload({createParentPath:true}),BrandUpdateData);
BrandRouter.delete('/delete/:id',BrandDeleteData)

//  Without createParentPath: true
// You will manually need to create folders before upload.

export default BrandRouter;

