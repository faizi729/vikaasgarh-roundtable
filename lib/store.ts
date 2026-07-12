import { promises as fs } from "fs";
import path from "path";
import { emptyRoundtableCollections, normalizeRoundtable } from "@/lib/roundtable-normalize";
import type { Panelist, Partner, Roundtable } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");

const FILES = {
  partners: "partners.json",
  panelists: "panelists.json",
  roundtables: "roundtables.json",
} as const;

const SEED_PARTNERS: Partner[] = [
  {
    id: "partner-1",
    logo: "",
    name: "Startup Chhattisgarh",
    website: "https://www.invest.cg.gov.in/startup",
  },
  {
    id: "partner-2",
    logo: "",
    name: "IIM Raipur E-Cell",
    website: "https://iimraipur.ac.in/entrepreneurship-cell/",
  },
  {
    id: "partner-3",
    logo: "",
    name: "36INC Innovation Hub",
    website: "https://www.invest.cg.gov.in/startup",
  },
];

const SEED_PANELISTS: Panelist[] = [
  {
    id: "panelist-1",
    photo: "",
    fullName: "Dr. Neha Sinha",
    designation: "Innovation Advisor",
    organization: "Startup Chhattisgarh",
    profileIcons: [],
  },
  {
    id: "panelist-2",
    photo: "",
    fullName: "Aman Verma",
    designation: "Founder Mentor",
    organization: "36INC",
    profileIcons: [],
  },
  {
    id: "panelist-3",
    photo: "",
    fullName: "Prof. R. K. Tiwari",
    designation: "Entrepreneurship Faculty",
    organization: "IIM Raipur",
    profileIcons: [],
  },
];

const SEED_ROUNDTABLES: Roundtable[] = [
  {
    id: "rt-upcoming-1",
    slug: "student-innovation-circle-2026",
    title: "Student Innovation Circle",
    image:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=1200&q=80",
    date: "28 Jul 2026",
    day: "Tuesday",
    time: "11:00 AM - 1:00 PM",
    mode: "Online",
    platform: "Google Meet",
    status: "upcoming",
    publishStatus: "published",
    description:
      "Students and campus innovators share ideas and receive panel feedback for refinement and implementation.",
    ...emptyRoundtableCollections(),
  },
  {
    id: "rt-past-1",
    slug: "idea-to-mvp-sprint-june-2026",
    title: "Idea to MVP Sprint",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    date: "18 Jun 2026",
    day: "Thursday",
    time: "2:00 PM - 4:00 PM",
    mode: "Online",
    platform: "YouTube Live",
    status: "past",
    publishStatus: "published",
    recordingUrl: "https://youtube.com",
    description:
      "Participants pitched MVP concepts and got clarity on validation, market fit, and execution steps.",
    ...emptyRoundtableCollections(),
  },
];

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readCollection<T>(file: string, seed: T[]): Promise<T[]> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, file);

  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as T[];
  } catch {
    await fs.writeFile(filePath, JSON.stringify(seed, null, 2), "utf-8");
    return seed;
  }
}

async function writeCollection<T>(file: string, data: T[]) {
  await ensureDataDir();
  await fs.writeFile(path.join(DATA_DIR, file), JSON.stringify(data, null, 2), "utf-8");
}

export async function getPartners() {
  return readCollection<Partner>(FILES.partners, SEED_PARTNERS);
}

export async function savePartners(partners: Partner[]) {
  await writeCollection(FILES.partners, partners);
}

export async function getPanelists() {
  return readCollection<Panelist>(FILES.panelists, SEED_PANELISTS);
}

export async function savePanelists(panelists: Panelist[]) {
  await writeCollection(FILES.panelists, panelists);
}

export async function getRoundtables() {
  const roundtables = await readCollection<Roundtable>(FILES.roundtables, SEED_ROUNDTABLES);
  return roundtables.map(normalizeRoundtable);
}

export async function getRoundtableById(id: string) {
  const roundtable = (await getRoundtables()).find((entry) => entry.id === id);
  return roundtable ? normalizeRoundtable(roundtable) : undefined;
}

export async function saveRoundtables(roundtables: Roundtable[]) {
  await writeCollection(FILES.roundtables, roundtables);
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
