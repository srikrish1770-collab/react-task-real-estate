import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import FormField from "../../components/auth/FormField";
import AuthButton from "../../components/auth/AuthButton";
import FormBanner from "../../components/auth/FormBanner";

import {
  isValidEmail,
  isRequired,
} from "../../utils/validators";

import { forgotPassword } from "../../lib/mockAuth";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!isRequired(email)) {
      setError("Email is required.");
      return false;
    }

    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setServerError("");

    if (!validate()) return;

    setLoading(true);

    try {
      await forgotPassword({ email });

      /*
        Demo reset flow.

        In a real application, the backend would return
        a secure reset token through email.

        For this frontend project we use a demo token
        so the Reset Password page can be tested directly.
      */

      navigate(`/reset-password?token=demo-token`);
    } catch (err) {
      setServerError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Reset Access"
      title="Forgot Password"
      subtitle="Enter the email address associated with your account and we'll send you a link to reset your password."
    >
      <form onSubmit={handleSubmit} noValidate>
        {/* SERVER ERROR */}

        <FormBanner type="error">
          {serverError}
        </FormBanner>

        {/* FORM */}

        <div className="flex flex-col gap-5">

          <FormField
            icon={Mail}
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
            autoComplete="email"
          />

          <AuthButton
            type="submit"
            loading={loading}
          >
            {loading
              ? "Sending Link..."
              : "Send Reset Link"}
          </AuthButton>

        </div>
      </form>

      {/* BACK TO LOGIN */}

      <Link
        to="/login"
        className="
          flex
          items-center
          justify-center
          gap-1.5
          text-center
          text-xs
          text-body-gray
          mt-8
          hover:text-gold
          transition-colors
        "
      >
        <ArrowLeft size={13} />
        Back to Sign In
      </Link>
    </AuthLayout>
  );
}