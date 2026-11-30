import { Router } from "express";
import { safeCompare } from "../../utils/auth";
import { env } from "../../config/environment";

const authRouter = Router();

authRouter.post("/login", (req, res, next) => {
  const { username, password } = req.body;

  const isValid =
    typeof username === "string" &&
    typeof password === "string" &&
    safeCompare(username, env.BE_USERNAME) &&
    safeCompare(password, env.BE_PASSWORD);

  if (!isValid)
    return res.status(401).json({ message: "Invalid username or password" });

  req.session.regenerate((error) => {
    if (error) return next(error);

    req.session.authenticated = true;

    req.session.save((error) => {
      if (error) return next(error);
      res.json({ authenticated: true });
    });
  });
});

authRouter.get("/me", (req, res) => {
  return res.json({ authenticated: !!req.session.authenticated });
});

authRouter.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie("admin.sid", {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.json({ authenticated: false });
  });
});

export default authRouter;
