import { getContributionById } from "../../../utils/model";

export default defineEventHandler(async (event) => {
  const id = Number.parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Invalid ID",
    });
  }

  const contribution = getContributionById(id);

  if (!contribution) {
    throw createError({
      statusCode: 404,
      message: "Contribution not found",
    });
  }

  return { contribution };
});
