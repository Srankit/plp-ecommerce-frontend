import { Router } from "express";
import { createProduct,getAllProduct, updateProduct,getProductById,deleteProduct} from "../controllers/product.controller.js";
import { get } from "mongoose";

const productRoutes =  Router();

productRoutes.route("/")   
  .post(createProduct)
  .get(getAllProduct);


productRoutes.route("/:id")
.get(getProductById)
.put(updateProduct)
.delete(deleteProduct)




export default productRoutes