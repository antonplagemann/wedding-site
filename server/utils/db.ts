import Database from "better-sqlite3";
import path from "node:path";

const dbPath = path.resolve(process.cwd(), "wedding.sqlite");
export const db = new Database(dbPath);

export function migrate() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS invitations (
      id INTEGER PRIMARY KEY,
      internal_title TEXT NOT NULL,
      invitation_greeting TEXT NOT NULL,
      invitation_text TEXT,
      invite_code TEXT UNIQUE NOT NULL,
      guest_names TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS form_responses (
      id INTEGER PRIMARY KEY,
      invite_code TEXT NOT NULL,
      guest_details TEXT NOT NULL,
      anmerkungen TEXT,
      datenschutz BOOLEAN NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS content_contributions (
      id INTEGER PRIMARY KEY,
      invite_code TEXT NOT NULL,
      art_beitrag TEXT NOT NULL,
      dauer TEXT NOT NULL,
      sonstiges TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

// Call migrate on startup
migrate();
