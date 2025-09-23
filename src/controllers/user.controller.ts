import {Request, Response} from "express";
import {IUser} from "marketing-request-database-lib";
import userService from "../services/user.service";
import {getCurrentDate} from "../utils/utilities";
import {DATE_TIME_FORMAT} from "../utils/constants";

class UserController {
    public async save(req: Request, res: Response) {
        try {
            const user: IUser = req.body;
            user.created_at = new Date(getCurrentDate(DATE_TIME_FORMAT));
            user.status = "Activo";
            const result = await userService.save(user);
            return res.status(200).json({
                message: 'ok',
                body: result
            });
        } catch (e) {
            return res.status(409).json(e);
        }
    }
}

const userController = new UserController();
export default userController;