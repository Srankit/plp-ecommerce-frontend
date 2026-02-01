import express from  "express"
import cors from  "cors"
import dotenv from  "dotenv"
import productRoutes from "./routes/products.routes.js";
dotenv.config({
    path:'./env'
})




const app = express();
app.use(express.json());
app.use(cors({
    origin:" http://localhost:5173",
    methods:['GET','PUT','POST','DELETE'],
    credentials:true

}))
app.use('/assets', express.static('public/assets'));



app.use('/api/products', productRoutes);

export default app
