import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../contexts/AuthContext";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card, { CardBody } from "../../components/ui/Card";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { isOnTheWayToWrite } from "../../components/auth/writeIntent";

const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, "Use at least 3 characters")
      .max(20, "Use 20 characters or fewer")
      .regex(
        /^[a-zA-Z0-9_]+$/,
        "Use only letters, numbers and underscores (_)",
      ),
    email: z.string().email("Enter an email address, like name@example.com"),
    // Matches the server's rule, so a password is never accepted here and
    // then refused on submit.
    password: z
      .string()
      .min(6, "Use at least 6 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Add a capital letter, a small letter and a number",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "These don’t match the password above",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterPage: React.FC = () => {
  useDocumentTitle("Create an account");
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const writing = isOnTheWayToWrite(location);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    try {
      await registerUser(data.username, data.email, data.password);
      toast.success(`Welcome to StoryNest, ${data.username}.`);
      const from = (location.state as { from?: { pathname?: string } } | null)
        ?.from?.pathname;
      navigate(from || "/", {
        replace: true,
        state: writing ? { firstStory: true } : undefined,
      });
    } catch (error: any) {
      // The server's messages are written for developers; say what the
      // writer can do instead.
      const raw: string = error.response?.data?.message || "";
      let errorMessage = "Couldn’t create your account. Try again.";
      if (/email.*exists/i.test(raw))
        errorMessage =
          "There’s already an account with that email. Log in instead.";
      else if (/E11000|username/i.test(raw))
        errorMessage = "That username is taken. Try another.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // The OAuth round trip leaves the app, so router state can't carry the
    // destination; park it for OAuthCallbackPage to pick up.
    const from = (location.state as { from?: { pathname?: string } } | null)
      ?.from?.pathname;
    if (from) sessionStorage.setItem("returnTo", from);
    else sessionStorage.removeItem("returnTo");
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5001";
    window.location.href = `${apiUrl}/auth/google`;
  };

  return (
    <div className="mx-auto max-w-md pb-12">
      <hr className="border-rule" />
      <h1 className="mt-6 font-head text-head-lg">
        {writing ? "Write your first story" : "Join StoryNest"}
      </h1>
      <p className="mt-3 font-serif text-lede text-ink-2">
        {writing
          ? "Make an account first. It takes a minute, and you’ll go straight to the editor."
          : "Reading is open to everyone; an account lets you write, like, respond and follow."}{" "}
        Already have one?{" "}
        <Link
          to="/login"
          state={location.state}
          className="font-sans font-semibold text-press-fg underline"
        >
          Log in
        </Link>
      </p>
      {writing && (
        <p className="mt-4 border-y border-rule-soft py-3 text-meta text-ink-2">
          In the editor you write in rich text or Markdown, add a cover image if
          you like, and pick a section to run in. You can edit a story after
          it’s published.
        </p>
      )}

      <div className="mt-8">
        <Card>
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                label="Username"
                type="text"
                {...register("username")}
                fullWidth
                error={errors.username?.message}
                icon={<User size={18} className="text-ink-3" />}
                placeholder="johndoe"
              />

              <Input
                label="Email"
                type="email"
                {...register("email")}
                fullWidth
                error={errors.email?.message}
                icon={<Mail size={18} className="text-ink-3" />}
                placeholder="you@example.com"
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  {...register("password")}
                  fullWidth
                  error={errors.password?.message}
                  hint="At least 6 characters, with a capital letter, a small letter and a number."
                  icon={<Lock size={18} className="text-ink-3" />}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-0 top-[26px] inline-flex h-[46px] w-11 items-center justify-center text-ink-3 hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="relative">
                <Input
                  label="Confirm password"
                  type={showPassword2 ? "text" : "password"}
                  {...register("confirmPassword")}
                  fullWidth
                  error={errors.confirmPassword?.message}
                  icon={<Lock size={18} className="text-ink-3" />}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword2(!showPassword2)}
                  aria-label={showPassword2 ? "Hide password" : "Show password"}
                  aria-pressed={showPassword2}
                  className="absolute right-0 top-[26px] inline-flex h-[46px] w-11 items-center justify-center text-ink-3 hover:text-ink"
                >
                  {showPassword2 ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>

              <Button type="submit" fullWidth isLoading={isLoading}>
                Create account
              </Button>

              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-rule-soft"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="bg-sheet px-3 font-label text-folio text-ink-3">
                      or
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="flex min-h-[44px] w-full items-center justify-center gap-3 border-2 border-ink bg-transparent px-4 text-ui font-semibold text-ink hover:bg-paper"
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                      <path fill="none" d="M1 1h22v22H1z" />
                    </svg>
                    Sign up with Google
                  </button>
                </div>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default RegisterPage;
