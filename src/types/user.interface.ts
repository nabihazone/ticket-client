import { UserRole } from "@/lib/auth-utils";
import { IAdmin } from "./admin.interface";



export interface UserInfo {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    needPasswordChange: boolean;
    status: "ACTIVE" | "BLOCKED" | "DELETED";
    admin?: IAdmin;
    // customer?: ICustomer;
    
    createdAt: string;
    updatedAt: string;
}

export interface IUser {
    id: number;
    name: string;
    email: string;
    password?: string | null;
    role: UserRole;
    created_at: string;
}
