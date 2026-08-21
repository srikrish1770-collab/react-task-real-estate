import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import AuthLayout from "../../components/auth/AuthLayout";
import PasswordField from "../../components/auth/PasswordField";
import AuthButton from "../../components/auth/AuthButton";
import FormBanner from "../../components/auth/FormBanner";
import {
  isRequired,
  isPasswordStrongEnough,
  passwordsMatch,
} from "../../utils/validators";
import { resetPassword } from "../../lib/mockAuth";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!isRequired(form.password)) next.password = "New password is required.";
    else if (!isPasswordStrongEnough(form.password))
      next.password = "Use 8+ characters with a mix of letters, numbers & symbols.";
    if (!isRequired(form.confirmPassword))
      next.confirmPassword = "Please confirm your new password.";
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
      await resetPassword({ password: form.password, token });
      setDone(true);
      setTimeout(() => navigate("/login"), 2200);
    } catch (err) {
      setServerError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Almost There"
      title="Reset Password"
      subtitle="Choose a new password for your account. Make it something you'll remember, but hard for others to guess."
    >
      {done ? (
        <div className="text-center py-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={26} className="text-emerald-500" />
          </div>
          <h3 className="font-serif text-navy text-xl font-semibold mb-2">
            Password Reset
          </h3>
          <p className="text-body-gray text-sm mb-6">
            Your password has been updated successfully. Redirecting you to sign in...
          </p>
          <Link to="/login">
            <AuthButton type="button">Go to Sign In</AuthButton>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <FormBanner type="error">{serverError}</FormBanner>
          {!token && (
            <p className="text-[11px] text-body-gray/70 -mt-1 mb-5">
              Demo mode: no reset token was found in the link, but you can still try the
              flow below.
            </p>
          )}

          <div className="flex flex-col gap-5">
            <PasswordField
              label="New Password"
              placeholder="Enter new password"
              value={form.password}
              onChange={update("password")}
              error={errors.password}
              showStrength
              autoComplete="new-password"
            />

            <PasswordField
              label="Confirm New Password"
              placeholder="Re-enter new password"
              value={form.confirmPassword}
              onChange={update("confirmPassword")}
              error={errors.confirmPassword}
              autoComplete="new-password"
            />

            <AuthButton type="submit" loading={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </AuthButton>
          </div>
        </form>
      )}

      {!done && (
        <p className="text-center text-xs text-body-gray mt-8">
          Remembered your password?{" "}
          <Link to="/login" className="text-gold font-medium hover:text-gold-light transition-colors">
            Back to Sign In
          </Link>
        </p>
      )}
    </AuthLayout>
  );
}
