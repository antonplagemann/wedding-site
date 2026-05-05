import { z } from "zod";
import {
  getInvitationByInviteCode,
  getRSVPByInviteCode,
} from "../../../utils/model";
import { isValidSecretFormat } from "../../../utils";

const guestDetailSchema = z.object({
  name: z.string(),
  zusage: z.enum(["Ja", "Nein", "Sonstige"]),
  essenswuensche: z.array(z.string()),
});

const rsvpSchema = z.object({
  guest_details: z.array(guestDetailSchema).min(1),
  anmerkungen: z.string().optional().default(""),
  datenschutz: z.boolean(),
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

  if (existingRSVP) {
    throw createError({
      statusCode: 409,
      message: "RSVP already submitted. Use PUT to update.",
    });
  }

  const body = await readBody(event);
  const validated = rsvpSchema.parse(body);

  const { createRSVP } = await import("../../../utils/model");
  const id = createRSVP({
    invite_code: code,
    guest_details: JSON.stringify(validated.guest_details),
    anmerkungen: validated.anmerkungen,
    datenschutz: validated.datenschutz,
  });

  // Return the created RSVP
  const createdRSVP = getRSVPByInviteCode(code);

  return {
    success: true,
    id,
    rsvp: createdRSVP,
  };
});
