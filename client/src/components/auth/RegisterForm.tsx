"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { register as registerUser } from "@/services/auth.service";

import {
  registerSchema,
  type RegisterFormValues,
} from "@/validators/auth";

export default function RegisterForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(values: RegisterFormValues) {
    try {
      setLoading(true);

      const response = await registerUser(
        values.name,
        values.email,
        values.password
      );

      toast.success(response.message);

      router.push("/dashboard");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ??
            "Registration failed."
        );
      } else {
        toast.error("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">

      <div className="space-y-2">

        <h2 className="text-3xl font-bold tracking-tight">
          Create Account
        </h2>

        <p className="text-muted-foreground">
          Start building your personal library today.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Name
          </label>

          <Input
            placeholder="Enter your name"
            {...register("name")}
          />

          {errors.name && (
            <p className="text-sm text-red-500">
              {errors.name.message}
            </p>
          )}

        </div>

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Email
          </label>

          <Input
            type="email"
            placeholder="Enter your email"
            {...register("email")}
          />

          {errors.email && (
            <p className="text-sm text-red-500">
              {errors.email.message}
            </p>
          )}

        </div>

        <div className="space-y-2">

          <label className="text-sm font-medium">
            Password
          </label>

          <div className="relative">

            <Input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter your password"
              {...register("password")}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>

          </div>

          {errors.password && (
            <p className="text-sm text-red-500">
              {errors.password.message}
            </p>
          )}

        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11"
        >
          {loading
            ? "Creating Account..."
            : "Create Account"}
        </Button>

      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-blue-500 hover:underline"
        >
          Sign In
        </Link>
      </p>

    </div>
  );
}