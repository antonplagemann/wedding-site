import { SignJWT, jwtVerify } from "jose";
import type { JWTPayload } from "jose";

const JWT_SECRET = process.env.ADMIN_JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error(
    "ADMIN_JWT_SECRET environment variable is required. See .env.example",
  );
}
const JWT_SECRET_KEY = new TextEncoder().encode(JWT_SECRET);

export async function signAdminJWT(payload: JWTPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("30d")
    .sign(JWT_SECRET_KEY);
}

export async function verifyAdminJWT(token: string): Promise<any> {
  const { payload } = await jwtVerify(token, JWT_SECRET_KEY);
  return payload;
}
