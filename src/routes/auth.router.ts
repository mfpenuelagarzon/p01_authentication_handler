import express from "express";
import authController from "../controllers/auth.controller";
const authRouter = express.Router();

authRouter.post('', authController.save);
authRouter.get('', authController.query);

export default authRouter;
