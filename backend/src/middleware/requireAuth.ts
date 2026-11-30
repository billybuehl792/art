import type { RequestHandler } from "express";

const requireAuth: RequestHandler = (req, res, next) => {
  if (!req.session.authenticated)
    return res.status(401).json({ message: "Unauthorized" });

  next();
};

export default requireAuth;
