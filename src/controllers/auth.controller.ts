import {Request, Response} from 'express';
import {IAuthStorage} from "marketing-request-database-lib";
import authService from "../services/auth.service";

class AuthController {
    public async save(req: Request, res: Response) {
        try {
            const authStorage: IAuthStorage = req.body;
            authStorage.payload = JSON.parse(req.body.payload);
            authStorage.status = "Activo";
            const result = await authService.save(authStorage);
            return res.status(200).json({
                message: 'ok',
                body: result
            });
        } catch (e) {
            return res.status(409).json(e);
        }
    }

    public async query(req: Request, res: Response) {
        try {
            const {uuid} = req.query;
            if (!uuid) {
                throw new Error("Missing query uuid");
            }
            const result = await authService.search(uuid as string);
            const statusCode = result ? 200 : 204;
            return res.status(statusCode).json({
                message: 'ok',
                body: result
            });
        } catch (e) {
            console.log('AuthController.query.error::', e);
            return res.status(409).json(e);
        }
    }

    public async generateToken(req: Request, res: Response) {
        try {
            const {
                name,
                email,
                role_id
            } = req.body;
            const generatedToken = authService.generateToken({name,email,role_id});
            const verify = authService.valdateToken(generatedToken);
            return res.status(200).json({
                token: generatedToken,
                refreshToken: '',
                verify
            });
        } catch (e) {
            console.log('AuthController.query.error::', e);
            return res.status(409).json(e);
        }
    }

    public async validateToken(req: Request, res: Response) {
        try {
            const {accessToken, refreshToken} = req.body;
            const verify = authService.valdateToken(accessToken);
            return res.status(200).json({verify});
        } catch (e) {
            console.log('AuthController.query.error::', e);
            return res.status(409).json(e);
        }
    }
}

const authController = new AuthController();
export default authController;