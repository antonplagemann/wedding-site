import { getAllInvitationsWithResponseStatus } from "../../../utils/model";

export default defineEventHandler(async () => {
  const invitations = getAllInvitationsWithResponseStatus();
  return {
    invitations,
  } as const;
});
