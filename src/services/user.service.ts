import { OkPacketParams, QueryResult, ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/database";
import { CreateUserDTO } from "../dtos/user/user.dto";
import { UserModel } from "../model/user.model";
import { UserQueryConstant } from "../constant/sql.query";

class UserService {

    async creaateUser(data: CreateUserDTO): Promise<Omit<UserModel, "password"> | null> {


        const hashPassword = await data.hashPassword();
        console.log(`hashed passerod::: ${hashPassword}`);

        const [result] = await pool.execute<ResultSetHeader>(UserQueryConstant.CREATE_USER, [data.name, data.email, hashPassword]);
        const insertedId = result.insertId;

        const [user] = await pool.execute<(RowDataPacket & UserModel)[]>(UserQueryConstant.GET_USER_BY_ID, [insertedId]);

        if (user.length == 0) return null;
        const { password, ...safeUser } = user[0];
        return safeUser;
    }

    async isUserExist(data: CreateUserDTO): Promise<UserModel | null> {
        const [result] = await pool.execute<(RowDataPacket & UserModel)[]>(UserQueryConstant.GET_USER_BY_EMAIL, [data.email,])
        if (result.length == 0) return null;
        return result[0];
    }



    async getAllUser(): Promise<UserModel[]> {
        const [rows] = await pool.execute<(UserModel & RowDataPacket)[]>(UserQueryConstant.GET_ALL_USERS);
        return rows;
    }

    async getUserById(id: string): Promise<Omit<UserModel, "password"> | null> {
        const [rows] = await pool.execute<(UserModel & RowDataPacket)[]>(UserQueryConstant.GET_USER_BY_ID, [id]);
        if (rows.length === 0) return null;
        const { password, ...savfeUser } = rows[0];
        return savfeUser;
    }


    async loginUser(data: CreateUserDTO, user: UserModel): Promise<Omit<UserModel, "password">> {

        console.log(`Passoword::${user.password}`);

        const isValidPassowrd = await data.comparePassword(data.password!, user.password);
        if (!isValidPassowrd) {
            throw new Error("Password not mathed")
        }

        const { password, ...safeUser } = user;
        return safeUser;

    }

    async updateUser(data: CreateUserDTO, id: number): Promise<Omit<UserModel, "password"> | null> {

        const [result] = await pool.execute<ResultSetHeader>(UserQueryConstant.UPDATE_USER_BY_ID, [data.name, data.email, id])
        if (result.affectedRows === 0) {
            throw new Error("User not found");
        }
        const user = await this.getUserById(id.toString())
        return user;
    }

    async deleteUser(id: string): Promise<boolean> {
        const [result] = await pool.execute<ResultSetHeader>(UserQueryConstant.DELETE_USER_BY_ID, [id])
        if (result.affectedRows === 0) {
            throw new Error("User not foubnd");
        }
        return result.affectedRows > 0;
    }

    async deleteAll(): Promise<boolean> {
        const [result] = await pool.execute<ResultSetHeader>(UserQueryConstant.DELETE_ALL_USER);
        if (result.affectedRows === 0) {
            throw Error("Couldn't delete all the users")
        }
        return result.affectedRows > 0;
    }

    async updatePassword(hashPassword: string, id: number): Promise<boolean> {
        const [result] = await pool.execute<ResultSetHeader>(UserQueryConstant.UPDATE_PASSWORD_BY_ID, [hashPassword, id])
        if (result.affectedRows === 0) {
            throw Error("Failed to update password.")
        }
        return result.affectedRows > 0;
    }

}
export const userService = new UserService();