import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";
import { config } from '../../config/config';
import { UserModel } from '../../model/user.model';

export class CreateUserDTO {
    constructor(
        public name?: string,
        public email?: string,
        public password?: string,
    ) { }

    async hashPassword(): Promise<string> {
        return await bcrypt.hash(this.password!, 10);
    }

    async comparePassword(plainPassword: string, userPassword: string): Promise<boolean> {
        return await bcrypt.compare(plainPassword, userPassword);
    }

    async generateAccessToken(user: UserModel): Promise<String> {
        const token = jwt.sign({
            id: user.id,
            email: user.email,
        },
            config.keys.secret_jwt_key!, {
            expiresIn: '1d'
        }
        )
        return token;
    }


}
