import {AuthStorage, IAuthStorage} from "marketing-request-database-lib";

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
}

const authService = new AuthService();
export default authService;