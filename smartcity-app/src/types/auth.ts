export type UserRole =
  | "admin"
  | "super_admin"
  | "county"
  | "city_manager"
  | "environment"
  | "waste_manager"
  | "field_officer"
  | "analyst"
  | "citizen";

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: UserRole;
}

export interface UserProfile {
  uid: string;
  email?: string;
  name?: string;
  role?: UserRole;
  department?: string;
  organization?: string;
  photoURL?: string;
}
