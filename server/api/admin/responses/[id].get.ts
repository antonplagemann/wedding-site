import { getResponseById } from "../../../utils/model";

export default defineEventHandler(async (event) => {
  const id = Number.parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Invalid ID",
    });
  }

  const response = getResponseById(id);

  if (!response) {
    throw createError({
      statusCode: 404,
      message: "Response not found",
    });
  }

  return { response };
});
