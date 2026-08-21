import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, User } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import FormField from "../../components/auth/FormField";
import PasswordField from "../../components/auth/PasswordField";
import AuthButton from "../../components/auth/AuthButton";
import FormBanner from "../../components/auth/FormBanner";
import {
  isValidEmail,
  isRequired,
  isPasswordStrongEnough,
  passwordsMatch,
} from "../../utils/validators";
import { signUp } from "../../lib/mockAuth";

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!isRequired(form.name)) next.name = "Full name is required.";
    if (!isRequired(form.email)) next.email = "Email is required.";
    else if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isRequired(form.password)) next.password = "Password is required.";
    else if (!isPasswordStrongEnough(form.password))
      next.password = "Use 8+ characters with a mix of letters, numbers & symbols.";
    if (!isRequired(form.confirmPassword))
      next.confirmPassword = "Please confirm your password.";
    else if (!passwordsMatch(form.password, form.confirmPassword))
      next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      await signUp(form);
      navigate("/login");
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Get Started"
      title="Create Account"
      subtitle="Join Meneto to save your favorite listings, connect with agents and get notified about new signature homes."
    >
      <form onSubmit={handleSubmit} noValidate>
        <FormBanner type="error">{serverError}</FormBanner>

        <div className="flex flex-col gap-5">
          <FormField
            icon={User}
            label="Full Name"
            type="text"
            placeholder="Jane Doe"
            value={form.name}
            onChange={update("name")}
            error={errors.name}
            autoComplete="name"
          />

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
            placeholder="Create a password"
            value={form.password}
            onChange={update("password")}
            error={errors.password}
            showStrength
            autoComplete="new-password"
          />

          <PasswordField
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            onChange={update("confirmPassword")}
            error={errors.confirmPassword}
            autoComplete="new-password"
          />

          <AuthButton type="submit" loading={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </AuthButton>
        </div>
      </form>

      <p className="text-center text-xs text-body-gray mt-8">
        Already have an account?{" "}
        <Link to="/login" className="text-gold font-medium hover:text-gold-light transition-colors">
          Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
