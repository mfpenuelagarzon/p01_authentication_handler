import {IUser, User} from "marketing-request-database-lib";

class UserService {
    public async save(user: IUser): Promise<User> {
        return new Promise(async(resolve, reject) => {
            try {
                // @ts-ignore
                const result = await User.create(user);
                resolve(result);
            } catch (e) {
                reject(e)
            }
        })
    }
}

const userService = new UserService();
export default userService;