/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";


import { Button } from "@/components/ui/button";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

import { resetPassword } from "@/lib/auth.service";
import { Toast } from "../shared/Toast/Toast";
import InputFieldError from "../shared/Toast/InputFieldError";

// import { toast } from "sonner";

interface ResetPasswordFormProps {
    redirect?: string;
    email?: string;
    token?: string;
}

const ResetPasswordForm = ({
    redirect,
    email,
    token,
}: ResetPasswordFormProps) => {
    const router = useRouter();
    const [state, formAction, isPending] = useActionState(resetPassword, null);

    useEffect(() => {
        if (state && !state.success && state.message) {
            Toast.fire({
                icon: "error",
                title: state.message || "Something went wrong.",
            });
        }

        if (state && state.success && state.redirectToLogin) {
            Toast.fire(state.message || "Password reset successful!");

            const timer = setTimeout(() => {
                router.push(redirect || "/login");
            }, 1500);

            return () => clearTimeout(timer);
        }
    }, [state, router, redirect]);


    return (
        <form action={formAction}>
            {redirect && <Input type="hidden" name="redirect" value={redirect} />}
            {email && <Input type="hidden" name="email" value={email} />}
            {token && <Input type="hidden" name="token" value={token} />}
            {email && token && (
                <Input type="hidden" name="isEmailReset" value="true" />
            )}
            <Input
                type="hidden"
                name="isEmailReset"
                value={email && token ? "true" : "false"}
            />
            <FieldGroup>
                <div className="grid grid-cols-1 gap-4">
                    {/* New Password */}
                    <Field>
                        <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
                        <Input
                            id="newPassword"
                            name="newPassword"
                            type="password"
                            placeholder="Enter new password"
                            autoComplete="new-password"
                            className="py-6"
                        />
                        <InputFieldError field="newPassword" state={state as any} />
                    </Field>

                    {/* Confirm Password */}
                    <Field>
                        <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                        <Input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            placeholder="Confirm new password"
                            autoComplete="new-password"
                            className="py-6"
                        />
                        <InputFieldError field="confirmPassword" state={state as any} />
                    </Field>
                </div>

                <FieldGroup className="mt-4">
                    <Field>
                        <Button type="submit" disabled={isPending} className="w-full py-6">
                            {isPending ? "Resetting..." : "Reset Password"}
                        </Button>

                        <FieldDescription className="px-6 text-center mt-4">
                            Remember your password?{" "}
                            <Link href="/login" className="text-blue-600 hover:underline">
                                Back to Login
                            </Link>
                        </FieldDescription>
                    </Field>
                </FieldGroup>
            </FieldGroup>
        </form>
    );
};

export default ResetPasswordForm;