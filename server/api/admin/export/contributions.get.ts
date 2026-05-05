import { stringify } from "csv-stringify/sync";
import { getAllContributions } from "../../../utils/model";

export default defineEventHandler(async () => {
  const contributions = getAllContributions();

  // Create CSV header
  const headers = [
    "ID",
    "Titel",
    "Invite Code",
    "Art des Beitrags",
    "Dauer",
    "Sonstiges",
    "Created At",
  ];

  // Create CSV rows
  const rows = contributions.map((c) => [
    c.id,
    c.internal_title || "",
    c.invite_code,
    c.art_beitrag,
    c.dauer,
    c.sonstiges || "",
    c.created_at,
  ]);

  // Generate CSV with UTF-8 BOM for Excel
  const csv = stringify([headers, ...rows], {
    bom: true,
    quoted: true,
    delimiter: ";",
  });

  const [today] = new Date().toISOString().split("T");
  const filename = `wedding-contributions-${today}.csv`;

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
});
