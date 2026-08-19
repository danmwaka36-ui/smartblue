import {
  type FormEvent,
  useState,
} from "react";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Waves,
} from "lucide-react";

import { auth } from "../../services/firebase/firebase";

import "./auth.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const from =
    (location.state as {
      from?: string;
    } | null)?.from || "/dashboard";

  const handleSubmit = async (
    event: FormEvent,
  ) => {
    event.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError(
        "Please enter your email address and password.",
      );
      return;
    }

    try {
      setLoading(true);

      const credential =
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );

      if (!credential.user.emailVerified) {
        navigate("/verify-email", {
          replace: true,
        });
        return;
      }

      navigate(from, {
        replace: true,
      });
    } catch (error: unknown) {
      console.error(
        "SmartBlue login error:",
        error,
      );

      setError(
        "We couldn't sign you in. Please check your email and password.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-shell">

        <div className="auth-brand-panel">
          <Link
            to="/"
            className="auth-brand"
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

          <div className="auth-brand-content">
            <span className="auth-eyebrow">
              SMARTBLUE PLATFORM
            </span>

            <h1>
              Environmental intelligence
              for resilient communities.
            </h1>

            <p>
              Connect environmental data,
              intelligent systems and
              community knowledge through
              one connected platform.
            </p>

            <div className="auth-trust-list">
              <div>
                <ShieldCheck size={18} />
                Secure platform access
              </div>

              <div>
                <ShieldCheck size={18} />
                Connected intelligence systems
              </div>

              <div>
                <ShieldCheck size={18} />
                Built for communities and institutions
              </div>
            </div>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-form-container">

            <div className="auth-mobile-brand">
              <span className="auth-brand-icon">
                <Waves size={21} />
              </span>

              <strong>SmartBlue</strong>
            </div>

            <div className="auth-heading">
              <span className="auth-eyebrow">
                WELCOME BACK
              </span>

              <h2>
                Sign in to SmartBlue
              </h2>

              <p>
                Access your environmental
                intelligence workspace.
              </p>
            </div>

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
                <span>Email address</span>

                <div className="auth-input-wrap">
                  <Mail size={18} />

                  <input
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </label>

              <label>
                <span>Password</span>

                <div className="auth-input-wrap">
                  <LockKeyhole size={18} />

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) =>
                      setPassword(
                        event.target.value,
                      )
                    }
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        (value) => !value,
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </label>

              <div className="auth-form-options">
                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading
                  ? "Signing in..."
                  : "Sign in to SmartBlue"}

                {!loading && (
                  <ArrowRight size={18} />
                )}
              </button>
            </form>

            <div className="auth-switch">
              <span>
                Don't have a SmartBlue account?
              </span>

              <Link to="/register">
                Create an account
              </Link>
            </div>

            <Link
              to="/"
              className="auth-back"
            >
              ← Back to SmartBlue
            </Link>

          </div>
        </div>

      </section>
    </main>
  );
}