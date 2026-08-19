import {
  type FormEvent,
  useState,
} from "react";

import {
  sendPasswordResetEmail,
} from "firebase/auth";

import {
  Link,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Waves,
} from "lucide-react";

import {
  auth,
} from "../../services/firebase/firebase";

import "./auth.css";

export default function ForgotPassword() {
  const [email, setEmail] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [sent, setSent] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (
    event: FormEvent,
  ) => {
    event.preventDefault();

    setError("");

    try {
      setLoading(true);

      await sendPasswordResetEmail(
        auth,
        email.trim(),
      );

      setSent(true);
    } catch (error: unknown) {
      console.error(
        "SmartBlue password reset error:",
        error,
      );

      setError(
        "We couldn't process the request. Please verify the email address and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-shell auth-shell-single">

        <div className="auth-form-panel">
          <div className="auth-form-container">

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

            <div className="auth-heading">
              <span className="auth-eyebrow">
                ACCOUNT RECOVERY
              </span>

              <h2>
                Reset your password
              </h2>

              <p>
                Enter your email and we'll
                send you instructions to
                securely reset your password.
              </p>
            </div>

            {sent ? (
              <div className="auth-success">
                <strong>
                  Check your inbox
                </strong>

                <p>
                  If an account exists for
                  this email address, a
                  password reset message
                  has been sent.
                </p>

                <Link
                  to="/login"
                  className="auth-submit"
                >
                  Return to sign in
                  <ArrowRight size={18} />
                </Link>
              </div>
            ) : (
              <>
                {error && (
                  <div
                    className="auth-error"
                    role="alert"
                  >
                    {error}
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  className="auth-form"
                >
                  <label>
                    <span>
                      Email address
                    </span>

                    <div className="auth-input-wrap">
                      <Mail size={18} />

                      <input
                        type="email"
                        value={email}
                        onChange={(event) =>
                          setEmail(
                            event.target.value,
                          )
                        }
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </label>

                  <button
                    type="submit"
                    className="auth-submit"
                    disabled={loading}
                  >
                    {loading
                      ? "Sending..."
                      : "Send reset instructions"}

                    {!loading && (
                      <ArrowRight size={18} />
                    )}
                  </button>
                </form>
              </>
            )}

            <Link
              to="/login"
              className="auth-back"
            >
              <ArrowLeft size={16} />
              Back to sign in
            </Link>

          </div>
        </div>

      </section>
    </main>
  );
}