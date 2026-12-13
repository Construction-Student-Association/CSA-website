// Update this roster each year. Names, emails, LinkedIn URLs, and photo files
// come from the current CSA leadership list. Leave `email`, `linkedin`, or
// `photo` blank to hide that item in the View members panel. A person can
// appear on more than one role. Photo files live in `public/`.

export type OfficerMember = {
  name: string;
  email?: string;
  linkedin?: string;
  photo?: string;
};

// Filenames match the files in `public/`, including the spellings on those files.
const memberPhotos: Record<string, string> = {
  "Paige Huggins": "/Paige Huggins.jpg",
  "Daniel Schlegel": "/Daniel Schlegel.jpg",
  "Drew Hopper": "/Drew Hopper.jpg",
  "Maria Klare": "/Maria Klare.jpg",
  "Abhijeet Deshpande": "/Abhijeet Deshpande.jpg",
  "Joe Basti": "/Joe Basti.jpg",
  "Chris Eden": "/Chris Eden.jpg",
  "Brooke Sunderhaus": "/Brooke Sunderhaus.jpeg",
  "Dom Takacs": "/Dom Takacs.jpg",
  "Elijah Lay": "/Elijah Lay.PNG",
  "Matt Jennings": "/Matt Jennings.jpg",
  "Siddharth Prasad": "/Sid Prasad.jpg",
  "Andrew Weinrich": "/Andrew Weinrich.jpg",
  "Casey Sullivan": "/Casey Sullivan.jpg",
  "Jonah Hutchins": "/Jonah Hutchins.jpg",
  "Juan Cruz Garcia": "/Juan Cruz Garcia.jpg",
  "Logan Mitchell": "/Logan Mitchell.jpeg",
  "Piero Bautista": "/Piero Baustia.jpg",
  "Will Grant": "/Will Grant.jpg",
  "Sasha Chuchkova": "/Sasha Chuchkova.jpg",
  "Sydney Huffman": "/Sydney Huffman.jpg",
  "Nathan Hwodeky": "/Nathan Hwodeky.jpg",
  "Evan Kaiser": "/Evan Kaiser.png",
  "Ryan Turner": "/Ryan Turner.jpg",
  "Will Schmitz": "/Will Schmitz.jpg",
  "Andrew Gorski": "/Andrew Gorski.jpg",
  "Ashley Harper": "/Ashley Harper.jpg",
  "Collin Hetterscheidt": "/Colin Hetterscheidt.jpg",
  "Ian Kowalski": "/Ian Kowalski.jpg",
  "Evan Zido": "/Evan Zido.jpg",
  "Ben O'Bryan": "/Ben O'Bryan.jpg",
  "Krish Patel": "/Krish Patel.jpeg",
  "Blake Krupinski": "/Blake Krupinski.jpeg",
};

function withPhotos(roles: OfficerRole[]): OfficerRole[] {
  return roles.map((role) => ({
    ...role,
    members: role.members.map((member) => ({
      ...member,
      photo: member.photo ?? memberPhotos[member.name],
    })),
  }));
}

export type OfficerRole = {
  role: string;
  description: string;
  members: OfficerMember[];
};

const officerRoles: OfficerRole[] = [
  {
    role: "President",
    description:
      "The President is the executive officer of CSA. They preside over general body and Executive Board meetings, serve as an ex-officio member of every standing committee, and handle inquiries, complaints, and requests that come before the organization.",
    members: [
      {
        name: "Paige Huggins",
        email: "hugginpa@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/paige-huggins-4184602ba/",
      },
    ],
  },
  {
    role: "Vice President",
    description:
      "The Vice President presides over CSA and Executive Board meetings when the President is absent, and carries out other duties assigned by the President.",
    members: [
      {
        name: "Daniel Schlegel",
        email: "schlegdj@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/daniel-schlegel6/",
      },
    ],
  },
  {
    role: "Treasurer",
    description:
      "The Treasurer is responsible for CSA’s fiscal matters. They receive and deposit funds, keep the accounts, follow funding-board rules, and report on the organization’s finances when asked.",
    members: [
      {
        name: "Drew Hopper",
        email: "hopperaj@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/ah0716/",
      },
    ],
  },
  {
    role: "Secretary",
    description:
      "The Secretary keeps membership records and the minutes of CSA and Executive Board meetings, and reports those records at the annual meeting or when the President or Executive Board asks.",
    members: [
      {
        name: "Maria Klare",
        email: "klaremp@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/maria-klare-985839306/",
      },
    ],
  },
  {
    role: "Faculty Advisor",
    description:
      "The Faculty Advisor is CSA’s connection to the department. They attend every executive board meeting, help maintain department relationships, and assist with expense approvals so the board can put its plans into action.",
    members: [
      {
        name: "Abhijeet Deshpande",
      },
    ],
  },
];

