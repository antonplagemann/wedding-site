import { z } from "zod";
import { getResponseById, updateResponse } from "../../../utils/model";

const guestDetailSchema = z.object({
  name: z.string(),
  zusage: z.enum(["Ja", "Nein", "Sonstige"]),
  essenswuensche: z.array(z.string()),
});

const updateSchema = z.object({
  guest_details: z.array(guestDetailSchema).optional(),
  anmerkungen: z.string().optional(),
  datenschutz: z.boolean().optional(),
});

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

  const body = await readBody(event);
  const validated = updateSchema.parse(body);

  const updateData: any = {
    anmerkungen: validated.anmerkungen,
    datenschutz: validated.datenschutz,
  };

  if (validated.guest_details) {
    updateData.guest_details = JSON.stringify(validated.guest_details);
  }

  updateResponse(id, updateData);

  return { success: true };
});
