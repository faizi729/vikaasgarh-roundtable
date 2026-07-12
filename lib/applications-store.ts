import { promises as fs } from "fs";
import path from "path";
import type { Application } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const APPLICATIONS_FILE = "applications.json";

const SEED_APPLICATIONS: Application[] = [];

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readApplications(): Promise<Application[]> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, APPLICATIONS_FILE);

  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as Application[];
  } catch {
    await fs.writeFile(filePath, JSON.stringify(SEED_APPLICATIONS, null, 2), "utf-8");
    return SEED_APPLICATIONS;
  }
}

async function writeApplications(applications: Application[]) {
  await ensureDataDir();
  await fs.writeFile(
    path.join(DATA_DIR, APPLICATIONS_FILE),
    JSON.stringify(applications, null, 2),
    "utf-8",
  );
}

export async function getApplications() {
  return readApplications();
}

export async function getApplicationsByUserId(userId: string) {
  const applications = await readApplications();
  return applications.filter((application) => application.userId === userId);
}

export async function createApplication(application: Application) {
  const applications = await readApplications();
  applications.push(application);
  await writeApplications(applications);
  return application;
}
