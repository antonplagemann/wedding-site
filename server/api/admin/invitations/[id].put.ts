import { z } from "zod";
import { getInvitationById, updateInvitation } from "../../../utils/model";

const updateSchema = z.object({
  internal_title: z.string().optional(),
  invitation_greeting: z.string().optional(),
  invitation_text: z.string().optional(),
  guest_names: z.array(z.string().min(1)).optional(),
});

export default defineEventHandler(async (event) => {
  const id = Number.parseInt(getRouterParam(event, "id") || "0");

  if (!id) {
    throw createError({
      statusCode: 400,
      message: "Invalid ID",
    });
  }

  const existing = getInvitationById(id);

  if (!existing) {
    throw createError({
      statusCode: 404,
      message: "Invitation not found",
    });
  }

  const body = await readBody(event);
  const validated = updateSchema.parse(body);

  const updateData: any = {
    internal_title: validated.internal_title,
    invitation_greeting: validated.invitation_greeting,
    invitation_text: validated.invitation_text,
  };

  if (validated.guest_names) {
    updateData.guest_names = JSON.stringify(validated.guest_names);
  }

  updateInvitation(id, updateData);

  return { success: true };
});
