import { getInvitationById, deleteInvitation } from "../../../utils/model";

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

  deleteInvitation(id);

  return { success: true };
});
