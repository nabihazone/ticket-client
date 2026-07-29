"use client";

import { Column } from "@/components/shared/ManagementTable";
import { DateCell } from "@/components/shared/Toast/cell/DateCell";
import { StatusBadgeCell } from "@/components/shared/Toast/cell/StatusBadgeCell";

import { UserInfoCell } from "@/components/shared/Toast/cell/UserInfoCell";
import { IAdmin } from "@/types/admin.interface";




export const adminsColumns: Column<IAdmin>[] = [
  {
    header: "Admin",
    accessor: (admin : any) => (
      <UserInfoCell
        name={admin.name}
        email={admin.email}
        photo={admin.avatar}
      />
    ),
    sortKey: "name",
  },
  {
    header: "Contact",
    accessor: (admin : any) => (
      <div className="flex flex-col">
        <span className="text-sm">{admin.phone}</span>
      </div>
    ),
  },
  {
    header: "Status",
    accessor: (admin : any) => <StatusBadgeCell isDeleted={admin.isDeleted} />,
  },
  {
    header: "Joined",
    accessor: (admin : any) => <DateCell date={admin.createdAt} />,
    sortKey: "createdAt",
  },
];