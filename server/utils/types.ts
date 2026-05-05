export interface Invitation {
  id: number;
  internal_title: string;
  invitation_greeting: string;
  invitation_text: string;
  invite_code: string;
  guest_names: string; // JSON array of strings
  created_at: string;
  updated_at: string;
}

export interface GuestDetail {
  name: string;
  zusage: "Ja" | "Nein" | "Sonstige";
  essenswuensche: string[]; // Array of dietary restrictions
}

export interface FormResponse {
  id: number;
  invite_code: string;
  guest_details: string; // JSON array of GuestDetail objects
  anmerkungen: string;
  datenschutz: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContentContribution {
  id: number;
  invite_code: string;
  art_beitrag: string;
  dauer: string;
  sonstiges: string;
  created_at: string;
}
