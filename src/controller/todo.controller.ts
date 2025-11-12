import { TodoDTO, UpdateTodoDTO } from "../dtos/todos/todo.dto";
import { AuthRequest } from "../middleware/auth.middlewate";
import { Request, Response } from 'express';
import { todoServie } from "../services/todo.service";
import { userService } from "../services/user.service";
import { title } from "process";
import { TodoModel } from "../model/todo.model";
import { json } from "stream/consumers";

class TodoController {


    async createTodo(req: AuthRequest, res: Response): Promise<void> {

        const result = todoServie.createTodo(req.body, req.user.id);

        if (!result) {
            res.status(201).json({
                status: false,
                message: "Todo failed to create"
            })
            return;
        }
        res.status(200).json({
            status: true,
            message: "Todo created"
        })
    }

    async getAllTodos(req: AuthRequest, res: Response): Promise<void> {
        const assign = req.query.isAssinged === "true"
        const isCompleted = req.query.is_completed === "true"

        const result = await todoServie.getAllTodoForLoginUSer(req.user.id, assign, isCompleted);
        if (!result) {
            res.status(201).json({
                status: false,
                message: "No todo found for you!"
            })
            return;
        }
        // const todos = result.map((todo) => ({
        //     id: todo.id,
        //     title: todo.title,
        //     is_completed: !!todo.i
        // }))
        res.status(200).json({
            status: true,
            message: "Todo fetched successfully",
            data: result,
        })
    }


    async assingTodo(req: AuthRequest, res: Response): Promise<void> {

        const assignFrom = req.user.id;

        const { id, assignTo } = req.body;

        const result = await todoServie.assignTodo(assignTo, assignFrom, id);
        if (!result) {
            res.status(201).json({
                status: false,
                message: "Failed to assing"
            })
            return;
        }
        res.status(200).json({
            status: true,
            message: "Assigned todo "
        })
    }

    async completeTodo(req: AuthRequest, res: Response): Promise<void> {

        const todoId = Number(req.query.id);
        const isCompleted = req.query.is_completed;

        if (!todoId) {
            res.status(201).json({
                status: false,
                message: "Task id is required"
            })
            return;
        }

        if (!isCompleted) {
            res.status(201).json({
                status: false,
                message: "is_completed boolean is required"
            })
            return;
        }
        const completed = isCompleted === "true";
        const result = await todoServie.completeTodo(todoId, completed)
        if (!result) {
            res.status(200).json({
                status: result,
                message: "Failed to marked as completed."
            })
            return;
        }
        res.status(200).json({
            status: result,
            message: "Task marked as completed."
        })
    }


    async getTodoById(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id)
            const result = await todoServie.getTodoById(id)

            if (!result) {
                res.status(201).json({
                    status: false,
                    message: "No task associated with the id",
                })
                return;
            }
            res.status(200).json({
                status: true,
                message: "Task fetched successfully",
                data: result,
            })
        } catch (e: any) {

        }
    }


    async updateTodo(req: AuthRequest, res: Response): Promise<void> {

        const body: UpdateTodoDTO = req.body;

        const result = await todoServie.updateTodo(body);
        if (!result) {
            res.status(201).json({
                status: false,
                message: "Failed to update todo."
            })
            return;
        }
        res.status(200).json({
            status: true,
            message: "Todo updated successfully",
            data: result,
        })
    }


    async deleteTodoById(req: AuthRequest, res: Response): Promise<void> {

        try {
            const id = Number(req.params.id);

            const todo = await todoServie.deleteTodoById(id)
            res.status(200).json({
                status: true,
                message: "Delete successfully",
                data: todo
            })
        } catch (e: any) {
            res.status(201).json({
                status: false,
                message: e.message,
            })
        }

    }

    async deleteAllTodo(req: AuthRequest, res: Response): Promise<void> {
        const result = await todoServie.deleteAllTodo();
        if (!result) {
            res.status(201).json({
                status: false,
                message: "Failed to delete all todos."
            })
            return;
        }

        res.status(201).json({
            status: true,
            message: "All todo deleted successfully"
        })
    }
}

export const todoController = new TodoController();