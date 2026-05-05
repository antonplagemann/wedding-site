import { z } from "zod";
import {
  getInvitationByInviteCode,
  getContributionById,
  updateContribution,
} from "../../../../utils/model";
import { isValidSecretFormat } from "../../../../utils";

const contributionSchema = z.object({
  art_beitrag: z.string().min(1),
  dauer: z.string().min(1),
  sonstiges: z.string().optional().default(""),
});

export default defineEventHandler(async (event) => {
  const code = getRouterParam(event, "code");
  const idParam = getRouterParam(event, "id");

  if (!code || !isValidSecretFormat(code)) {
    throw createError({
      statusCode: 400,
      message: "Invalid invite code format",
    });
  }

  if (!idParam) {
    throw createError({
      statusCode: 400,
      message: "Missing contribution ID",
    });
  }

  const id = parseInt(idParam, 10);
  if (isNaN(id)) {
    throw createError({
      statusCode: 400,
      message: "Invalid contribution ID",
    });
  }

  const invitation = getInvitationByInviteCode(code);

  if (!invitation) {
    throw createError({
      statusCode: 404,
      message: "Invitation not found",
    });
  }

  const contribution = getContributionById(id);

  if (!contribution) {
    throw createError({
      statusCode: 404,
      message: "Contribution not found",
    });
  }

  // Verify that this contribution belongs to this invite code
  if (contribution.invite_code !== code) {
    throw createError({
      statusCode: 403,
      message: "Not authorized to edit this contribution",
    });
  }

  const body = await readValidatedBody(event, contributionSchema.parse);

  updateContribution(id, body);

  return {
    success: true,
  };
});
