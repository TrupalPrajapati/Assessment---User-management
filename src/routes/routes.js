import { paths } from "./path";
import Login from "../pages/authentication/Login";
import Register from "../pages/authentication/Register";
import Home from "../pages/Home";
import MyAccount from "../components/MyAccount";

// =========== AUTH ROUTES ===========
export const authRoutes = [
  {
    path: paths.auth.login,
    name: "Login",
    element: Login,
  },
  {
    path: paths.auth.regitser,
    name: "Register",
    element: Register,
  },
];

// =========== WEB ROUTES ===========
export const webRoutes = [
  {
    path: paths.web.home,
    name: "home",
    element: Home,
  },
    {
    path: paths.web.account,
    name: "account",
    element: MyAccount,
  },
];