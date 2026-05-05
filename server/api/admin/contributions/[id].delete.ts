import { getContributionById, deleteContribution } from "../../../utils/model";

export default defineEventHandler(async (event) => {
  const id = Number.parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Invalid ID",
    });
  }

  const existing = getContributionById(id);

  if (!existing) {
    throw createError({
      statusCode: 404,
      message: "Contribution not found",
    });
  }

  deleteContribution(id);

  return { success: true };
});
