import type { LucideIcon } from "lucide-react";
import {
  HeartHandshake,
  GraduationCap,
  Stethoscope,
  Sprout,
  Home,
  PawPrint,
  Utensils,
  BookOpen,
} from "lucide-react";

export type Category =
  | "Medical"
  | "Education"
  | "Environment"
  | "Disaster Relief"
  | "Community"
  | "Animals"
  | "Food"
  | "Children";

export const categories: { name: Category; icon: LucideIcon }[] = [
  { name: "Medical", icon: Stethoscope },
  { name: "Education", icon: GraduationCap },
  { name: "Environment", icon: Sprout },
  { name: "Disaster Relief", icon: HeartHandshake },
  { name: "Community", icon: Home },
  { name: "Animals", icon: PawPrint },
  { name: "Food", icon: Utensils },
  { name: "Children", icon: BookOpen },
];

export interface NGO {
  id: string;
  name: string;
  slug: string;
  logo: string;
  verified: boolean;
  location: string;
  country: string;
  description: string;
  website: string;
  registrationNumber: string;
  campaignCount: number;
  founded: number;
}

export interface Fundraiser {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  image: string;
  category: Category;
  creator: string;
  creatorType: "NGO" | "Individual";
  ngoId?: string;
  raised: number;
  goal: number;
  daysLeft: number;
  donors: number;
  createdAt: string;
  updates: { date: string; title: string; body: string }[];
}

const img = (seed: string, w = 800, h = 500) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const ngos: NGO[] = [
  {
    id: "ngo-1",
    slug: "greenfield-foundation",
    name: "Greenfield Foundation",
    logo: img("1519389950473-47ba0277781c", 200, 200),
    verified: true,
    location: "Nairobi",
    country: "Kenya",
    description:
      "Reforestation and climate resilience programs across East Africa, working with 120+ villages since 2011.",
    website: "greenfield.org",
    registrationNumber: "NGO-KE-2011-0912",
    campaignCount: 14,
    founded: 2011,
  },
  {
    id: "ngo-2",
    slug: "hopebridge-medical",
    name: "HopeBridge Medical",
    logo: img("1584515933487-779824d29309", 200, 200),
    verified: true,
    location: "Manila",
    country: "Philippines",
    description:
      "Free surgical missions and mobile clinics for underserved communities in Southeast Asia.",
    website: "hopebridge.health",
    registrationNumber: "NGO-PH-2015-3341",
    campaignCount: 22,
    founded: 2015,
  },
  {
    id: "ngo-3",
    slug: "readforward",
    name: "ReadForward",
    logo: img("1481627834876-b7833e8f5570", 200, 200),
    verified: true,
    location: "Lagos",
    country: "Nigeria",
    description:
      "Literacy programs, school libraries, and teacher training across sub-Saharan Africa.",
    website: "readforward.ng",
    registrationNumber: "NGO-NG-2018-1122",
    campaignCount: 9,
    founded: 2018,
  },
  {
    id: "ngo-4",
    slug: "shelterfirst",
    name: "ShelterFirst",
    logo: img("1494526585095-c41746248156", 200, 200),
    verified: true,
    location: "Istanbul",
    country: "Türkiye",
    description:
      "Emergency housing and long-term rebuilding after natural disasters in the Mediterranean region.",
    website: "shelterfirst.org",
    registrationNumber: "NGO-TR-2013-7788",
    campaignCount: 17,
    founded: 2013,
  },
  {
    id: "ngo-5",
    slug: "pawpath",
    name: "PawPath Rescue",
    logo: img("1450778869180-41d0601e046e", 200, 200),
    verified: false,
    location: "Austin, TX",
    country: "USA",
    description:
      "Street animal rescue, medical care, and adoption networks across the American southwest.",
    website: "pawpath.us",
    registrationNumber: "NGO-US-2020-4451",
    campaignCount: 6,
    founded: 2020,
  },
  {
    id: "ngo-6",
    slug: "mealroots",
    name: "MealRoots",
    logo: img("1546069901-ba9599a7e63c", 200, 200),
    verified: true,
    location: "São Paulo",
    country: "Brazil",
    description:
      "Community kitchens serving daily meals to families facing food insecurity in urban Brazil.",
    website: "mealroots.br",
    registrationNumber: "NGO-BR-2016-9082",
    campaignCount: 11,
    founded: 2016,
  },
];

