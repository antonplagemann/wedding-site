import { db } from "./db";
import type { Invitation, FormResponse, ContentContribution } from "./types";

// Helper function to convert SQLite boolean (0/1) to JavaScript boolean
function normalizeFormResponse(row: any): FormResponse | undefined {
  if (!row) return undefined;
  return {
    ...row,
    datenschutz: Boolean(row.datenschutz),
  } as FormResponse;
}

function normalizeFormResponses(rows: any[]): FormResponse[] {
  return rows.map(
    (row) =>
      ({
        ...row,
        datenschutz: Boolean(row.datenschutz),
      }) as FormResponse,
  );
}

export function getInvitationByInviteCode(
  invite_code: string,
): Invitation | undefined {
  return db
    .prepare("SELECT * FROM invitations WHERE invite_code = ?")
    .get(invite_code) as Invitation | undefined;
}

export function getRSVPByInviteCode(
  invite_code: string,
): FormResponse | undefined {
  const row = db
    .prepare("SELECT * FROM form_responses WHERE invite_code = ?")
    .get(invite_code);
  return normalizeFormResponse(row);
}

export function getContributionsByInviteCode(
  invite_code: string,
): ContentContribution[] {
  return db
    .prepare("SELECT * FROM content_contributions WHERE invite_code = ?")
    .all(invite_code) as ContentContribution[];
}

export function createRSVP(
  data: Omit<FormResponse, "id" | "created_at" | "updated_at">,
): number {
  const stmt = db.prepare(
    `INSERT INTO form_responses (invite_code, guest_details, anmerkungen, datenschutz) VALUES (?, ?, ?, ?)`,
  );
  const info = stmt.run(
    data.invite_code,
    data.guest_details,
    data.anmerkungen,
    data.datenschutz ? 1 : 0,
  );
  return info.lastInsertRowid as number;
}

export function updateRSVP(
  invite_code: string,
  data: Partial<FormResponse>,
): void {
  const keys = Object.keys(data).filter(
    (k) => k !== "id" && k !== "invite_code",
  );
  if (!keys.length) return;
  const set = keys.map((k) => `${k} = ?`).join(", ");
  const values = keys.map((k) => {
    const value = (data as any)[k];
    // Convert boolean to integer for SQLite
    if (typeof value === "boolean") {
      return value ? 1 : 0;
    }
    return value;
  });
  db.prepare(
    `UPDATE form_responses SET ${set}, updated_at = CURRENT_TIMESTAMP WHERE invite_code = ?`,
  ).run(...values, invite_code);
}

export function createContribution(
  data: Omit<ContentContribution, "id" | "created_at">,
): number {
  const stmt = db.prepare(
    `INSERT INTO content_contributions (invite_code, art_beitrag, dauer, sonstiges) VALUES (?, ?, ?, ?)`,
  );
  const info = stmt.run(
    data.invite_code,
    data.art_beitrag,
    data.dauer,
    data.sonstiges,
  );
  return info.lastInsertRowid as number;
}

// Admin functions
export function getAllInvitations(): Invitation[] {
  return db
    .prepare("SELECT * FROM invitations ORDER BY created_at DESC")
    .all() as Invitation[];
}

export function getAllInvitationsWithResponseStatus(): (Invitation & {
  has_response: boolean;
})[] {
  const rows = db
    .prepare(
      `
      SELECT 
        i.*,
        CASE WHEN fr.id IS NOT NULL THEN 1 ELSE 0 END as has_response
      FROM invitations i
      LEFT JOIN form_responses fr ON i.invite_code = fr.invite_code
      ORDER BY i.created_at DESC
    `,
    )
    .all();
  return rows.map((row: any) => {
    row.has_response = Boolean(row.has_response);
    return row;
  }) as (Invitation & { has_response: boolean })[];
}

export function getInvitationById(id: number): Invitation | undefined {
  return db.prepare("SELECT * FROM invitations WHERE id = ?").get(id) as
    | Invitation
    | undefined;
}

export function createInvitation(
  data: Omit<Invitation, "id" | "created_at" | "updated_at">,
): number {
  const stmt = db.prepare(
    `INSERT INTO invitations (internal_title, invitation_greeting, invitation_text, invite_code, guest_names) VALUES (?, ?, ?, ?, ?)`,
  );
  const info = stmt.run(
    data.internal_title,
    data.invitation_greeting,
    data.invitation_text,
    data.invite_code,
    data.guest_names,
  );
  return info.lastInsertRowid as number;
}

