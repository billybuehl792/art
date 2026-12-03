import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import pool from "../db";
import { env } from "../config/environment";

const PgSession = connectPgSimple(session);

const sessionMiddleware = session({
  store: new PgSession({
    pool,
    tableName: "admin_sessions",
    createTableIfMissing: true,
  }),
  name: env.ADMIN_BE_COOKIE_NAME,
  secret: env.ADMIN_BE_SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: env.ADMIN_BE_COOKIE_SECURE,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24, // 24 hours
  },
});

export default sessionMiddleware;
