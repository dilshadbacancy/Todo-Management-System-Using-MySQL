import { Router } from "express";
import { userController } from "../controller/user.controller";
import { authMiddleware } from "../middleware/auth.middlewate";

const router = Router();

///Open Route
router.post('/create-user', userController.createUser.bind(userController))
router.post('/login', userController.loginUser.bind(userController))



/// Protected Route
router.use(authMiddleware)
router.get('/get-user/:id', userController.getUserById.bind(userController));
router.put('/update-user', userController.updateUser.bind(userController));
router.delete('/delete-user', userController.deleteUserById.bind(userController));

router.delete('/delete-all-user', userController.deleteAllUsers.bind(userController));
router.get("/get-users", userController.getAllUsers.bind(userController))
router.patch('/update-password', userController.updatePassword.bind(userController));





export default router;