export const fundraisers: Fundraiser[] = [
  {
    id: "f-1",
    slug: "clean-water-for-turkana",
    title: "Clean Water Wells for Turkana Villages",
    description:
      "Drilling four solar-powered wells to bring reliable clean water to 3,200 people in northern Kenya.",
    longDescription:
      "For decades, families in the Turkana region have walked more than eight kilometers each day to collect water that is often unsafe. This campaign funds four solar-powered borehole wells, each serving roughly 800 people, plus community maintenance training for the first three years.",
    image: img("1541544741938-0af808871cc0"),
    category: "Community",
    creator: "Greenfield Foundation",
    creatorType: "NGO",
    ngoId: "ngo-1",
    raised: 48200,
    goal: 60000,
    daysLeft: 21,
    donors: 812,
    createdAt: "2025-05-10",
    updates: [
      {
        date: "Jun 12, 2026",
        title: "First well drilling begins",
        body: "Our engineering partner arrived on site last week. Drilling has started at the first village.",
      },
      {
        date: "May 28, 2026",
        title: "Community training complete",
        body: "Eighteen local caretakers finished the maintenance certification program.",
      },
    ],
  },
  {
    id: "f-2",
    slug: "surgery-for-amara",
    title: "Life-Saving Heart Surgery for Amara",
    description:
      "Amara, 7, needs urgent open-heart surgery. Every contribution moves her closer to a full recovery.",
    longDescription:
      "Amara was diagnosed with a congenital heart defect last year. Doctors at St. Luke's have confirmed she is eligible for a corrective procedure, but her family cannot cover the full cost.",
    image: img("1576091160399-112ba8d25d1d"),
    category: "Medical",
    creator: "Nnamdi Okafor",
    creatorType: "Individual",
    raised: 22400,
    goal: 35000,
    daysLeft: 12,
    donors: 341,
    createdAt: "2025-06-01",
    updates: [
      {
        date: "Jun 20, 2026",
        title: "Surgery scheduled",
        body: "The surgical team has confirmed a date in July. Thank you to everyone who has helped so far.",
      },
    ],
  },
  {
    id: "f-3",
    slug: "libraries-for-lagos",
    title: "Twenty New School Libraries in Lagos",
    description:
      "Building and stocking 20 school libraries in underserved neighborhoods to reach 8,000 students.",
    longDescription:
      "Each library includes shelving, 1,500 books, seating for 30, and teacher training on reading circles.",
    image: img("1521587760476-6c12a4b040da"),
    category: "Education",
    creator: "ReadForward",
    creatorType: "NGO",
    ngoId: "ngo-3",
    raised: 74500,
    goal: 90000,
    daysLeft: 45,
    donors: 1204,
    createdAt: "2025-03-22",
    updates: [],
  },
  {
    id: "f-4",
    slug: "rebuild-antakya",
    title: "Rebuild Homes in Antakya",
    description:
      "Permanent housing for 40 families displaced by the earthquake, built to modern seismic standards.",
    longDescription:
      "Working with local architects and municipal partners to deliver 40 durable homes over 18 months.",
    image: img("1518709268805-4e9042af2176"),
    category: "Disaster Relief",
    creator: "ShelterFirst",
    creatorType: "NGO",
    ngoId: "ngo-4",
    raised: 128000,
    goal: 250000,
    daysLeft: 60,
    donors: 2103,
    createdAt: "2025-02-14",
    updates: [],
  },
  {
    id: "f-5",
    slug: "mangrove-restoration",
    title: "Restore 40 Hectares of Coastal Mangroves",
    description:
      "Planting mangrove seedlings along the Kenyan coast to protect fisheries and buffer against storms.",
    longDescription:
      "In partnership with three coastal cooperatives, we will plant 120,000 seedlings and monitor survival for two years.",
    image: img("1441974231531-c6227db76b6e"),
    category: "Environment",
    creator: "Greenfield Foundation",
    creatorType: "NGO",
    ngoId: "ngo-1",
    raised: 18900,
    goal: 45000,
    daysLeft: 30,
    donors: 402,
    createdAt: "2025-05-30",
    updates: [],
  },
  {
    id: "f-6",
    slug: "meals-for-sao-paulo",
    title: "Warm Meals for São Paulo Families",
    description:
      "Serving 1,200 daily meals from three community kitchens through the winter months.",
    longDescription:
      "Each meal costs about $1.10 to prepare and serve. Your gift keeps the kitchens running through August.",
    image: img("1504754524776-8f4f37790ca0"),
    category: "Food",
    creator: "MealRoots",
    creatorType: "NGO",
    ngoId: "ngo-6",
    raised: 9800,
    goal: 20000,
    daysLeft: 18,
    donors: 289,
    createdAt: "2025-06-05",
    updates: [],
  },
  {
    id: "f-7",
    slug: "shelter-dogs-austin",
    title: "Emergency Care for 60 Rescue Dogs",
    description:
      "Vaccinations, vet care, and food for dogs pulled from overcrowded shelters this summer.",
    longDescription:
      "PawPath's foster network is at capacity. This campaign covers medical and boarding costs for 60 new rescues.",
    image: img("1552053831-71594a27632d"),
    category: "Animals",
    creator: "PawPath Rescue",
    creatorType: "NGO",
    ngoId: "ngo-5",
    raised: 4200,
    goal: 12000,
    daysLeft: 25,
    donors: 156,
    createdAt: "2025-06-10",
    updates: [],
  },
  {
    id: "f-8",
    slug: "scholarships-for-daughters",
    title: "One-Year Scholarships for 30 Girls",
    description:
      "School fees, uniforms, and books for 30 girls entering secondary school this fall.",
    longDescription:
      "Selected in partnership with three community schools. Each scholarship covers a full academic year.",
    image: img("1503676260728-1c00da094a0b"),
    category: "Children",
    creator: "Aisha Rahman",
    creatorType: "Individual",
    raised: 6700,
    goal: 15000,
    daysLeft: 40,
    donors: 98,
    createdAt: "2025-05-20",
    updates: [],
  },
];

