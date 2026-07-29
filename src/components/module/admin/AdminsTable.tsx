"use client";


import { IAdmin } from "@/types/admin.interface";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import AdminFormDialog from "./AdminFormDialog";
import AdminViewDetailDialog from "./AdminViewDetailDialog";
import { Toast } from "@/components/shared/Toast/Toast";
import { softDeleteAdmin } from "@/services/admin/adminsManagement";
import ManagementTable from "@/components/shared/ManagementTable";
import { adminsColumns } from "./adminsColumn";
import DeleteConfirmationDialog from "@/components/shared/Toast/DeleteConfirmationDialog";


interface AdminsTableProps {
    admins: IAdmin[];
}

const AdminsTable = ({ admins }: AdminsTableProps) => {
    const router = useRouter();
    const [, startTransition] = useTransition();
    const [deletingAdmin, setDeletingAdmin] = useState<IAdmin | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [viewingAdmin, setViewingAdmin] = useState<IAdmin | null>(null);
    const [editingAdmin, setEditingAdmin] = useState<IAdmin | null>(null);

    const handleRefresh = () => {
        startTransition(() => {
            router.refresh();
        });
    };

    const handleView = (admin: IAdmin) => {
        setViewingAdmin(admin);
    };

    const handleEdit = (admin: IAdmin) => {
        setEditingAdmin(admin);
    };

    const handleDelete = (admin: IAdmin) => {
        setDeletingAdmin(admin);
    };

    const confirmDelete = async () => {
        if (!deletingAdmin) return;

        setIsDeleting(true);
        const result = await softDeleteAdmin(deletingAdmin.id!);
        setIsDeleting(false);

        if (result.success) {
            Toast.fire({
                icon: "success",
                title: result.message || "Admin deleted successfully"
            });
            setDeletingAdmin(null);
            handleRefresh();
        } else {
            Toast.fire({
                icon: "error",
                title: result.message || "Failed to delete admin"
            });
        }
    };

    return (
        <>
            <ManagementTable
                data={admins}
                columns={adminsColumns}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
                getRowKey={(admin : any) => admin.id!}
                emptyMessage="No admins found"
            />

            {/* Edit Admin Form Dialog */}
            <AdminFormDialog
                key={editingAdmin?.id || "edit-admin"}
                open={!!editingAdmin}
                onClose={() => setEditingAdmin(null)}
                admin={editingAdmin!}
                onSuccess={() => {
                    setEditingAdmin(null);
                    handleRefresh();
                }}
            />

            {/* View Admin Detail Dialog */}
            <AdminViewDetailDialog
                open={!!viewingAdmin}
                onClose={() => setViewingAdmin(null)}
                admin={viewingAdmin}
            />

            {/* Delete Confirmation Dialog */}
            <DeleteConfirmationDialog
                open={!!deletingAdmin}
                onOpenChange={(open : any) => !open && setDeletingAdmin(null)}
                onConfirm={confirmDelete}
                title="Delete Admin"
                description={`Are you sure you want to delete ${deletingAdmin?.name}? This action cannot be undone.`}
                isDeleting={isDeleting}
            />
        </>
    );
};

export default AdminsTable;
