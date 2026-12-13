// Site-wide facts. Edit here and every page updates.

export const site = {
  name: "Construction Student Association",
  short: "UC CSA",
  tagline: "Building Future Builders",
  org: "UC's Construction Student Association",
  office: ["Rhodes Hall, Room 445", "University of Cincinnati"],
  meetingTimes: "6–7pm Thursdays",
  email: "csa.cincinnati@gmail.com",
  connectionsEmail: "ConstructionConnectionsEvent@gmail.com",
  donateUrl:
    "https://giveto.uc.edu/give?appeal=07690458-068e-409d-90ea-ff2e605b6a11",
  // Construction Connections login lives on the old WordPress site (accounts are not rebuilt here).
  connectionsLoginUrl: "http://www.ucconstructionstudentassociation.com/login",
};

export type NavLink = { label: string; href: string };
export type NavGroup =
  | NavLink
  | { label: string; href?: string; children: NavLink[] };

// The navbar menu. Items with `children` become dropdowns (and grouped lists in the phone menu).
export const navGroups: NavGroup[] = [
  { label: 'About', href: '/about' },
  { label: 'Officers', href: '/officers' },
  { label: 'Committees', href: '/committees' },
  {
    label: 'Construction Connections',
    href: '/construction-connections',
    children: [
      { label: 'Registration', href: '/construction-connections' },
      { label: 'Sponsors', href: '/construction-connections/sponsors' },
    ],
  },
];
