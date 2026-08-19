import {
  useState,
} from "react";

import {
  sendEmailVerification,
  signOut,
} from "firebase/auth";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  CheckCircle2,
  LogOut,
  MailCheck,
  RefreshCw,
  Waves,
} from "lucide-react";

import {
  auth,
} from "../../services/firebase/firebase";

import {
  useAuth,
} from "../../app/providers/AuthProvider";

import "./auth.css";

export default function VerifyEmail() {
  const navigate = useNavigate();

  const {
    firebaseUser,
  } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const resendVerification =
    async () => {
      if (!firebaseUser) {
        navigate("/login", {
          replace: true,
        });

        return;
      }

      try {
        setLoading(true);
        setMessage("");

        await sendEmailVerification(
          firebaseUser,
        );

        setMessage(
          "A new verification email has been sent.",
        );
      } catch (error) {
        console.error(
          "Verification email error:",
          error,
        );

        setMessage(
          "We couldn't send the verification email. Please try again shortly.",
        );
      } finally {
        setLoading(false);
      }
    };

  const handleLogout =
    async () => {
      await signOut(auth);

      navigate("/login", {
        replace: true,
      });
    };

  return (
    <main className="auth-page">
      <section className="auth-shell auth-shell-single">

        <div className="auth-form-panel">
          <div className="auth-form-container auth-verification">

            <Link
              to="/"
              className="auth-brand auth-centered-brand"
            >
              <span className="auth-brand-icon">
                <Waves size={23} />
              </span>

              <span>
                <strong>SmartBlue</strong>
                <small>
                  Environmental Intelligence
                </small>
              </span>
            </Link>

            <div className="verification-icon">
              <MailCheck size={34} />
            </div>

            <div className="auth-heading">
              <span className="auth-eyebrow">
                VERIFY YOUR ACCOUNT
              </span>

              <h2>
                Check your email
              </h2>

              <p>
                We've sent a verification
                link to:
              </p>

              <strong className="verification-email">
                {firebaseUser?.email}
              </strong>

              <p>
                Verify your email address
                before accessing the
                SmartBlue platform.
              </p>
            </div>

            {message && (
              <div className="auth-success">
                <CheckCircle2 size={18} />
                {message}
              </div>
            )}

            <button
              type="button"
              className="auth-submit"
              onClick={resendVerification}
              disabled={loading}
            >
              <RefreshCw size={18} />

              {loading
                ? "Sending..."
                : "Resend verification email"}
            </button>

            <button
              type="button"
              className="auth-secondary-button"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Sign out
            </button>

            <Link
              to="/"
              className="auth-back"
            >
              ← Return to SmartBlue
            </Link>

          </div>
        </div>

      </section>
    </main>
  );
}