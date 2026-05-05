import { getInvitationByInviteCode } from "../../../utils/model";
import { isValidSecretFormat } from "../../../utils";

const config = useRuntimeConfig();

// Static data stored server-side for privacy — configure via environment variables
const phoneNumber = config.contactPhoneNumber;
const email = config.contactEmail;

if (!phoneNumber || !email) {
  throw new Error(
    "CONTACT_PHONE_NUMBER and CONTACT_EMAIL environment variables are required. See .env.example",
  );
}

export const STATIC_DATA = {
  phoneNumber,
  phoneNumberDisplay: phoneNumber.replace(
    /^(\+\d{2})(\d{4})(\d{7})$/,
    "$1 $2 $3",
  ),
  email,
  imageBanner: "banner.jpg",
} as const;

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

  return STATIC_DATA;
});
