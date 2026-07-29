"use client";

import { Column } from "@/components/shared/ManagementTable";
import { DateCell } from "@/components/shared/Toast/cell/DateCell";
import { UserInfoCell } from "@/components/shared/Toast/cell/UserInfoCell";
import { Badge } from "@/components/ui/badge";
import { IUser } from "@/types/user.interface";

export const usersColumns: Column<IUser>[] = [
    {
        header: "User",
        accessor: (user) => (
            <UserInfoCell name={user.name} email={user.email} />
        ),
        sortKey: "name",
    },
    {
        header: "Role",
        accessor: (user) => (
            <Badge variant={user.role === "ADMIN" ? "default" : "secondary"}>
                {user.role}
            </Badge>
        ),
        sortKey: "role",
    },
    {
        header: "Joined",
        accessor: (user) => <DateCell date={user.created_at} />,
        sortKey: "created_at",
    },
];
