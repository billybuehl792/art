import type { RequestHandler } from "express";

const requireAuth: RequestHandler = (req, res, next) => {
  const isAuthenticated = !!req.session.authenticated;
  if (isAuthenticated) return next();
  return res.status(401).json({ message: "Unauthorized" });
};

export default requireAuth;
