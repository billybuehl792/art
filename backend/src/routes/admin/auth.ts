import { Router } from "express";
import { env } from "../../config/environment";
import { safeCompare } from "../../utils/auth";
import { HttpError } from "../../utils/errors";
import { loginSchema } from "../../schemas/auth";

const authRouter = Router();

authRouter.get("/me", (req, res) => {
  return res.json({ authenticated: !!req.session.authenticated });
});

authRouter.post("/login", (req, res, next) => {
  const { username, password } = loginSchema.parse(req.body);

  const isValid =
    safeCompare(username, env.ADMIN_BE_USERNAME) &&
    safeCompare(password, env.ADMIN_BE_PASSWORD);

  if (!isValid) throw new HttpError(401, "Invalid username or password");

  req.session.regenerate((error) => {
    if (error) return next(error);
    req.session.authenticated = true;
    req.session.save((error) => {
      if (error) return next(error);
      res.json({ authenticated: true });
    });
  });
});

authRouter.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie(env.ADMIN_BE_COOKIE_NAME, {
      httpOnly: true,
      secure: env.ADMIN_BE_COOKIE_SECURE,
      sameSite: "lax",
    });

    return res.json({ authenticated: false });
  });
});

export default authRouter;
