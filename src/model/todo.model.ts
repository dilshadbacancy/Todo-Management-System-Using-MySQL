export interface TodoModel {
    id: number;
    title: string;
    description: string;
    priority: "High" | "Medium" | "Low";
    isCompleted: boolean;
    createdAt: string;
    updatedAt: string;
    createdBy: { id: number; name: string; email: string };
    assignedTo?: { id: number; name: string; email: string } | null;
    assignedFrom?: { id: number; name: string; email: string } | null;
}