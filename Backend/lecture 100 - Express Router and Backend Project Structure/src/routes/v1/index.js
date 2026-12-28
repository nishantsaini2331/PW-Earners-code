import userRoutes from "./user.route.js";
import productRoutes from "./product.route.js";
import paymentRoute from "./payment.route.js";
import express from "express";

const v1Api = express.Router();

// route mounting
v1Api.use("/users" , userRoutes); 
v1Api.use("/products",productRoutes);
v1Api.use("/payments", paymentRoute);

export default v1Api;