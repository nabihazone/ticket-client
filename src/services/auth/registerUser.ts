"use server";


/*  eslint-disable @typescript-eslint/no-explicit-any */

import { zodValidator } from "@/lib/zodValidator";
import { signUpSchema } from "@/zod/user.validation";
import { loginUser } from "./loginUser";
import { serverFetch } from "@/lib/server-fetch";

export const registerUser = async (_currentState: any, formData: FormData): Promise<any> => {
    try {
        const payload = {
            name: formData.get("name"),
            email: formData.get("email"),
            password: formData.get("password"),
            confirmPassword: formData.get("confirmPassword")
        };

        const validated = zodValidator(payload, signUpSchema);

        if (!validated.success) {
            return {
                ...validated,
                message: "Please fix the highlighted fields.",
            };
        }

        const validatedPayload: any = validated.data;
        const registerData = {
            password: validatedPayload.password,
            name: validatedPayload.name,
            email: validatedPayload.email,
        }

        const res = await serverFetch.post("/api/v1/user/create-customer", {
            body: JSON.stringify(registerData),
            headers: {
                "Content-Type": "application/json",
            },
        });
        const result = await res.json();

        if (result.success) {
            await loginUser(_currentState, formData);
        }

        return result;
    } catch (error: any) {
        if (error?.digest?.startsWith('NEXT_REDIRECT')) {
            throw error;
        }
        return { success: false, message: `${process.env.NODE_ENV === 'development' ? error.message : "Registration Failed. Please try again"}` };
    }
}
