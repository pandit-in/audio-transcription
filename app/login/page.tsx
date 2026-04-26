"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/ui/spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";

const formSchema = z.object({
  identifier: z.string().min(1, "Identifier is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export default function LoginPage() {
  const [isPending, startTransition] = React.useTransition();
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const [showPassword, setShowPassword] = React.useState(false);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      try {
        const isEmail = data.identifier.includes("@");
        const { error } = isEmail
          ? await authClient.signIn.email({
              email: data.identifier,
              password: data.password,
            })
          : await authClient.signIn.username({
              username: data.identifier,
              password: data.password,
            });

        if (error) {
          toast.error(error.message || "Invalid credentials");
        } else {
          router.push("/");
          router.refresh();
        }
      } catch (err) {
        console.error(err);
        toast.error("An unexpected error occurred");
      }
    });
  };

  return (
    <div className="flex items-center justify-between h-[90vh]">
      <div className="w-full sm:max-w-sm mx-auto">
        <CardHeader className="mb-4">
          <CardTitle>Admin Login</CardTitle>
          <CardDescription>
            Welcome back. Please sign in to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="signin-form" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="identifier"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="signin-form-identifier">
                      Username or Email
                    </FieldLabel>
                    <Input
                      {...field}
                      id="signin-form-identifier"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your username or email"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="signin-form-password">
                      Password
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        id="signin-form-password"
                        placeholder="Enter your password"
                        type={showPassword ? "text" : "password"}
                        aria-invalid={fieldState.invalid}
                      />
                      <InputGroupAddon align="inline-end">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="size-4" />
                          ) : (
                            <Eye className="size-4" />
                          )}
                        </Button>
                      </InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Field>
                <Button
                  type="submit"
                  form="signin-form"
                  className="w-full"
                  disabled={isPending}
                >
                  {isPending ? <Spinner className="mr-2" /> : "Sign In"}
                </Button>
              </Field>
              <Field>
                <FieldDescription className="text-left">
                  Don&apos;t have an account?{" "}
                  <Link className="text-left" href="#">
                    Sign up
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </div>
    </div>
  );
}
