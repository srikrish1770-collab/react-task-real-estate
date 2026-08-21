import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import FormField from "../../components/auth/FormField";
import PasswordField from "../../components/auth/PasswordField";
import AuthButton from "../../components/auth/AuthButton";
import FormBanner from "../../components/auth/FormBanner";
import { isValidEmail, isRequired } from "../../utils/validators";
import { logIn } from "../../lib/mockAuth";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const update = (key) => (e) =>
    setForm((f) => ({
      ...f,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  const validate = () => {
    const next = {};
    if (!isRequired(form.email)) next.email = "Email is required.";
    else if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isRequired(form.password)) next.password = "Password is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      await logIn(form);
      navigate("/");
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Welcome Back"
      title="Sign In"
      subtitle="Sign in to save properties, message agents and pick up your search right where you left off."
    >
      <form onSubmit={handleSubmit} noValidate>
        <FormBanner type="error">{serverError}</FormBanner>

        <div className="flex flex-col gap-5">
          <FormField
            icon={Mail}
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={update("email")}
            error={errors.email}
            autoComplete="email"
          />

          <PasswordField
            label="Password"
            placeholder="Enter your password"
            value={form.password}
            onChange={update("password")}
            error={errors.password}
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between -mt-1">
            <label className="flex items-center gap-2 text-xs text-body-gray cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={update("remember")}
                className="w-4 h-4 rounded border-gray-300 text-gold focus:ring-gold accent-[#c9a15a]"
              />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-gold hover:text-gold-light transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          <AuthButton type="submit" loading={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </AuthButton>
        </div>
      </form>

      <p className="text-center text-xs text-body-gray mt-8">
        Don&apos;t have an account?{" "}
        <Link to="/signup" className="text-gold font-medium hover:text-gold-light transition-colors">
          Sign Up
        </Link>
      </p>

      <p className="text-center text-[11px] text-body-gray/70 mt-4">
        Demo credentials: demo@meneto.com / Demo@1234
      </p>
    </AuthLayout>
  );
}
