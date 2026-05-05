import { getResponseById, deleteResponse } from "../../../utils/model";

export default defineEventHandler(async (event) => {
  const id = Number.parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Invalid ID",
    });
  }

  const existing = getResponseById(id);

  if (!existing) {
    throw createError({
      statusCode: 404,
      message: "Response not found",
    });
  }

  deleteResponse(id);

  return { success: true };
});
