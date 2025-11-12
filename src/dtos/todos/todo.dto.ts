export interface TodoDTO {
    title: string;
    description: string;
    priority: Priority;
    assignedTo?: number;
}


export enum Priority {
    High = "High",
    Medium = "Medium",
    Low = "Low"
}


export interface UpdateTodoDTO {
    id: number;
    title: string;
    description: string,
    priority: Priority,
}