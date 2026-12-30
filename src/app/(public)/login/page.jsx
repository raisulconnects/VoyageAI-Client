"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";
import { toast } from "sonner";
import AuthShell from "@/components/layout/AuthShell";
import Input from "@/components/common/Input";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { pathAfterAuth } from "@/lib/ui";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export default function LoginPage() {
  const router = useRouter();
  const { login, user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      router.replace(pathAfterAuth());
    }
  }, [user, loading, router]);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      await login({ email: data.email, password: data.password });
      toast.success("Welcome back!");
      router.push(pathAfterAuth());
    } catch (error) {
      toast.error(error.message || "Invalid email or password.");
    }
  };

  return (
    <AuthShell title="Welcome back" intro={<>New here? <Link href="/register" className="link">Create an account</Link></>}>
      <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input
            id="email"
            label="Email Address"
            type="email"
            icon={HiOutlineMail}
            placeholder="you@example.com"
            autoComplete="email"
            {...register("email")}
            error={errors.email}
          />

          <Input
            id="password"
            label="Password"
            type="password"
            icon={HiOutlineLockClosed}
            placeholder="••••••••"
            autoComplete="current-password"
            {...register("password")}
            error={errors.password}
          />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <label className="flex min-h-11 items-center gap-2 text-soft">
            <input name="remember-me" type="checkbox" className="size-5 accent-lagoon" />
            Remember me
          </label>
          <a href="#" className="link">Forgot your password?</a>
        </div>

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? <><span className="spinner" /> Signing in…</> : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
}
