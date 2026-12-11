// Add events here and they show up on the calendar pages.
// The old site's calendar had no upcoming events, so this starts empty.
//
// Shape:
//   { date: '2026-10-15', title: 'General body meeting', time: '6:00 pm', place: 'Braunstein 301' }

export type CalendarEvent = {
  date: string;
  title: string;
  time?: string;
  place?: string;
};

export const events: CalendarEvent[] = [];