const committeeChairRoles: OfficerRole[] = [
  {
    role: "CCC President",
    description:
      "The CCC President decides which competitions UC will enter each year and builds the teams that will represent the university. They look at what each applicant brings to the team, select participants for each competition, and coordinate activities, schedules, and travel.",
    members: [
      {
        name: "Joe Basti",
        email: "bastijr@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/joe-basti/",
      },
    ],
  },
  {
    role: "CCC Treasurer",
    description:
      "A competition trip comes with plenty of expenses before the team even arrives. The Construction Competitions Club (CCC) Treasurer manages the competition budget, tracks spending, and allocates funds for hotels, travel, and meals.",
    members: [
      {
        name: "Chris Eden",
        email: "edencl@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/chris-eden-ba0aa732b/",
      },
    ],
  },
  {
    role: "SOC Gala",
    description:
      "The committee partners with the Spirit of Construction (SOC) to plan the silent auction and run it on the night, stays in touch with SOC throughout the process, and helps with additional volunteer opportunities. Our partnership with SOC is vital because it allows CSA to provide scholarships to active members.",
    members: [
      {
        name: "Brooke Sunderhaus",
        email: "sunderbk@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/brooke-sunderhaus/",
      },
      {
        name: "Dom Takacs",
        email: "takacsda@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/dominik-takacs-49b5a732b/",
      },
      {
        name: "Elijah Lay",
        email: "layel@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/elijah-lay-58bb96390/",
      },
      {
        name: "Matt Jennings",
        email: "jenninmw@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/matthew-jennings-aa8a49249/",
      },
      {
        name: "Siddharth Prasad",
        email: "prasads5@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/siddharth-prasad-144513300/",
      },
    ],
  },
  {
    role: "Construction Connections",
    description:
      "Seven minutes goes fast when you’re sitting across from a company you’d love to work for. Twice a year, the Construction Connections Team gives students that opportunity through networking and seven-minute interviews. The team books the space, recruits companies, coordinates student sign-ups, schedules interviews, and handles food for CSA’s biggest events of the year.",
    members: [
      {
        name: "Andrew Weinrich",
        email: "weinriaf@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/andrew-weinrich1/",
      },
      {
        name: "Casey Sullivan",
        email: "sulli2cy@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/casey-sullivan-787649348/",
      },
      {
        name: "Jonah Hutchins",
        email: "hutchjp@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/jonah-hutchins-877124290/",
      },
      {
        name: "Juan Cruz Garcia",
        email: "cruzgajh@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/juan-cruz-garcia-838b31315/",
      },
      {
        name: "Logan Mitchell",
        email: "mitchlg@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/logan-mitchell-17b871262/",
      },
      {
        name: "Piero Bautista",
        email: "bautisph@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/piero-bautista-a3775128a/",
      },
      {
        name: "Will Grant",
        email: "grantwd@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/will-grant-692190257/",
      },
    ],
  },
  {
    role: "SWIC",
    description:
      "From meeting women already working in construction to making bouquets with classmates, SWIC gives women in construction at UC more ways to get to know each other. The SWIC Chair plans and runs those events and keeps in touch with the National Association of Women in Construction (NAWIC).",
    members: [
      {
        name: "Sasha Chuchkova",
        email: "chuchkaa@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/aleksandra-chuchkova/",
      },
      {
        name: "Sydney Huffman",
        email: "huffmasf@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/sydney-huffman-3b5841390/",
      },
    ],
  },
  {
    role: "Industry Outreach",
    description:
      "The Industry Outreach Chair helps prospective students see where a career in construction could take them. They plan and promote events, serve as CSA’s main contact for partner organizations, and get out into the community through opportunities like ABC classroom visits and Junior Achievement programs.",
    members: [
      {
        name: "Elijah Lay",
        email: "layel@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/elijah-lay-58bb96390/",
      },
      {
        name: "Nathan Hwodeky",
        email: "hwodeknm@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/nathan-hwodeky-1a6886383/",
      },
    ],
  },
  {
    role: "Community Outreach",
    description:
      "The Community Outreach Officer gets CSA members out into the community to do some hands-on good. They organize volunteer events, coordinate with students and partners like PWC and Habitat for Humanity, and make sure members have enough opportunities to earn 15 service hours through CSA.",
    members: [
      {
        name: "Evan Kaiser",
        email: "kaiserev@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/evan-kaiser2028/",
      },
      {
        name: "Ryan Turner",
        email: "turne2rn@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/ryan-turner-984a7a290/",
      },
      {
        name: "Will Schmitz",
        email: "schmitwl@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/will-schmitz/",
      },
    ],
  },
  {
    role: "CANstruction",
    description:
      "How much can you build with canned goods? The CANstruction Officer takes that question from sketch to build day at Cincinnati’s CANstruction fundraiser. They develop the design, buy the cans, and organize the crew that puts it all together. After the event, every can is donated.",
    members: [
      {
        name: "Andrew Gorski",
        email: "gorskiar@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/andrew-gorski-83863234a/",
      },
      {
        name: "Ashley Harper",
        email: "harperah@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/ashley-dawn-harper/",
      },
    ],
  },
  {
    role: "Social Events",
    description:
      "Tailgates, trivia nights, and a chance to catch up with the people you usually only see in class. The Social Events Chair plans and runs CSA’s social events, giving members a place to meet new people and spend time together outside the classroom.",
    members: [
      {
        name: "Collin Hetterscheidt",
        email: "hettercp@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/colin-hetterscheidt-ucceas/",
      },
      {
        name: "Dom Takacs",
        email: "takacsda@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/dominik-takacs-49b5a732b/",
      },
      {
        name: "Ian Kowalski",
        email: "kowalsip@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/ian-kowalski-31312a2b8/",
      },
    ],
  },
  {
    role: "First-Year Mentorship Program",
    description:
      "A job site has a lot of moving parts, especially when you’re still figuring out who does what. The First-Year Mentorship Program Officer leads activities that help new students understand job-site roles and how crews work together. They organize groups, coordinate group leaders, and keep everyone in the loop.",
    members: [
      {
        name: "Joe Basti",
        email: "bastijr@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/joe-basti/",
      },
    ],
  },
  {
    role: "NAHB",
    description:
      "The NAHB Officer leads UC’s production build team as it prepares for the National Association of Home Builders’ national competition each February. Additionally they keep CSA connected with local residential contractors and industry organizations.",
    members: [
      {
        name: "Evan Zido",
        email: "zidoej@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/evan-zido-409616334/",
      },
    ],
  },
  {
    role: "New-B Competition",
    description:
      "Everyone starts somewhere, and CSA’s New-Builders Competition gives freshmen and students new to construction a place to try competing. The New-B Committee coordinates with participating colleges, arranges the facilities, and runs competition day with the support of three company sponsors.",
    members: [
      {
        name: "Andrew Weinrich",
        email: "weinriaf@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/andrew-weinrich1/",
      },
      {
        name: "Ben O'Bryan",
        email: "obryanbc@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/benjamin-o-bryan-b6b4832a0/",
      },
      {
        name: "Krish Patel",
        email: "patel8ki@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/krishpatelohio/",
      },
    ],
  },
  {
    role: "Alumni Softball Classic",
    description:
      "The Alumni Softball Classic gives CSA members and company representatives a chance to talk between innings. The committee plans and runs the annual game, one of CSA’s newer events, and the money raised helps support student events throughout the semester.",
    members: [
      {
        name: "Blake Krupinski",
        email: "krupinbr@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/blake-krupinski/",
      },
      {
        name: "Matt Jennings",
        email: "jenninmw@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/matthew-jennings-aa8a49249/",
      },
      {
        name: "Will Schmitz",
        email: "schmitwl@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/will-schmitz/",
      },
    ],
  },
  {
    role: "Scholarships",
    description: "The Scholarships chair helps with CSA scholarship work.",
    members: [
      {
        name: "Ian Kowalski",
        email: "kowalsip@mail.uc.edu",
        linkedin: "https://www.linkedin.com/in/ian-kowalski-31312a2b8/",
      },
    ],
  },
];

export const officers = withPhotos(officerRoles);
export const committeeChairs = withPhotos(committeeChairRoles);
