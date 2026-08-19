import {
  Navigate,
  useLocation,
} from "react-router-dom";

import type {
  ReactNode,
} from "react";

import {
  useAuth,
} from "../providers/AuthProvider";

interface Props {
  children: ReactNode;
  allowedRoles?: string[];
  requireVerifiedEmail?: boolean;
}

export function ProtectedRoute({
  children,
  allowedRoles,
  requireVerifiedEmail = true,
}: Props) {
  const {
    firebaseUser,
    user,
    loading,
  } = useAuth();

  const location =
    useLocation();

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner" />
        <p>
          Loading SmartBlue...
        </p>
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from:
            location.pathname +
            location.search,
        }}
      />
    );
  }

  if (
    requireVerifiedEmail &&
    !firebaseUser.emailVerified
  ) {
    return (
      <Navigate
        to="/verify-email"
        replace
      />
    );
  }

  if (
    allowedRoles &&
    user &&
    !allowedRoles.includes(
      user.role,
    )
  ) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return <>{children}</>;
}