
import { Router } from 'express'
import { authMiddleware } from '../middleware/auth.middlewate';
import { todoController } from '../controller/todo.controller';

const router = Router();

router.use(authMiddleware);

router.post('/create-todo', todoController.createTodo.bind(todoController));
router.get('/get-all-todos', todoController.getAllTodos.bind(todoController));
router.post('/assing-todo', todoController.assingTodo.bind(todoController))
router.post('/complete-task', todoController.completeTodo.bind(todoController))
router.delete('/delete-task/:id', todoController.deleteTodoById.bind(todoController))
router.get('/get-task/:id', todoController.getTodoById.bind(todoController))
router.delete('/delete-all-todo', todoController.deleteAllTodo.bind(todoController))
router.put('/update-todo', todoController.updateTodo.bind(todoController));

export default router;