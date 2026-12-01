import { Check, Login, Logout, Person } from "@mui/icons-material";

/** Icons */

export const AuthIcons = {
  Auth: Person,
  LoggedIn: Check,
  Login: Login,
  Logout: Logout,
};

/** Queries */

export const AUTH_KEY = ["auth"] as const;
