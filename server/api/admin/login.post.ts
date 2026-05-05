import { z } from "zod";
import { signAdminJWT } from "../../utils/auth";

const loginSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const body = await readBody(event);
  const validated = loginSchema.parse(body);

  const adminUsername = config.adminUsername || process.env.ADMIN_USERNAME;
  const adminPassword = config.adminPassword || process.env.ADMIN_PASSWORD;

  if (!adminUsername || !adminPassword) {
    throw createError({
      statusCode: 500,
      message: "Admin credentials not configured",
    });
  }

  if (
    validated.username !== adminUsername ||
    validated.password !== adminPassword
  ) {
    throw createError({
      statusCode: 401,
      message: "Invalid credentials",
    });
  }

  const token = await signAdminJWT({ admin: true });

  // Set httpOnly cookie with the JWT
  setCookie(event, "admin_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
  });

  return {
    success: true,
  };
});
