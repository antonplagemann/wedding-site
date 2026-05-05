import {
  getInvitationByInviteCode,
  getRSVPByInviteCode,
} from "../../utils/model";
import { isValidSecretFormat } from "../../utils";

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

  const rsvp = getRSVPByInviteCode(code);

  // Parse guest_names JSON
  const guestNames = JSON.parse(invitation.guest_names) as string[];

  return {
    invitation: {
      invitation_greeting: invitation.invitation_greeting,
      invitation_text: invitation.invitation_text,
      guest_names: guestNames,
    },
    rsvp: rsvp || null,
  } as const;
});
