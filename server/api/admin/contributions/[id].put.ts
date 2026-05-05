import { z } from "zod";
import { getContributionById, updateContribution } from "../../../utils/model";

const updateSchema = z.object({
  art_beitrag: z.string().optional(),
  dauer: z.string().optional(),
  sonstiges: z.string().optional(),
});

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

  const body = await readBody(event);
  const validated = updateSchema.parse(body);

  updateContribution(id, validated);

  return { success: true };
});
