"use client";

import ManagementTable from "@/components/shared/ManagementTable";
import { IUser } from "@/types/user.interface";
import { usersColumns } from "./usersColumn";

interface UsersTableProps {
    users: IUser[];
}

const UsersTable = ({ users }: UsersTableProps) => {
    return (
        <ManagementTable
            data={users}
            columns={usersColumns}
            getRowKey={(user) => String(user.id)}
            emptyMessage="No users found"
        />
    );
};

export default UsersTable;