export const platformStats = {
  totalCampaigns: 1284,
  verifiedNgos: 342,
  totalRaised: 18420000,
  activeDonors: 96500,
};

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "User" | "NGO" | "Admin";
  status: "Active" | "Pending" | "Suspended";
  createdAt: string;
  avatar?: string;
}

export const adminUsers: AdminUser[] = [
  { id: "u-1", name: "Nnamdi Okafor", email: "nnamdi@example.com", role: "User", status: "Active", createdAt: "2026-01-14" },
  { id: "u-2", name: "Aisha Rahman", email: "aisha@example.com", role: "User", status: "Active", createdAt: "2026-02-02" },
  { id: "u-3", name: "Greenfield Foundation", email: "team@greenfield.org", role: "NGO", status: "Active", createdAt: "2025-11-22" },
  { id: "u-4", name: "HopeBridge Medical", email: "hello@hopebridge.health", role: "NGO", status: "Active", createdAt: "2025-09-08" },
  { id: "u-5", name: "PawPath Rescue", email: "hi@pawpath.us", role: "NGO", status: "Pending", createdAt: "2026-06-18" },
  { id: "u-6", name: "Mira Chen", email: "mira@example.com", role: "User", status: "Suspended", createdAt: "2026-03-30" },
  { id: "u-7", name: "MealRoots", email: "contato@mealroots.br", role: "NGO", status: "Active", createdAt: "2025-12-11" },
  { id: "u-8", name: "Jorge Alvarez", email: "jorge@example.com", role: "User", status: "Active", createdAt: "2026-04-04" },
];

export function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat("en-US").format(n);
}
