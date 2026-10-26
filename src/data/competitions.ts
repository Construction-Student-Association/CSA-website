// Dates below were copied from the live site and are from the 2022–23 season. Update them each year.
// `season` is the rough time of year, shown on the home page timeline. Keep the list in season order.

export type Competition = {
  slug: string;
  name: string;
  short: string;
  track: string;
  season: string;
  when: string;
  where: string;
  summary: string;
};

export const competitions: Competition[] = [
  {
    slug: 'asc',
    name: 'ASC Chicago',
    short: 'ASC',
    track: 'Commercial & Preconstruction',
    season: 'October',
    when: 'October 19–22, 2022',
    where: 'Chicago',
    summary:
      'Teams receive an RFP and have 18 hours to produce a full project proposal, including a schedule, an estimate and a presentation.',
  },
  {
    slug: 'nahb',
    name: 'NAHB',
    short: 'NAHB',
    track: 'Residential',
    season: 'Late January',
    when: 'January 30 – February 2, 2023',
    where: 'Las Vegas',
    summary:
      'Teams plan, estimate and schedule a full residential development, including a marketing plan, green construction initiatives, and architectural designs for houses, amenities and entrance monuments. The project runs a full semester.',
  },
  {
    slug: 'new-builders',
    name: 'New Builders',
    short: 'New Builders',
    track: 'Residential, Commercial, Heavy Civil',
    season: 'February',
    when: 'February 2023',
    where: 'University of Cincinnati campus',
    summary:
      'Aimed at first- to third-year students, this is the on-ramp to construction competitions. Teams submit a written proposal and present it to industry professionals in each track.',
  },
  {
    slug: 'oca',
    name: 'OCA',
    short: 'OCA',
    track: 'Heavy Highway',
    season: 'February',
    when: 'February 2023',
    where: 'Columbus',
    summary:
      'A follow-up to the ASC Heavy Highway team’s competition. In a one-day, 12-hour event, teams route, schedule, estimate and plan a project, then present to a panel of judges.',
  },
  {
    slug: 'abc-national',
    name: 'ABC National',
    short: 'ABC National',
    track: 'Commercial',
    season: 'March',
    when: 'March 14–17, 2023',
    where: 'San Antonio',
    summary:
      'Teams spend a month scheduling, estimating, planning and building a 4D model of a high-priority project. On site they receive an addendum that significantly changes the project and have 12 hours to revise their work before presenting to a panel of industry leaders.',
  },
];
