import express from "express";
import authController from "../controllers/auth.controller";
const authRouter = express.Router();

authRouter.post('', authController.save);
authRouter.get('', authController.query);
authRouter.post('/generate-token', authController.generateToken);
authRouter.post('/validate-token', authController.validateToken);

export default authRouter;
