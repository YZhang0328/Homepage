import { archivedStoriesByDesk } from "./newsArchive";
import { refreshedDesks } from "./newsRefresh";

export type DeskId = "finance" | "ai" | "markets";

export interface SourceAnchor {
  label: string;
  url: string;
}

export interface PublishingPacket {
  audience: string;
  briefing: string;
  targetKeyword: string;
  tone: string;
  targetWordCount: number;
  backlinkPath: string;
  publicationTargets: string[];
  sourceAnchors: SourceAnchor[];
  keyPoints: string[];
}

export interface FeaturePanelData {
  label: string;
  title: string;
  summary: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

export interface NewsStory {
  slug: string;
  kicker: string;
  date: string;
  headline: string;
  dek: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  imageCredit?: string;
  paragraphs: string[];
  modelView: string;
  bottomLine: string;
  packet: PublishingPacket;
}

export interface NewsDesk {
  id: DeskId;
  label: string;
  intro: string;
  feature: FeaturePanelData;
  stories: NewsStory[];
}

export interface EventListing {
  title: string;
  date: string;
  venue: string;
  price: string;
  description: string;
  link: string;
  source: string;
  type: string;
}

export const eventsSectionLabel = "AI & Energy market & Finance Events";
export const eventsSectionDescription =
  "Upcoming gatherings covering energy markets, applied AI, financial infrastructure and quantitative research, in London and other relevant international markets.";

const monthNames = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

function monthNameToIndex(monthName: string) {
  return monthNames.indexOf(monthName.toLowerCase());
}

function createDateAtLocalNoon(year: number, monthIndex: number, day: number) {
  return new Date(year, monthIndex, day, 12, 0, 0, 0);
}

function endOfMonthAtLocalNoon(year: number, monthIndex: number) {
  return new Date(year, monthIndex + 1, 0, 12, 0, 0, 0);
}

function parseEventEndDate(dateLabel: string) {
  const singleDayMatch = dateLabel.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (singleDayMatch) {
    const monthIndex = monthNameToIndex(singleDayMatch[1]);
    if (monthIndex >= 0) {
      return createDateAtLocalNoon(
        Number(singleDayMatch[3]),
        monthIndex,
        Number(singleDayMatch[2])
      );
    }
  }

  const rangeMatch = dateLabel.match(
    /^([A-Za-z]+)\s+(\d{1,2})-(\d{1,2}),\s*(\d{4})$/
  );
  if (rangeMatch) {
    const monthIndex = monthNameToIndex(rangeMatch[1]);
    if (monthIndex >= 0) {
      return createDateAtLocalNoon(
        Number(rangeMatch[4]),
        monthIndex,
        Number(rangeMatch[3])
      );
    }
  }

  const crossMonthRangeMatch = dateLabel.match(
    /^[A-Za-z]+\s+\d{1,2}-([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/
  );
  if (crossMonthRangeMatch) {
    const monthIndex = monthNameToIndex(crossMonthRangeMatch[1]);
    if (monthIndex >= 0) {
      return createDateAtLocalNoon(
        Number(crossMonthRangeMatch[3]),
        monthIndex,
        Number(crossMonthRangeMatch[2])
      );
    }
  }

  const monthOnlyMatch = dateLabel.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthOnlyMatch) {
    const monthIndex = monthNameToIndex(monthOnlyMatch[1]);
    if (monthIndex >= 0) {
      return endOfMonthAtLocalNoon(Number(monthOnlyMatch[2]), monthIndex);
    }
  }

  const parsed = Date.parse(dateLabel);
  return Number.isNaN(parsed) ? undefined : new Date(parsed);
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function slugifyEventTitle(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isEventActive(event: EventListing, referenceDate = new Date()) {
  const eventEndDate = parseEventEndDate(event.date);

  if (!eventEndDate) {
    return true;
  }

  return startOfDay(eventEndDate) >= startOfDay(referenceDate);
}

export function getActiveAiFinanceEvents(referenceDate = new Date()) {
  return aiFinanceEvents.filter((event) => isEventActive(event, referenceDate));
}

export function findActiveEventBySlug(
  eventSlug: string,
  referenceDate = new Date()
) {
  return getActiveAiFinanceEvents(referenceDate).find(
    (event) => slugifyEventTitle(event.title) === eventSlug
  );
}

//  Events 

export const aiFinanceEvents: EventListing[] = [
  {
    title: "International Energy Week Webinar: The New Geography of Energy Security",
    date: "January 27, 2027",
    venue: "Online",
    price: "Free",
    description:
      "A free lunchtime webinar on which regions will win the race for energy sovereignty, as supply chains, infrastructure, and political choices reshape energy security. Speakers include analysts from the Oxford Institute for Energy Studies, RUSI, and Rice University's Baker Institute.",
    link: "https://www.energyinst.org/whats-on/search/events-and-training?meta_eventId=IEWEEP3",
    source: "Energy Institute",
    type: "Energy Security & Markets",
  },
  {
    title: "Solar & Storage Finance Summit Europe 2027",
    date: "February 2-3, 2027",
    venue: "The Tower Hotel, London",
    price: "Paid",
    description:
      "A two-day meeting of European solar and storage developers, investors, and lenders on how falling capture rates and rising curtailment are pushing hybrid assets and revenue protection to the centre of project finance. Backed by an insight report on capital allocation across Germany, Spain, Italy, Ireland, and CEE.",
    link: "https://financeeurope.solarenergyevents.com/",
    source: "Solar Media",
    type: "Power Markets & Project Finance",
  },
  {
    title: "TechEx Global 2027: AI & Big Data Expo and Data Centre Expo",
    date: "February 3-4, 2027",
    venue: "Olympia London",
    price: "Registration",
    description:
      "Eight co-located enterprise-technology events under one ticket, including AI & Big Data Expo Global and the Data Centre Expo. Sessions cover agentic AI, AI governance, data infrastructure, and the power and cooling constraints behind AI workloads; complimentary passes are offered to eligible senior professionals subject to sponsor-meeting requirements.",
    link: "https://techexevent.com/global/",
    source: "TechEx Global",
    type: "Enterprise AI & Data Infrastructure",
  },
  {
    title: "Energy Storage Summit 2027",
    date: "February 22-24, 2027",
    venue: "InterContinental London - The O2",
    price: "Paid",
    description:
      "Europe's flagship storage meeting for developers, IPPs, investors, utilities, and manufacturers, with Transact, Markets, and Deliver streams on revenue stacking, connection queues, and financing. A complimentary public-sector pass is available subject to approval; the Developer & Investor pass is listed at £999 + VAT.",
    link: "https://storagesummit.solarenergyevents.com/",
    source: "Solar Media",
    type: "Power Markets & Storage Investment",
  },
  {
    title: "Tech Show London 2027: Big Data & AI World and Data Centre World",
    date: "March 10-11, 2027",
    venue: "ExCeL London",
    price: "Free",
    description:
      "Five co-located technology expos on one ticket, including Big Data & AI World and Data Centre World, covering data governance, enterprise AI, and the power and cooling demands of AI infrastructure. Free entry is reserved for buyers and consumers of technology solutions.",
    link: "https://www.techshowlondon.co.uk/",
    source: "Tech Show London / Closer Still Media",
    type: "Enterprise AI & Data Infrastructure",
  },
  {
    title: "International Energy Week 2027",
    date: "March 23-25, 2027",
    venue: "Park Plaza Westminster Bridge, London",
    price: "Paid",
    description:
      "The Energy Institute's flagship conference on meeting growing energy demand while delivering security, affordability, and decarbonisation. It draws senior executives, investors, policymakers, and four government ministers.",
    link: "https://www.ieweek.co.uk/",
    source: "Energy Institute",
    type: "Energy Markets & Policy",
  },
  {
    title: "Innovation Zero World 2027",
    date: "April 27-28, 2027",
    venue: "Olympia London",
    price: "Registration",
    description:
      "The UK's flagship electrification and net-zero deployment congress, now in its fifth edition. The 2027 themes are collaboration and deployment, future energy systems, building resilience, and scaling innovation, with buyers, investors, developers, and policymakers in the same room.",
    link: "https://www.innovationzero.com/world-congress",
    source: "Innovation Zero",
    type: "Energy Transition & Electrification",
  },
  {
    title: "CETA Summit & Exhibition 2027",
    date: "April 28-29, 2027",
    venue: "KLCC, Kuala Lumpur, Malaysia",
    price: "Paid",
    description:
      "ASEAN's energy-transition summit, covering bankable renewables supply to 2030, the ASEAN Power Grid, project finance, and a new DC Power Exchange feature zone on how data centres secure power. Regional ministers, utilities, and investors set out their 2027 priorities; exhibition entry has a separate visitor registration.",
    link: "https://ceta.asia/summit-2027/",
    source: "CETA",
    type: "Asian Energy Markets & Investment",
  },
  {
    title: "AI in Business Conference London 2027",
    date: "May 20, 2027",
    venue: "London",
    price: "Paid",
    description:
      "A one-day enterprise AI conference on moving from experimentation to measurable business impact, with keynotes and case studies on scaling AI, redesigning workflows, and embedding agents in core operations. Co-located with the Digital Transformation Conference; the 2027 speaker line-up is due in January and February.",
    link: "https://www.aibusinessconference.co.uk/",
    source: "Roar Media",
    type: "Enterprise AI Conference",
  },
  {
    title: "Utility Week Live 2027",
    date: "May 25-26, 2027",
    venue: "NEC, Birmingham",
    price: "Free",
    description:
      "The UK utilities sector's annual gathering, with 280+ speakers across eight free stages. Seven zones, including Digital (data, digital twins, and AI) and Flexibility and Storage, plus a keynote stage with industry CEOs and regulators on RIIO-3 and AMP8.",
    link: "https://www.utilityweeklive.co.uk/",
    source: "Utility Week",
    type: "Utilities & Energy Markets",
  },
  {
    title: "London Tech Week 2027",
    date: "June 7-9, 2027",
    venue: "Olympia London",
    price: "Registration",
    description:
      "London's largest annual technology gathering, with a limited allocation of free general-access passes before standard rates apply. The Transformation Stage dedicates its second day to financial services, and the AI Arena's third-day morning covers infrastructure, data centres, and energy; the organisers of AI in Finance and AI in Critical Infrastructure point to these sessions while 2027 dates for those events are pending.",
    link: "https://londontechweek.com/",
    source: "London Tech Week / Informa",
    type: "AI & Technology Conference",
  },
  {
    title: "The AI Summit London 2027",
    date: "June 9-10, 2027",
    venue: "Tobacco Dock, London",
    price: "Registration",
    description:
      "A commercial-AI conference with ten content stages and 300+ speakers from enterprises, banks, and government. Tickets for the 2027 edition launch in January; interest can be registered now.",
    link: "https://london.theaisummit.com/",
    source: "The AI Summit / LTW365",
    type: "Enterprise AI Conference",
  },
  {
    title: "Future of Utilities Summit 2027",
    date: "June 16-17, 2027",
    venue: "QEII Centre, London",
    price: "Paid",
    description:
      "The UK's main utilities conference, gathering energy and water suppliers, networks, regulators, and government departments. The 2027 speaker list includes E.ON UK, United Utilities, and Energy Systems Catapult leaders.",
    link: "https://futureofutilities.com/events/summit/",
    source: "Future of Utilities",
    type: "Utilities & Energy Markets",
  },
  {
    title: "Risk Live Europe 2027",
    date: "June 23-24, 2027",
    venue: "InterContinental London - The O2",
    price: "Paid",
    description:
      "Risk.net's flagship gathering for bank and buy-side risk leaders across market, credit, model, and investment risk, plus technology and data. It is part of the Risk & Markets Show London; registration of interest is open.",
    link: "https://europe.risklive.net/",
    source: "Risk.net",
    type: "Quant & Risk Management",
  },
  {
    title: "Fintech Week London 2027",
    date: "September 20-24, 2027",
    venue: "Across London (Summit: September 21-22)",
    price: "Paid",
    description:
      "A five-day fintech festival built around a two-day Summit for 1,000+ attendees, with fringe events across the city. The 2027 theme covers quantum, agentic AI, real-time payments, tokenisation, and tighter regulation; launch-release ticket prices end on January 29.",
    link: "https://fintechweek.london/",
    source: "Fintech Fringe",
    type: "Fintech Festival",
  },
  {
    title: "Future of Utilities: Smart Energy 2027",
    date: "November 8-9, 2027",
    venue: "Convene 133 Houndsditch, London",
    price: "Paid",
    description:
      "A senior energy-digitalisation conference themed 'Power for AI. AI for power.' Speakers from utilities, system operators, and regulators examine how AI, data, and flexibility are changing the way energy is generated, traded, distributed, and consumed.",
    link: "https://futureofutilities.com/events/smart-energy/",
    source: "Future of Utilities",
    type: "Energy Markets & Digitalisation",
  },
  {
    title: "FTT Fintech Festival 2027",
    date: "November 8-9, 2027",
    venue: "The Brewery, London",
    price: "Registration",
    description:
      "A broad financial-technology programme with eight stages covering payments, embedded finance, AI, fraud and FinCrime, digital identity, and the mutuals sector. Its multi-track format is most useful for comparing how banks, fintechs, and technology providers are responding to the same operating shifts.",
    link: "https://www.fintechtalents.com/events/europe/festival-london/",
    source: "Fintech Talents",
    type: "Fintech Conference",
  },
  {
    title: "Africa Investment Exchange: Power & Renewables 2027",
    date: "November 30-December 1, 2027",
    venue: "London",
    price: "Paid",
    description:
      "A two-day, Chatham House Rule meeting for investors, officials, and project developers working across African electricity markets, with two panel streams on financing and developing power projects. Delegate tickets include access to the co-located AIX: Gas & Infrastructure meeting.",
    link: "https://www.africa-energy.com/aix/africa-investment-exchange-aix-power-renewables-2027",
    source: "African Energy",
    type: "Power Markets & Project Finance",
  },
  {
    title: "FinTech Connect 2027",
    date: "December 1-2, 2027",
    venue: "ExCeL London",
    price: "Registration",
    description:
      "A two-day financial-innovation event with seven content tracks spanning payments, banking transformation, applied AI, financial security, and digital assets. Pre-registration is open, and senior professionals from banks and financial institutions may qualify for a complimentary Executive Pass.",
    link: "https://www.fintechconnect.com/",
    source: "FinTech Connect",
    type: "Fintech Conference",
  },
];

//  Desks 

export const desks: NewsDesk[] = refreshedDesks;

// Full collections support existing article URLs, archives, feeds, and prerendering.
export const allStoryDesks: NewsDesk[] = desks.map((desk) => ({
  ...desk,
  stories: [...desk.stories, ...archivedStoriesByDesk[desk.id]],
}));
