import express from "express";
import usersRoute from "../app/users/users.routes";
import categoryRoute from "../app/category/category.routes";
import productRoute from "../app/product/product.routes";
import productImageRoute from "../app/product-image/product-image.routes";
import dashboardRoute from "../app/dashboard/dashboard.routes";
import { verifyToken } from "../middleware";

export const publicRouter = express.Router();

publicRouter.get('/', (req, res) => {
    res.json('Hello World!');
});

publicRouter.use('/users', usersRoute);
publicRouter.use('/product-image', productImageRoute);
publicRouter.use('/category', categoryRoute);
publicRouter.use('/product', productRoute);
publicRouter.use('/dashboard', dashboardRoute);