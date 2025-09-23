import express from "express";
import userController from "../controllers/user.controller";

const userRouter = express.Router();

userRouter.post('', userController.save);

export default userRouter;