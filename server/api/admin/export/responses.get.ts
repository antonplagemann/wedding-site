import { stringify } from "csv-stringify/sync";
import { getAllResponses } from "../../../utils/model";
import type { GuestDetail } from "../../../utils/types";

export default defineEventHandler(async () => {
  const responses = getAllResponses();

  // Create CSV header - flatten guest responses into rows
  const headers = [
    "Response ID",
    "Titel",
    "Invite Code",
    "Guest Name",
    "Zusage",
    "Essenswünsche",
    "Anmerkungen",
    "Datenschutz",
    "Created At",
  ];

  // Create CSV rows - one row per guest
  const rows: any[] = [];
  responses.forEach((r) => {
    try {
      const guestDetails: GuestDetail[] = JSON.parse(r.guest_details);
      guestDetails.forEach((guest) => {
        rows.push([
          r.id,
          r.internal_title || "",
          r.invite_code,
          guest.name,
          guest.zusage,
          guest.essenswuensche.join(", "),
          r.anmerkungen || "",
          r.datenschutz ? "Ja" : "Nein",
          r.created_at,
        ]);
      });
    } catch {
      // Skip invalid responses
    }
  });

  // Generate CSV with UTF-8 BOM for Excel
  const csv = stringify([headers, ...rows], {
    bom: true,
    quoted: true,
    delimiter: ";",
  });

  const [today] = new Date().toISOString().split("T");
  const filename = `wedding-responses-${today}.csv`;

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
});
