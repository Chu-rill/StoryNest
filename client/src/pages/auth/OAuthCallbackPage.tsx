import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import toast from "react-hot-toast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const OAuthCallbackPage: React.FC = () => {
  useDocumentTitle("Signing you in");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setUser, setToken } = useAuth();

  useEffect(() => {
    const handleOAuthCallback = async () => {
      const token = searchParams.get("token");
      const userParam = searchParams.get("user");
      const error = searchParams.get("error");

      if (error) {
        toast.error("Google sign-in didn’t finish. Try again.");
        navigate("/login", { replace: true });
        return;
      }

      if (token && userParam) {
        try {
          const user = JSON.parse(decodeURIComponent(userParam));

          // Save token and user to localStorage
          localStorage.setItem("token", token);
          localStorage.setItem("user", JSON.stringify(user));

          // Update auth context
          setToken(token);
          setUser(user);

          toast.success("Welcome to StoryNest");
          const returnTo = sessionStorage.getItem("returnTo");
          sessionStorage.removeItem("returnTo");
          // Only same-app paths, never an outside URL.
          navigate(
            returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//")
              ? returnTo
              : "/",
            { replace: true },
          );
        } catch (error) {
          console.error("Error parsing OAuth response:", error);
          toast.error("Google sign-in didn’t finish. Try again.");
          navigate("/login", { replace: true });
        }
      } else {
        toast.error("Google sign-in didn’t finish. Try again.");
        navigate("/login", { replace: true });
      }
    };

    handleOAuthCallback();
  }, [searchParams, navigate, setUser, setToken]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-rule"></div>
        <p className="mt-4 text-ink-2">Completing authentication...</p>
      </div>
    </div>
  );
};

export default OAuthCallbackPage;
