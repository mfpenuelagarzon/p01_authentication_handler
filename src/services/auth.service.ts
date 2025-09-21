import {AuthStorage, IAuthStorage} from "marketing-request-database-lib";
import jwt, {JwtPayload} from 'jsonwebtoken';
import {JWT_SECRET} from "../utils/constants";

class AuthService {
    public save(authStorage: IAuthStorage) {
        return new Promise((resolve, reject) => {
            try {
                // @ts-ignore
                const result = AuthStorage.create(authStorage);
                resolve(result);
            } catch (e) {
                reject(e);
            }
        })
    }

    public search(uuid: string) {
        return new Promise(async(resolve, reject) => {
            try {
                const result = await AuthStorage.findOne({
                    where: {
                        uuid: uuid
                    }
                });
                resolve(result);
            } catch (e) {
                reject(e);
            }
        })
    }

    public generateToken(data: {name: string; email: string; role_id: number}): string {
        const token = jwt.sign(data, JWT_SECRET, { expiresIn: '5m' });
        console.log("AuthService.generateToken:: ", token);
        return token;
    }

    public valdateToken(token: string) {
        const verify = jwt.verify(token, JWT_SECRET) as JwtPayload;
        console.log("AuthService.valdateToken:: ", verify);
        return verify;
    }
}

const authService = new AuthService();
export default authService;