import InputFieldError from "@/components/shared/Toast/InputFieldError";
import { Toast } from "@/components/shared/Toast/Toast";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createAdmin, updateAdmin } from "@/services/admin/adminsManagement";

import { IAdmin } from "@/types/admin.interface";
import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";
// import { toast } from "sonner";

type AdminFormValues = {
    name: string;
    email: string;
    phone: string;
    password: string;
};

interface IAdminFormDialogProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
    admin?: IAdmin;
}

const getInitialFormValues = (
    admin?: IAdmin,
    formData?: Partial<AdminFormValues>
): AdminFormValues => ({
    name: formData?.name || admin?.name || "",
    email: formData?.email || admin?.email || "",
    phone: formData?.phone || admin?.phone || "",
    password: formData?.password || "",
});

const AdminTextFields = ({
    initialValues,
    isEdit,
    state,
}: {
    initialValues: AdminFormValues;
    isEdit: boolean;
    state: any;
}) => {
    const [formValues, setFormValues] = useState(initialValues);

    const handleInputChange = (field: keyof AdminFormValues) => {
        return (e: React.ChangeEvent<HTMLInputElement>) => {
            setFormValues((currentValues) => ({
                ...currentValues,
                [field]: e.target.value,
            }));
        };
    };

    return (
        <>
            <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formValues.name}
                    onChange={handleInputChange("name")}
                />
                <InputFieldError field="name" state={state} />
            </Field>

            <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="admin@example.com"
                    value={formValues.email}
                    onChange={handleInputChange("email")}
                    disabled={isEdit}
                />
                <InputFieldError field="email" state={state} />
            </Field>

            <Field>
                <FieldLabel htmlFor="phone">Contact Number</FieldLabel>
                <Input
                    id="phone"
                    name="phone"
                    placeholder="+1234567890"
                    value={formValues.phone}
                    onChange={handleInputChange("phone")}
                />
                <InputFieldError field="phone" state={state} />
            </Field>

            {!isEdit && (
                <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter password"
                        value={formValues.password}
                        onChange={handleInputChange("password")}
                    />
                    <InputFieldError field="password" state={state} />
                </Field>
            )}
        </>
    );
};

const AdminFormDialog = ({
    open,
    onClose,
    onSuccess,
    admin,
}: IAdminFormDialogProps) => {
    const formRef = useRef<HTMLFormElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const isEdit = !!admin?.id;

    const [state, formAction, isPending] = useActionState(
        isEdit ? updateAdmin.bind(null, admin?.id as string) : createAdmin,
        null
    );
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [formValues, setFormValues] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
    });

    useEffect(() => {
        if (!open) return;

        setFormValues({
            name: admin?.name || "",
            email: admin?.email || "",
            phone: admin?.phone || "",
            password: "",
        });
        setSelectedFile(null);
    }, [open, admin?.id, admin?.name, admin?.email, admin?.phone]);

    useEffect(() => {
        if (!state?.formData || state.success) return;

        setFormValues((currentValues) => ({
            name: state.formData.name || currentValues.name,
            email: state.formData.email || currentValues.email,
            phone: state.formData.phone || currentValues.phone,
            password: state.formData.password || currentValues.password,
        }));
    }, [state]);

    const handleInputChange = (field: keyof typeof formValues) => {
        return (e: React.ChangeEvent<HTMLInputElement>) => {
            setFormValues((currentValues) => ({
                ...currentValues,
                [field]: e.target.value,
            }));
        };
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        setSelectedFile(file || null);
    };
    const lastProcessedState = useRef<typeof state | null>(null);
    useEffect(() => {
        // Only proceed if there is a state and it's not the one we just handled
        if (!state || state === lastProcessedState.current) return;

        if (state.success) {
            Toast.fire({
                icon: "success",
                title: "Operation successful.",
            });

            if (formRef.current) {
                formRef.current.reset();
            }
            setFormValues({
                name: "",
                email: "",
                phone: "",
                password: "",
            });

            onSuccess();
            onClose();
        } else if (state.message) {
            Toast.fire({
                icon: "error",
                title: state.message,
            });

            // Restore file to input after error
            if (selectedFile && fileInputRef.current) {
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(selectedFile);
                fileInputRef.current.files = dataTransfer.files;
            }
        }

        // 3. Update the ref so this specific state object won't trigger the Toast again
        lastProcessedState.current = state;

    }, [state, onSuccess, onClose, selectedFile]);
    const handleClose = () => {
        setSelectedFile(null);
        setFormValues({
            name: "",
            email: "",
            phone: "",
            password: "",
        });
        formRef.current?.reset();
        onClose();
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="max-h-[90vh] flex flex-col p-0">
                <DialogHeader className="px-6 pt-6 pb-4">
                    <DialogTitle>{isEdit ? "Edit Admin" : "Add New Admin"}</DialogTitle>
                </DialogHeader>

                <form
                    ref={formRef}
                    action={formAction}
                    className="flex flex-col flex-1 min-h-0"
                >
                    <div className="flex-1 overflow-y-auto px-6 space-y-4 pb-4">
                        {/* Basic Information */}
                        <Field>
                            <FieldLabel htmlFor="name">Name</FieldLabel>
                            <Input
                                id="name"
                                name="name"
                                placeholder="John Doe"
                                value={formValues.name}
                                onChange={handleInputChange("name")}
                            />
                            <InputFieldError field="name" state={state} />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="admin@example.com"
                                value={formValues.email}
                                onChange={handleInputChange("email")}
                                disabled={isEdit}
                            />
                            <InputFieldError field="email" state={state} />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="phone">Contact Number</FieldLabel>
                            <Input
                                id="phone"
                                name="phone"
                                placeholder="+1234567890"
                                value={formValues.phone}
                                onChange={handleInputChange("phone")}
                            />
                            <InputFieldError field="phone" state={state} />
                        </Field>

                        {/* Password Field (Create Mode Only) */}
                        {!isEdit && (
                            <Field>
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    placeholder="Enter password"
                                    value={formValues.password}
                                    onChange={handleInputChange("password")}
                                />
                                <InputFieldError field="password" state={state} />
                            </Field>
                        )}

                        {/* Profile Photo (Create Mode Only) */}
                        {!isEdit && (
                            <Field>
                                <FieldLabel htmlFor="file">Profile Photo</FieldLabel>
                                {selectedFile && (
                                    <div className="mb-2">
                                        <Image
                                            src={URL.createObjectURL(selectedFile)}
                                            alt="Profile Photo Preview"
                                            width={50}
                                            height={50}
                                            className="rounded-full"
                                        />
                                    </div>
                                )}

                                <Input
                                    ref={fileInputRef}
                                    id="file"
                                    name="file"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Upload a profile photo for the admin
                                </p>
                                <InputFieldError field="avatar" state={state} />
                            </Field>
                        )}
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-end gap-2 px-6 py-4 border-t bg-gray-50">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            disabled={isPending}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isPending}>
                            {isPending
                                ? "Saving..."
                                : isEdit
                                    ? "Update Admin"
                                    : "Create Admin"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AdminFormDialog;
