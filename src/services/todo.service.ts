import { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "../config/database";
import { TodosQueryConstant } from "../constant/sql.query";
import { TodoDTO, UpdateTodoDTO } from "../dtos/todos/todo.dto";
import { TodoModel } from "../model/todo.model";

class TodoService {
    async createTodo(data: TodoDTO, userId: number): Promise<boolean> {
        const [result] = await pool.execute<ResultSetHeader>(TodosQueryConstant.CREATE_TODO,
            [
                data.title,
                data.description,
                data.priority,
                userId,
                userId,
                data.assignedTo ?? userId,
            ]
        )
        return result.affectedRows > 0;
    }

    async getAllTodoForLoginUSer(userId: number, isForAssign: boolean, isCompleted: boolean): Promise<TodoModel[]> {

        let sql: string;
        let value: any = [];

        if (isCompleted) {
            sql = TodosQueryConstant.GET_ALL_COMPLETED_TODO
            value = [isCompleted]
        } else if (isForAssign) {
            sql = TodosQueryConstant.GET_ALL_ASSIGNED_TODO
            value = [userId]
        } else {
            sql = TodosQueryConstant.GET_ALL_TODOS;
            value = [userId, userId]
        }

        const [result] = await pool.execute<(RowDataPacket & TodoModel)[]>(sql, value);

        return result.map(row => ({
            id: row.id,
            title: row.title,
            description: row.description,
            priority: row.priority,
            isCompleted: !!row.is_completed, // convert 0/1 to boolean
            createdAt: row.created_at,
            updatedAt: row.updated_at,
            createdBy: {
                id: row.created_by_id,
                name: row.created_by_name,
                email: row.created_by_email,
            },
            assignedTo: row.assigned_to_id
                ? { id: row.assigned_to_id, name: row.assigned_to_name, email: row.assigned_to_email }
                : null,
            assignedFrom: row.assigned_from_id
                ? { id: row.assigned_from_id, name: row.assigned_from_name, email: row.assigned_from_email }
                : null,
        }));

    }

    async assignTodo(assingTo: number, assignFrom: number, id: number): Promise<boolean> {
        const [result] = await pool.execute<ResultSetHeader>(TodosQueryConstant.ASSIGN_TODO, [assingTo, assignFrom, id]);
        return result.affectedRows > 0;
    }

    async completeTodo(todoId: number, value: boolean): Promise<boolean> {
        const [result] = await pool.execute<ResultSetHeader>(TodosQueryConstant.UPDATE_IS_COMPLETED, [value, todoId]);
        return result.affectedRows > 0;
    }



    async getTodoById(todoId: number): Promise<TodoModel> {
        const [resutl] = await pool.execute<(RowDataPacket & TodoModel)[]>(TodosQueryConstant.GET_TODO_BY_ID, [todoId])
        return resutl[0];
    }
    async deleteTodoById(todoId: number): Promise<TodoModel | null> {

        const todo = await this.getTodoById(todoId);
        if (!todo) {
            throw Error(" No task associated with the id");
        }

        const [result] = await pool.execute<ResultSetHeader>(TodosQueryConstant.DELETE_TODO_BY_ID, [todoId])

        console.log(JSON.stringify(result));

        return result.affectedRows > 0 ? todo : null;
    }


    async deleteAllTodo(): Promise<boolean> {
        const [result] = await pool.execute<ResultSetHeader>("DELETE FROM todos");
        return result.affectedRows > 0
    }


    async updateTodo(data: UpdateTodoDTO): Promise<TodoModel> {

        const [result] = await pool.execute<ResultSetHeader>(TodosQueryConstant.UPDATE_TODO, [data.title, data.description, data.priority, data.id]);

        const todo = await this.getTodoById(data.id);
        return todo;
    }

}

export const todoServie = new TodoService();