export function updateInvitation(id: number, data: Partial<Invitation>): void {
  const keys = Object.keys(data).filter((k) => k !== "id");
  if (!keys.length) return;
  const set = keys.map((k) => `${k} = ?`).join(", ");
  const values = keys.map((k) => (data as any)[k]);
  db.prepare(
    `UPDATE invitations SET ${set}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
  ).run(...values, id);
}

export function deleteInvitation(id: number): void {
  db.prepare("DELETE FROM invitations WHERE id = ?").run(id);
}

export function getAllResponses(): (FormResponse & {
  internal_title: string | null;
})[] {
  const rows = db
    .prepare(
      `
      SELECT 
        fr.*,
        i.internal_title
      FROM form_responses fr
      LEFT JOIN invitations i ON fr.invite_code = i.invite_code
      ORDER BY fr.created_at DESC
    `,
    )
    .all();
  return normalizeFormResponses(rows) as (FormResponse & {
    internal_title: string | null;
  })[];
}

export function getResponseById(id: number): FormResponse | undefined {
  const row = db.prepare("SELECT * FROM form_responses WHERE id = ?").get(id);
  return normalizeFormResponse(row);
}

export function updateResponse(id: number, data: Partial<FormResponse>): void {
  const keys = Object.keys(data).filter((k) => k !== "id");
  if (!keys.length) return;
  const set = keys.map((k) => `${k} = ?`).join(", ");
  const values = keys.map((k) => {
    const value = (data as any)[k];
    // Convert boolean to integer for SQLite
    if (typeof value === "boolean") {
      return value ? 1 : 0;
    }
    return value;
  });
  db.prepare(
    `UPDATE form_responses SET ${set}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
  ).run(...values, id);
}

export function deleteResponse(id: number): void {
  db.prepare("DELETE FROM form_responses WHERE id = ?").run(id);
}

export function getAllContributions(): (ContentContribution & {
  internal_title: string | null;
})[] {
  return db
    .prepare(
      `
      SELECT 
        cc.*,
        i.internal_title
      FROM content_contributions cc
      LEFT JOIN invitations i ON cc.invite_code = i.invite_code
      ORDER BY cc.created_at DESC
    `,
    )
    .all() as (ContentContribution & {
    internal_title: string | null;
  })[];
}

export function getContributionById(
  id: number,
): ContentContribution | undefined {
  return db
    .prepare("SELECT * FROM content_contributions WHERE id = ?")
    .get(id) as ContentContribution | undefined;
}

export function updateContribution(
  id: number,
  data: Partial<ContentContribution>,
): void {
  const keys = Object.keys(data).filter((k) => k !== "id");
  if (!keys.length) return;
  const set = keys.map((k) => `${k} = ?`).join(", ");
  const values = keys.map((k) => (data as any)[k]);
  db.prepare(`UPDATE content_contributions SET ${set} WHERE id = ?`).run(
    ...values,
    id,
  );
}

export function deleteContribution(id: number): void {
  db.prepare("DELETE FROM content_contributions WHERE id = ?").run(id);
}

export function getStats() {
  const totalInvitations = db
    .prepare("SELECT COUNT(*) as count FROM invitations")
    .get() as { count: number };
  const totalResponses = db
    .prepare("SELECT COUNT(*) as count FROM form_responses")
    .get() as { count: number };
  const totalContributions = db
    .prepare("SELECT COUNT(*) as count FROM content_contributions")
    .get() as { count: number };

  // Count total guests who said yes
  const responses = db
    .prepare("SELECT guest_details FROM form_responses")
    .all() as { guest_details: string }[];

  let yesCount = 0;
  let noCount = 0;
  let maybeCount = 0;

  responses.forEach((response) => {
    try {
      const guests = JSON.parse(response.guest_details);
      guests.forEach((guest: any) => {
        if (guest.zusage === "Ja") yesCount++;
        else if (guest.zusage === "Nein") noCount++;
        else if (guest.zusage === "Sonstige") maybeCount++;
      });
    } catch {
      // Skip invalid JSON
    }
  });

  return {
    totalInvitations: totalInvitations.count,
    totalResponses: totalResponses.count,
    totalContributions: totalContributions.count,
    responseBreakdown: {
      yes: yesCount,
      no: noCount,
      maybe: maybeCount,
    },
  };
}
