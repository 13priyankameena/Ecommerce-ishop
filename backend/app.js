import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import ConnectDB from './connect_db.js';
import CategoryRouter from './routes/CategoryRoute.js';
import ColorRouter from './routes/ColorRoute.js'
import BrandRouter from './routes/BrandRoute.js'
import ProductRouter from './routes/ProductRoute.js'


const app = express();
dotenv.config();
const PORT = process.env.PORT || 5000

app.use(express.json());
app.use(cors({origin:"http://localhost:3000"}));
app.use(express.static("public"));

app.use("/category", CategoryRouter);
app.use("/color", ColorRouter);
app.use("/brand",BrandRouter)
app.use("/product",ProductRouter);
// app.use("/user",)
// app.use("/order",)
// app.use("variant",)

ConnectDB()
.then(()=>{
    app.listen(PORT,()=>{
        console.log(`SERVER Started on Port:${PORT}`)
    })
})
.catch((err)=>{
    console.error("DB error",err);
})

