"use client";

import { useState, useEffect, useActionState, useMemo } from "react";
import { motion } from "framer-motion";
import { EyeIcon, EyeOffIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { loginUser } from "@/services/auth/loginUser";
import { Toast } from "@/components/shared/Toast/Toast";
import Link from "next/link";

interface SignInProps {
  redirect?: string;
}

const getSafeRedirectPath = (redirect?: string) => {
  if (!redirect?.startsWith("/") || redirect.startsWith("//")) {
    return "/summary";
  }

  return redirect;
};

const LoginForm: React.FC<SignInProps> = ({ redirect }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [state, formAction, isPending] = useActionState(loginUser, null);

  const [googleLoading, setGoogleLoading] = useState(false);
  const errors = useMemo(() => {
    if (!state || state.success || !state.errors) {
      return {};
    }

    return state.errors.reduce(
      (
        acc: { email?: string; password?: string },
        error: { field: string; message: string }
      ) => {
        if (error.field === "email" || error.field === "password") {
          acc[error.field] = error.message;
        }

        return acc;
      },
      {}
    );
  }, [state]);

  useEffect(() => {
    if (state) {
      if (!state.success) {
        Toast.fire({
          icon: "error",
          title: state?.message || "Login failed",
        });
      } else {
        Toast.fire({
          icon: "success",
          title: state?.message || "Login successful",
        });

        if (state.redirect) {
          window.location.href = state.redirect;
        }
      }
    }

  }, [state]);

  const handleGoogleLogin = () => {
    setGoogleLoading(true);

    const redirectPath = getSafeRedirectPath(redirect);
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/google?redirect=${redirectPath}`;
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Sign In</h1>
        <p className="text-muted-foreground">
          Welcome back! Enter your details below.
        </p>
      </div>

      <form action={formAction} className="flex flex-col gap-5">
        {redirect && <input type="hidden" name="redirect" value={redirect} />}

        {/* Email */}
        <div className="space-y-2">
          <Label>Email</Label>
          <Input
            name="email"
            type="email"
            placeholder="Enter your email"
            required
            className={`w-full px-4 py-6 rounded-lg text-sm transition-all
              border border-input
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94D1B]/20 focus-visible:border-green-500
              ${
                errors.email
                  ? "border-green-300 focus-visible:ring-green-200 focus-visible:border-green-500"
                  : ""
              }
            `}
          />
          {errors.email && (
            <p className="text-xs text-green-500">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Label>Password</Label>

          <div className="relative">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
              className={`w-full px-4 py-6 pr-11 rounded-lg text-sm transition-all
              border border-input
              focus-visible:ring-2 focus-visible:ring-green-200/20 focus-visible:border-green-500
              ${errors.password ? "border-green-300 focus-visible:ring-green-200" : ""}
            `}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? (
                <EyeOffIcon className="w-4 h-4" />
              ) : (
                <EyeIcon className="w-4 h-4" />
              )}
            </button>
          </div>

          {errors.password && (
            <p className="text-xs text-green-500">{errors.password}</p>
          )}
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded accent-green-500"
            />
            <span className="text-sm text-gray-600">Remember me</span>
          </label>

          <a
            href="#"
            className="text-sm text-green-500 font-medium hover:underline"
          >
            Forgot password?
          </a>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isPending}
          className="w-full py-6 text-white text-sm font-semibold rounded-lg transition mt-1 shadow-lg flex items-center justify-center gap-2"
          style={{
            backgroundColor: "#16a34a",
             boxShadow: "0 10px 25px rgba(22, 163, 74, 0.2)",
          }}
        >
          {isPending ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Signing In...
            </>
          ) : (
            "Sign In"
          )}
        </Button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <Separator className="flex-1" />
          <span className="text-xs text-muted-foreground">
            or continue with
          </span>
          <Separator className="flex-1" />
        </div>

        {/* Google */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={googleLoading}
          className="w-full py-3 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70"
        >
          {googleLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin" />
              Redirecting to Google...
            </>
          ) : (
            <>
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </>
          )}
        </button>

        {/* Register */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/register">
            <button className="text-[#D94D1B], font-semibold hover:underline cursor-pointer">
              Create Account
            </button>
          </Link>
        </p>
      </form>
    </motion.div>
  );
};

export default LoginForm;
