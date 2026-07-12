import { promises as fs } from "fs";
import path from "path";
import type { User } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = "users.json";

const SEED_USERS: User[] = [];

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readUsers(): Promise<User[]> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, USERS_FILE);

  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return JSON.parse(raw) as User[];
  } catch {
    await fs.writeFile(filePath, JSON.stringify(SEED_USERS, null, 2), "utf-8");
    return SEED_USERS;
  }
}

async function writeUsers(users: User[]) {
  await ensureDataDir();
  await fs.writeFile(path.join(DATA_DIR, USERS_FILE), JSON.stringify(users, null, 2), "utf-8");
}

export async function getUsers() {
  return readUsers();
}

export async function getUserById(id: string) {
  const users = await readUsers();
  return users.find((user) => user.id === id);
}

export async function getUserByEmail(email: string) {
  const users = await readUsers();
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export async function createUser(user: User) {
  const users = await readUsers();
  users.push(user);
  await writeUsers(users);
  return user;
}

export async function saveUsers(users: User[]) {
  await writeUsers(users);
}
