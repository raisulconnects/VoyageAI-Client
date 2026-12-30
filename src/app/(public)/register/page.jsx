"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineUser } from "react-icons/hi";
import { toast } from "sonner";
import AuthShell from "@/components/layout/AuthShell";
import Input from "@/components/common/Input";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { pathAfterAuth } from "@/lib/ui";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export default function RegisterPage() {
  const router = useRouter();
  const { register: registerUser, user, loading } = useAuth();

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
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      await registerUser({ name: data.name, email: data.email, password: data.password });
      toast.success("Account created successfully!");
      router.push(pathAfterAuth());
    } catch (error) {
      toast.error(error.message || "Failed to create account. Please try again.");
    }
  };

  return (
    <AuthShell title="Start planning" intro={<>Already have an account? <Link href="/login" className="link">Sign in</Link></>}>
      <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input
            id="name"
            label="Full Name"
            type="text"
            icon={HiOutlineUser}
            placeholder="John Doe"
            autoComplete="name"
            {...register("name")}
            error={errors.name}
          />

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
            autoComplete="new-password"
            {...register("password")}
            error={errors.password}
          />

          <Input
            id="confirmPassword"
            label="Confirm Password"
            type="password"
            icon={HiOutlineLockClosed}
            placeholder="••••••••"
            autoComplete="new-password"
            {...register("confirmPassword")}
            error={errors.confirmPassword}
          />

        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? <><span className="spinner" /> Creating account…</> : "Create account"}
        </button>
        <p className="text-sm text-muted">
          By creating an account you agree to our <Link href="/terms" className="link">Terms of Service</Link> and <Link href="/privacy" className="link">Privacy Policy</Link>.
        </p>
      </form>
    </AuthShell>
  );
}
