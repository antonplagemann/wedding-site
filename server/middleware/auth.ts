import { verifyAdminJWT } from "../utils/auth";

export default defineEventHandler(async (event) => {
  const { path } = event;

  // Only protect admin routes except login
  if (path.startsWith("/api/admin") && !path.includes("/login")) {
    const token = getCookie(event, "admin_token");

    if (!token) {
      throw createError({
        statusCode: 401,
        message: "Unauthorized",
      });
    }

    try {
      await verifyAdminJWT(token);
    } catch {
      throw createError({
        statusCode: 401,
        message: "Invalid or expired token",
      });
    }
  }
});
