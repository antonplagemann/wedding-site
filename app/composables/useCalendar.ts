import { weddingConfig } from "~/wedding.config";

const cfg = weddingConfig;

const getEventDescription = (
  websiteUrl: string,
  format: "plain" | "html" | "encoded",
) => {
  const plain = `Wir freuen uns, euch zu unserer Hochzeit einzuladen!

Anfahrt:
• Mit dem Auto: Parkmöglichkeit in der Nähe (${cfg.parking.walkingTime} Fußweg): ${cfg.parking.name}, ${cfg.parking.address}

• Mit dem Zug: Der ${cfg.transit.stops[0]?.name} ist nur ${cfg.transit.stops[0]?.walkingTime} zu Fuß vom ${cfg.venue.name} entfernt.

Aktuelle Informationen findet ihr auf unserer Website: ${websiteUrl}`;

  const html = `Wir freuen uns, euch zu unserer Hochzeit einzuladen!<br /><br />Anfahrt:<br />• Mit dem Auto: Parkmöglichkeit in der Nähe (${cfg.parking.walkingTime} Fußweg): ${cfg.parking.name}, ${cfg.parking.address}<br />• Mit dem Zug: Der ${cfg.transit.stops[0]?.name} ist nur ${cfg.transit.stops[0]?.walkingTime} zu Fuß vom ${cfg.venue.name} entfernt.<br /><br />Aktuelle Informationen findet ihr auf unserer Website: ${websiteUrl}`;

  const encoded = encodeURIComponent(plain);

  if (format === "html") return html;
  if (format === "encoded") return encoded;
  return plain;
};

export function useCalendar() {
  const eventDetails = {
    title: `Hochzeit ${cfg.couple.names}`,
    startDate: cfg.event.startDate,
    endDate: cfg.event.endDate,
    startDateISO: cfg.event.startDateISO,
    endDateISO: cfg.event.endDateISO,
    location: cfg.venue.locationFull,
    timezone: cfg.event.timezone,
  };

  const generateGoogleCalendarUrl = () => {
    const websiteUrl = globalThis.location?.origin || "";
    const description = getEventDescription(websiteUrl, "encoded");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventDetails.title)}&dates=${eventDetails.startDate}/${eventDetails.endDate}&ctz=${eventDetails.timezone}&details=${description}&location=${encodeURIComponent(eventDetails.location)}&sf=true&output=xml`;
  };

  const generateOffice365Url = () => {
    const websiteUrl = globalThis.location?.origin || "";
    const description = getEventDescription(websiteUrl, "html");
    return `https://outlook.office.com/calendar/action/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&startdt=${eventDetails.startDateISO}&enddt=${eventDetails.endDateISO}&subject=${encodeURIComponent(eventDetails.title)}&location=${encodeURIComponent(eventDetails.location)}&body=${encodeURIComponent(description)}&allday=false`;
  };

  const generateOutlookUrl = () => {
    const websiteUrl = globalThis.location?.origin || "";
    const description = getEventDescription(websiteUrl, "html");
    return `https://outlook.live.com/calendar/action/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&startdt=${eventDetails.startDateISO}&enddt=${eventDetails.endDateISO}&subject=${encodeURIComponent(eventDetails.title)}&location=${encodeURIComponent(eventDetails.location)}&body=${encodeURIComponent(description)}&allday=false`;
  };

  const generateICSFile = () => {
    const websiteUrl = globalThis.location?.origin || "";
    const description = getEventDescription(websiteUrl, "plain")
      .replace(/\n/g, String.raw`\n`)
      .replace(/,/g, String.raw`\,`);
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Hochzeit ${cfg.couple.names}//DE
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VTIMEZONE
TZID:Europe/Berlin
BEGIN:STANDARD
DTSTART:20241027T030000
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
TZNAME:CET
END:STANDARD
BEGIN:DAYLIGHT
DTSTART:20260330T020000
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
TZNAME:CEST
END:DAYLIGHT
END:VTIMEZONE
BEGIN:VEVENT
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z
UID:${Date.now()}@${cfg.couple.domain}
DTSTART;TZID=Europe/Berlin:${eventDetails.startDate}
DTEND;TZID=Europe/Berlin:${eventDetails.endDate}
SUMMARY:${eventDetails.title}
DESCRIPTION:${description}
LOCATION:${eventDetails.location.replace(/,/g, String.raw`\,`)}
URL:${websiteUrl}
STATUS:CONFIRMED
SEQUENCE:0
BEGIN:VALARM
TRIGGER:-P7D
ACTION:DISPLAY
DESCRIPTION:Reminder: Hochzeit in 7 Tagen
END:VALARM
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Hochzeit-${cfg.couple.names.replace(/\s+/g, "-")}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return {
    generateGoogleCalendarUrl,
    generateOffice365Url,
    generateOutlookUrl,
    generateICSFile,
  };
}
