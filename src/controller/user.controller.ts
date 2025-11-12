
import { Request, Response } from 'express';
import { CreateUserDTO } from '../dtos/user/user.dto';
import { userService } from '../services/user.service';
import { AuthRequest } from '../middleware/auth.middlewate';
import { UserModel } from '../model/user.model';

class UserController {

    async createUser(req: Request, res: Response): Promise<void> {

        const dto = new CreateUserDTO(req.body.name, req.body.email, req.body.password);

        if (!dto.name || !dto.email || !dto.password) {
            res.status(200).json({
                message: "Field are required"
            })
            return;
        }
        const existedUser = await userService.isUserExist(dto);

        console.log(`user Exist::: ${existedUser}` + `${dto.email}`);



        if (existedUser) {
            res.status(201).json({
                status: 201,
                message: "User Already Exist"
            })
            return;
        }

        const result = await userService.creaateUser(dto);
        const token = await dto.generateAccessToken(result as UserModel)
        res.status(200).json({
            status: 200,
            message: "User Created successfully",
            data: {
                token: token,
                ...result,
            },

        })

    }

    async getAllUsers(req: Request, res: Response): Promise<void> {
        const users = await userService.getAllUser();

        if (!users) {
            res.status(2001).json({
                success: false,
                message: "No user found"
            })
            return;
        }

        res.status(200).json({
            success: true,
            message: "Fetched user successfully",
            data: users,
        })
    }


    async getUserById(req: AuthRequest, res: Response): Promise<void> {
        const id = req.params.id;
        const user = await userService.getUserById(id);
        if (!user) {
            res.status(201).json({
                status: false,
                message: "User not found"
            })
            return;
        }
        res.status(200).json({
            status: true,
            message: "User Fetched",
            data: user,
        })
    }

    async loginUser(req: Request, res: Response): Promise<void> {
        try {

            if (!req.body.email || !req.body.password) {
                res.status(201).json({
                    status: false,
                    message: "Email and password is required"
                });

                return;
            }

            const dto = new CreateUserDTO("", req.body.email, req.body.password);
            const exitedUser = await userService.isUserExist(dto)

            if (!exitedUser) {
                res.status(201).json({
                    status: false,
                    message: "User not found",
                })
                return;
            }


            const user = await userService.loginUser(dto, exitedUser)
            const token = await dto.generateAccessToken(exitedUser)
            res.status(200).json({
                staus: true,
                message: "login success",
                data: {
                    token: token,
                    ...user
                },
            })
        } catch (e: any) {
            res.status(201).json({
                status: false,
                message: e.message,
            })
        }

    }

    async updateUser(req: AuthRequest, res: Response): Promise<void> {

        const id = req.user.id;
        const dto = new CreateUserDTO(req.body.name, req.body.email, "")


        console.log("Iddd" + `${JSON.stringify(req.user)}`);

        const user = await userService.updateUser(dto, id);

        if (!user) {
            res.status(201).json({
                status: false,
                message: "Failed to update user",
            })
            return;
        }
        res.status(201).json({
            status: true,
            message: "User udpated successfully",
            data: user,
        })


    }

    async deleteUserById(req: AuthRequest, res: Response): Promise<void> {
        const id = req.user.id;

        const isDeleted = await userService.deleteUser(id);
        if (!isDeleted) {
            res.status(201).json({
                status: false,
                message: "Failed to delete user."
            })
            return;
        }

        res.status(200).json({
            status: 200,
            message: "User Deleted successfully.",

        })

    }

    async deleteAllUsers(req: Request, res: Response): Promise<void> {
        const result = await userService.deleteAll();

        if (!result) {
            res.status(201).json({
                status: false,
                message: "User could not deleted"
            })
            return;
        }
        res.status(200).json({
            status: true,
            message: "User Delete successfully"
        })
    }

    async updatePassword(req: AuthRequest, res: Response): Promise<void> {

        const id = req.user.id;

        const { currentPassword, newPassword, confirmPassword } = req.body;

        if (!newPassword) {
            res.status(201).json({
                status: false,
                message: "New Password is required"
            })
            return;
        }

        if (!currentPassword) {
            res.status(201).json({
                status: false,
                message: "Current passowrd is required"
            })
            return;
        }

        if (!confirmPassword) {
            res.status(201).json({
                status: false,
                message: "Confirm Password is required"
            })
            return;
        }

        if (newPassword !== confirmPassword) {
            res.status(201).json({
                status: false,
                message: "New password and current password doesnot match"
            })
            return;
        }

        const dto = new CreateUserDTO(req.user.name!, req.user.email, confirmPassword)

        const existingUser = await userService.isUserExist(dto);



        if (!existingUser) {
            res.status(201).json({
                status: false,
                message: "User does not found."
            })
            return;
        }

        const isValidPassword = await dto.comparePassword(currentPassword, existingUser?.password!);

        if (!isValidPassword) {
            res.status(201).json({
                status: false,
                message: "Password doesnot match."
            })
            return;
        }
        const hashPassword = await dto.hashPassword();
        const isUpdated = await userService.updatePassword(hashPassword, id);
        if (!isUpdated) {
            res.status(200).json({
                status: false,
                message: "Failed to update password."
            })
            return;
        }

        res.status(200).json({
            status: true,
            message: "Password updated successfully"
        })
    }
}

export const userController = new UserController()