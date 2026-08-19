import {
  type FormEvent,
  useState,
} from "react";

import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";

import {
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  Waves,
} from "lucide-react";

import {
  auth,
  db,
} from "../../services/firebase/firebase";

import "./auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (
    event: FormEvent,
  ) => {
    event.preventDefault();

    setError("");

    if (name.trim().length < 2) {
      setError(
        "Please enter your full name.",
      );
      return;
    }

    if (password.length < 8) {
      setError(
        "Your password must contain at least 8 characters.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        "Your passwords do not match.",
      );
      return;
    }

    try {
      setLoading(true);

      const credential =
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );

      await updateProfile(
        credential.user,
        {
          displayName: name.trim(),
        },
      );

      await setDoc(
        doc(
          db,
          "users",
          credential.user.uid,
        ),
        {
          uid: credential.user.uid,
          email:
            credential.user.email,
          displayName: name.trim(),
          role: "citizen",
          accountStatus: "active",
          createdAt:
            serverTimestamp(),
          updatedAt:
            serverTimestamp(),
        },
      );

      await sendEmailVerification(
        credential.user,
      );

      navigate("/verify-email", {
        replace: true,
      });
    } catch (error: unknown) {
      console.error(
        "SmartBlue registration error:",
        error,
      );

      setError(
        "We couldn't create your account. The email may already be registered.",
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
              JOIN THE PLATFORM
            </span>

            <h1>
              Build smarter environmental
              systems.
            </h1>

            <p>
              Create your SmartBlue account
              and connect to a growing
              ecosystem of environmental
              intelligence tools.
            </p>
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
                GET STARTED
              </span>

              <h2>
                Create your account
              </h2>

              <p>
                Start building a more
                informed and resilient future.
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
                <span>Full name</span>

                <div className="auth-input-wrap">
                  <UserRound size={18} />

                  <input
                    type="text"
                    value={name}
                    onChange={(event) =>
                      setName(
                        event.target.value,
                      )
                    }
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                  />
                </div>
              </label>

              <label>
                <span>Email address</span>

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
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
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
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </label>

              <label>
                <span>
                  Confirm password
                </span>

                <div className="auth-input-wrap">
                  <LockKeyhole size={18} />

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={
                      confirmPassword
                    }
                    onChange={(event) =>
                      setConfirmPassword(
                        event.target.value,
                      )
                    }
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(
                        (value) => !value,
                      )
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </label>

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading
                  ? "Creating account..."
                  : "Create SmartBlue account"}

                {!loading && (
                  <ArrowRight size={18} />
                )}
              </button>
            </form>

            <div className="auth-switch">
              <span>
                Already have an account?
              </span>

              <Link to="/login">
                Sign in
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