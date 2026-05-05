import {
  getInvitationByInviteCode,
  getContributionsByInviteCode,
} from "../../../utils/model";
import { isValidSecretFormat } from "../../../utils";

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

  const contributions = getContributionsByInviteCode(code);

  return {
    contributions,
  };
});
