import express, { Router } from "express";
import { UserController   } from "../../controllers/index.js";
// import * as UserController from "../../controllers/user.controller.js"

// const router = express.Router()
const userRoute = Router();

userRoute.get("/:id", UserController.getUser);
userRoute.get("/", UserController.getUsers);
userRoute.post("/", UserController.createUser);
userRoute.patch("/:id", UserController.updateUser);
userRoute.delete("/:id", UserController.deleteUser);
userRoute.put("/block/:id", UserController.blockUser);

export default userRoute;
