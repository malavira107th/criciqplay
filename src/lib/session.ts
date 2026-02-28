/**
 * Session verification for middleware (Edge Runtime compatible).
 * Only uses jose (pure JS JWT) - no bcrypt, no Node.js APIs.
 */
import { jwtVerify } from "jose";
import type { NextRequest } from "next/server";

export const SESSION_COOKIE = "criciqplay_session";

export interface SessionPayload {
  userId: number;
  username: string;
  email: string;
}

function getJwtSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET environment variable is not set");
  return new TextEncoder().encode(secret);
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const secret = getJwtSecret();
    const { payload } = await jwtVerify(token, secret);
    return {
      userId: payload.userId as number,
      username: payload.username as string,
      email: payload.email as string,
    };
  } catch {
    return null;
  }
}

export async function getSessionFromRequest(
  req: NextRequest
): Promise<SessionPayload | null> {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}
