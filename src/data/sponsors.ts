// Sponsor tiers for Construction Connections.
// Links were cleaned up: the live site had several links pointing at the wrong company.

export type Sponsor = { name: string; url: string; blurb?: string };
export type TierKey = 'platinum' | 'gold' | 'silver';
export type Tier = { title: string; sponsors: Sponsor[] };

export const tiers: Record<TierKey, Tier> = {
  platinum: {
    title: 'Platinum Sponsors',
    sponsors: [
      { name: 'Helix Electric', url: 'https://www.helixelectric.com' },
      {
        name: 'Danis',
        url: 'https://danis.com/',
        blurb:
          'Privately owned construction firm founded in 1916 in Dayton, Ohio, run by the third generation of the founding family. Six offices across Ohio, Indiana, North Carolina and Florida, covering construction management, general construction, design/build and build-to-suit lease-back.',
      },
      {
        name: 'Kokosing',
        url: 'https://www.kokosing.biz/',
        blurb:
          'One of the largest family-owned construction companies in the Midwest and Mid-Atlantic, with work in industrial, transportation, pipelines, water and wastewater, marine and renewable energy.',
      },
      {
        name: 'Whiting-Turner',
        url: 'http://www.whiting-turner.com',
        blurb:
          'Construction management, general contracting, design-build and integrated project delivery across healthcare, higher education, K-12, science and technology, retail, industrial, hospitality and the public sector.',
      },
      { name: 'Walsh', url: 'http://www.walshgroup.com' },
    ],
  },
  gold: {
    title: 'Gold Sponsors',
    sponsors: [
      { name: 'American Structurepoint', url: 'https://www.structurepoint.com/', blurb: 'Nationwide design and engineering firm with about 800 professionals across 11 disciplines.' },
      { name: 'ARCO', url: 'https://arcoconstruction.com/', blurb: 'Design-build contractor with 30+ offices and intern, co-op and entry-level roles.' },
      { name: 'Berkel and Company Contractors', url: 'https://www.berkelandcompany.com/', blurb: 'Pile foundation specialty contractor known for auger pressure grouted piles, sheeting and shoring, and anchors.' },
      { name: 'Bowen Engineering', url: 'https://www.bowenengineering.com/', blurb: 'Self-performing general contractor focused on water, wastewater, energy and industrial projects.' },
      { name: 'CMTA', url: 'https://www.cmta.com/', blurb: 'MEP engineering firm designing energy-efficient, high-performance buildings.' },
      { name: 'Dugan & Meyers', url: 'https://dugan-meyers.com/', blurb: 'Commercial construction company founded in 1935, with offices in Cincinnati, Columbus and Louisville.' },
      { name: 'Garney Construction', url: 'https://www.garney.com/', blurb: 'Water and wastewater infrastructure contractor with over 60 years of experience.' },
      { name: 'Great Lakes Construction', url: 'https://www.greatlakesway.com/', blurb: 'Employee-owned civil construction company based in Cleveland and Cincinnati.' },
      { name: 'JE Dunn Construction', url: 'https://jedunn.com/', blurb: 'General contractor, construction manager and design-build firm with 26 offices in 17 states.' },
      { name: 'Jostin Construction', url: 'https://jostinconstruction.com/', blurb: 'Construction manager and general contractor known for self-performing concrete and carpentry.' },
      { name: 'Lithko Contracting', url: 'https://lithko.com/', blurb: 'One of the largest full-service concrete contractors in the nation.' },
      { name: 'M/I Homes', url: 'https://www.mihomes.com/', blurb: 'Homebuilder with more than 180,000 homes built across 17 markets.' },
      { name: 'Maxwell Construction', url: 'https://maxwellbuilds.com/', blurb: 'Family-owned firm in Greendale, Indiana, since 1988, working across Indiana, Kentucky and Ohio.' },
      { name: 'Merus', url: 'https://www.merus1894.com/', blurb: 'Design-build developer, formerly Al. Neyer, with more than 130 years in real estate.' },
      { name: 'Messer Construction', url: 'https://www.messer.com/', blurb: 'Employee-owned construction manager and general contractor with over 90 years in business.' },
      { name: 'Northpoint Development', url: 'https://www.beyondthecontract.com/', blurb: 'Real estate company developing Class A industrial and multifamily properties.' },
      { name: 'Pepper Construction', url: 'https://www.pepperconstruction.com/', blurb: 'Chicago-based general contractor founded in 1927, with offices across the Midwest.' },
      { name: 'Pirtle Construction', url: 'https://pirtleconstruction.com/', blurb: 'Family-owned Florida builder incorporated in 1968.' },
      { name: 'Power Construction', url: 'https://www.powerconstruction.net/', blurb: 'Chicago-based general contractor founded about 100 years ago.' },
      { name: 'Rudolph Libbe Group', url: 'https://rlgbuilds.com/companies/rudolph-libbe-inc/', blurb: 'Full-service construction and facility solutions provider founded in 1955 in Walbridge, Ohio.' },
      { name: 'Schaefer', url: 'https://schaefer-inc.com/', blurb: 'Structural engineering consultants with offices in Cincinnati, Columbus, Phoenix and Raleigh.' },
      { name: 'Ulliman Schutte', url: 'https://www.ullimanschutte.com/', blurb: 'Design-build contractor specializing in water infrastructure.' },
    ],
  },
  silver: {
    title: 'Silver Sponsors',
    sponsors: [
      { name: 'Advantage Structural Engineers', url: 'https://advantagese.com', blurb: 'Employee-owned structural engineering firm in East Walnut Hills with roughly 15 engineers.' },
      { name: 'Brasfield & Gorrie', url: 'https://www.brasfieldgorrie.com', blurb: 'Privately held construction firm founded in 1964 with 13 offices in eight states.' },
      { name: 'Cincinnati Commercial Contracting', url: 'https://cccontracting.com', blurb: 'Commercial builder focused on design-build, additions, remodels and re-roofing.' },
      { name: 'Duke Energy', url: 'https://www.duke-energy.com/partner-with-us/builders-developers-and-contractors', blurb: 'Partnership resources for builders, developers and contractors.' },
      { name: 'Fischer Homes', url: 'https://www.fischerhomes.com', blurb: 'Midwest and Southeast homebuilder founded in 1980, with over 40,000 homes built.' },
      { name: 'Fishbeck', url: 'https://fishbeck.com', blurb: 'Consulting firm with over 700 staff offering civil, environmental, A/E and construction services.' },
      { name: 'Higley', url: 'https://www.higleybuilds.com', blurb: 'Construction management and general contracting firm with a century of experience.' },
      { name: 'John R. Jurgensen Company', url: 'https://www.jrjnet.com/johnrjurgensen/', blurb: 'Heavy highway contractor in business since 1934.' },
      { name: "O'Rourke", url: 'https://orourkewrecking.com', blurb: 'Commercial and industrial demolition and remediation contractor.' },
      { name: 'Skanska', url: 'https://www.skanska.com/us/en', blurb: 'Global construction and development company with more than 135 years of history.' },
      { name: 'THP', url: 'https://www.thpltd.com', blurb: 'Structural and architectural engineering firm with work at Union Terminal and Music Hall.' },
      { name: 'Total Restoration Solutions', url: 'https://totalrestorationsolutions.com', blurb: 'Restoration, roofing, renovation and repair for the multi-family market.' },
      { name: 'Turner', url: 'https://www.turnerconstruction.com', blurb: 'North American construction services company with over 16,000 employees.' },
      { name: 'Universal Contracting Corporation', url: 'https://www.universal1957.com', blurb: 'CM and general contractor serving the Tri-State area since 1957.' },
    ],
  },
};

export const sponsorCount = Object.values(tiers).reduce((n, t) => n + t.sponsors.length, 0);
