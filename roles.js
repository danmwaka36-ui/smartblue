// ========================================
// 🔐 SMARTCITY ROLE MANAGEMENT SYSTEM
// ========================================

const Roles = {

  ADMIN: "admin",
  COUNTY: "county_officer",
  FIELD: "field_worker",
  VIEWER: "viewer"

};

// ========================================
// 🧠 CURRENT USER ROLE (SIMPLIFIED)
// ========================================

let currentUserRole = Roles.VIEWER;

// ========================================
// 🔑 SET ROLE (FROM FIREBASE AUTH LATER)
// ========================================

export function setRole(role) {

  currentUserRole = role;

  console.log("🔐 Role set:", role);

}

// ========================================
// 🚫 PERMISSION CHECK
// ========================================

export function canAccess(requiredRole) {

  const hierarchy = {
    admin: 4,
    county_officer: 3,
    field_worker: 2,
    viewer: 1
  };

  return hierarchy[currentUserRole] >= hierarchy[requiredRole];

}

// ========================================
// 🌐 EXPORT
// ========================================

export const RoleSystem = {

  Roles,
  setRole,
  canAccess

};