import { timingSafeEqual } from "node:crypto";
import type { RequestHandler } from "express";
import { env } from "../config/environment";

const unauthorized = (
  res: Parameters<RequestHandler>[1],
  message = "Authentication required",
) => {
  res.set("WWW-Authenticate", 'Basic realm="Restricted"');
  res.status(401).json({ message });
};

const safeCompare = (a: string, b: string): boolean => {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);

  return bufferA.length === bufferB.length && timingSafeEqual(bufferA, bufferB);
};

export const basicAuth: RequestHandler = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return unauthorized(res);

  const [scheme, ...rest] = auth.split(" ");

  if (scheme.toLowerCase() !== "basic" || !rest.length)
    return unauthorized(res);

  const credentials = Buffer.from(auth.slice(6), "base64").toString("utf8");
  const separator = credentials.indexOf(":");
  if (separator === -1) return unauthorized(res);

  const username = credentials.slice(0, separator);
  const password = credentials.slice(separator + 1);

  const isUsername = safeCompare(username, env.BE_USERNAME);
  const isPassword = safeCompare(password, env.BE_PASSWORD);

  if (!isUsername || !isPassword)
    return unauthorized(res, "Invalid username or password");

  next();
};
