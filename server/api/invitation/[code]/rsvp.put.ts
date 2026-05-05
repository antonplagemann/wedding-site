import { z } from "zod";
import {
  getInvitationByInviteCode,
  getRSVPByInviteCode,
  updateRSVP,
} from "../../../utils/model";
import { isValidSecretFormat } from "../../../utils";

const guestDetailSchema = z.object({
  name: z.string(),
  zusage: z.enum(["Ja", "Nein", "Sonstige"]),
  essenswuensche: z.array(z.string()),
});

const rsvpUpdateSchema = z.object({
  guest_details: z.array(guestDetailSchema).optional(),
  anmerkungen: z.string().optional(),
  datenschutz: z.boolean().optional(),
});

export default defineEventHandler(async (event) => {
  const code = getRouterParam(event, "code");

  if (!code || !isValidSecretFormat(code)) {
    throw createError({
      statusCode: 400,
      message: "Invalid invite code format",
    });
  }

  const invitation = getInvitationByInviteCode(code);

  if (!invitation) {
    throw createError({
      statusCode: 404,
      message: "Invitation not found",
    });
  }

  const existingRSVP = getRSVPByInviteCode(code);

  if (!existingRSVP) {
    throw createError({
      statusCode: 404,
      message: "RSVP not found. Use POST to create.",
    });
  }

  const body = await readBody(event);
  const validated = rsvpUpdateSchema.parse(body);

  const updateData: any = {
    anmerkungen: validated.anmerkungen,
    datenschutz: validated.datenschutz,
  };

  if (validated.guest_details) {
    updateData.guest_details = JSON.stringify(validated.guest_details);
  }

  updateRSVP(code, updateData);

  // Return the updated RSVP
  const updatedRSVP = getRSVPByInviteCode(code);

  return {
    success: true,
    rsvp: updatedRSVP,
  };
});
