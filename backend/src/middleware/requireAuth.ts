import type { RequestHandler } from "express";

const requireAuth: RequestHandler = (req, res, next) => {
  const isAuthenticated = !!req.session.authenticated;
  if (isAuthenticated) next();
  res.status(401).json({ message: "Unauthorized" });
};

export default requireAuth;
