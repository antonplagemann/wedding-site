import { stringify } from "csv-stringify/sync";
import { getAllInvitations } from "../../../utils/model";

export default defineEventHandler(async (event) => {
  const invitations = getAllInvitations();

  // Create CSV header
  const headers = [
    "ID",
    "Titel",
    "Anrede",
    "Guest Names",
    "Invitation Text",
    "Invite Code",
    "Invite Link",
    "Created At",
  ];

  // Create CSV rows
  const url = getRequestURL(event);
  const rows = invitations.map((inv) => {
    const guestNames = JSON.parse(inv.guest_names);
    return [
      inv.id,
      inv.internal_title,
      inv.invitation_greeting,
      guestNames.join(", "),
      inv.invitation_text || "",
      inv.invite_code,
      `${url.origin}/invitation/${inv.invite_code}`,
      inv.created_at,
    ];
  });

  // Generate CSV with UTF-8 BOM for Excel
  const csv = stringify([headers, ...rows], {
    bom: true,
    quoted: true,
    delimiter: ";",
  });

  const [today] = new Date().toISOString().split("T");
  const filename = `wedding-invitations-${today}.csv`;

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
});
