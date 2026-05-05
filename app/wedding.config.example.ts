// =============================================================================
// Wedding Configuration — Example File
// =============================================================================
// Copy this file to wedding.config.ts and fill in your own details:
//
//   cp app/wedding.config.example.ts app/wedding.config.ts
//
// wedding.config.ts is listed in .gitignore and will never be committed.
// This example file is committed as a reference and template.
// =============================================================================

export const weddingConfig = {
  // ---------------------------------------------------------------------------
  // Couple
  // ---------------------------------------------------------------------------
  couple: {
    /** Names as displayed in the banner signature */
    names: "Jane & John",
    /** Names used in legal/GDPR consent text */
    namesLegal: "Jane and John",
    /** Domain used for calendar UID generation (no protocol) */
    domain: "example-wedding.com",
  },

  // ---------------------------------------------------------------------------
  // Event
  // ---------------------------------------------------------------------------
  event: {
    /** Display date shown to guests */
    dateDisplay: "1. Januar 2025",
    /** Calendar start in ICS/Google format: YYYYMMDDTHHmmss */
    startDate: "20250101T160000",
    /** Calendar end in ICS/Google format */
    endDate: "20250102T000000",
    /** ISO 8601 start for Outlook */
    startDateISO: "2025-01-01T15:00:00Z",
    /** ISO 8601 end for Outlook */
    endDateISO: "2025-01-01T23:00:00Z",
    /** IANA timezone */
    timezone: "Europe/Berlin",
  },

  // ---------------------------------------------------------------------------
  // Venue
  // ---------------------------------------------------------------------------
  venue: {
    name: "Meine Hochzeitslocation",
    address: "Musterstraße 1, 12345 Musterstadt",
    /** Full address for calendar location field */
    locationFull: "Musterstraße 1, 12345 Musterstadt, Germany",
    googleMapsUrl: "https://maps.app.goo.gl/REPLACE_WITH_YOUR_LINK",
    appleMapsUrl: "https://maps.apple.com/place?place-id=REPLACE_WITH_YOUR_ID",
  },

  // ---------------------------------------------------------------------------
  // Parking
  // ---------------------------------------------------------------------------
  parking: {
    /** Short description of why you can't drive directly to the venue */
    carDescription:
      "Die Location liegt zentral und kann nicht direkt mit dem Auto angefahren werden.",
    name: "Parkhaus Musterstadt",
    address: "Parkstraße 1, 12345 Musterstadt",
    walkingTime: "5 Minuten",
    googleMapsUrl: "https://maps.app.goo.gl/REPLACE_WITH_YOUR_LINK",
    appleMapsUrl: "https://maps.apple.com/place?place-id=REPLACE_WITH_YOUR_ID",
    /** External link for additional parking info — set to "" to hide the button */
    overviewUrl: "",
  },

  // ---------------------------------------------------------------------------
  // Public Transit
  // ---------------------------------------------------------------------------
  transit: {
    /** Description of how to reach the venue by train */
    description:
      "Die Location ist bequem mit öffentlichen Verkehrsmitteln erreichbar:",
    stops: [
      { name: "Hauptbahnhof Musterstadt", walkingTime: "10 Minuten" },
      { name: "Haltestelle Marktplatz", walkingTime: "5 Minuten" },
    ],
    deutscheBahnUrl: "https://www.bahn.de/buchung/start",
    /** Set to "" to hide the VVS button */
    vvsUrl: "",
  },

  // ---------------------------------------------------------------------------
  // Timeline
  // ---------------------------------------------------------------------------
  timeline: [
    {
      time: "16:00 Uhr",
      title: "Ankunft",
      description: "Entspanntes Ankommen.",
      icon: "i-lucide-door-open",
    },
    {
      time: "16:30 Uhr",
      title: "Freie Trauung",
      description: "Beginn der Zeremonie mit anschließendem Sektempfang.",
      icon: "i-lucide-heart",
    },
    {
      time: "18:30 Uhr",
      title: "Abendessen",
      description: "Leckeres Essen und einzelne Programmpunkte zwischendurch.",
      icon: "i-lucide-utensils",
    },
    {
      time: "24:00 Uhr",
      title: "Ende",
      description: "Abschluss der Feier und Aufbruch nach Hause.",
      icon: "i-lucide-moon",
    },
  ],

  // ---------------------------------------------------------------------------
  // RSVP
  // ---------------------------------------------------------------------------
  rsvp: {
    /** Deadline displayed to guests */
    deadline: "01.01.2025",
  },

  // ---------------------------------------------------------------------------
  // Images
  // ---------------------------------------------------------------------------
  images: {
    /** Banner image filename in /public (see public/IMAGES.md) */
    banner: "banner.jpg",
  },
} as const;

export type WeddingConfig = typeof weddingConfig;
