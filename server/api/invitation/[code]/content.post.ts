import { z } from "zod";
import {
  getInvitationByInviteCode,
  createContribution,
} from "../../../utils/model";
import { isValidSecretFormat } from "../../../utils";

const contributionSchema = z.object({
  art_beitrag: z.string().min(1),
  dauer: z.string().min(1),
  sonstiges: z.string().optional().default(""),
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

  const body = await readBody(event);
  const validated = contributionSchema.parse(body);

  const id = createContribution({
    invite_code: code,
    art_beitrag: validated.art_beitrag,
    dauer: validated.dauer,
    sonstiges: validated.sonstiges,
  });

  return {
    success: true,
    id,
  };
});
