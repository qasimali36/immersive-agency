import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { sampleTestimonials, type Review } from "@/content/testimonials";

export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "negotiation" | "won" | "lost";

export type Lead = {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  company?: string;
  website?: string;
  country?: string;
  industry?: string;
  services: string[];
  budget?: string;
  message: string;
  preferredContact?: string;
  sourcePage?: string;
  sourceService?: string;
  type: "project" | "consultation" | "contact" | "booking";
  status: LeadStatus;
  notes?: string;
  assignedTo?: string;
  preferredDate?: string;
  preferredTime?: string;
  timezone?: string;
};

export type Testimonial = Review;

export type Subscriber = {
  id: string;
  email: string;
  source: string;
  createdAt: string;
};

type DB = {
  leads: Lead[];
  testimonials: Testimonial[];
  subscribers: Subscriber[];
};

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

async function ensureDB(): Promise<DB> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<DB>;
    let dirty = false;
    if (!Array.isArray(parsed.leads)) {
      parsed.leads = [];
      dirty = true;
    }
    if (
      !Array.isArray(parsed.testimonials) ||
      parsed.testimonials.length === 0 ||
      parsed.testimonials.every((t) => t.isSample && /sample placeholder feedback/i.test(t.quote))
    ) {
      // Upgrade the original development placeholders to the complete sample review set once.
      parsed.testimonials = sampleTestimonials;
      dirty = true;
    }
    if (!Array.isArray(parsed.subscribers)) {
      parsed.subscribers = [];
      dirty = true;
    }
    if (dirty) await writeDB(parsed as DB);
    return parsed as DB;
  } catch {
    const initial: DB = { leads: [], testimonials: sampleTestimonials, subscribers: [] };
    await fs.writeFile(DB_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

async function writeDB(db: DB) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = DB_PATH + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf-8");
  await fs.rename(tmp, DB_PATH);
}

export async function getLeads(): Promise<Lead[]> {
  const db = await ensureDB();
  return db.leads.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function getLead(id: string): Promise<Lead | undefined> {
  const db = await ensureDB();
  return db.leads.find((l) => l.id === id);
}

export async function createLead(input: Omit<Lead, "id" | "createdAt" | "updatedAt" | "status"> & { status?: LeadStatus }): Promise<Lead> {
  const db = await ensureDB();
  // basic duplicate guard: same email + same message within 5 minutes
  const recent = db.leads.find(
    (l) => l.email.toLowerCase() === input.email.toLowerCase() && l.message === input.message && Date.now() - +new Date(l.createdAt) < 5 * 60 * 1000
  );
  if (recent) return recent;
  const now = new Date().toISOString();
  const lead: Lead = {
    id: randomUUID(),
    createdAt: now,
    updatedAt: now,
    status: input.status || "new",
    ...input,
  };
  db.leads.push(lead);
  await writeDB(db);
  return lead;
}

export async function updateLead(id: string, patch: Partial<Pick<Lead, "status" | "notes" | "assignedTo">>): Promise<Lead | null> {
  const db = await ensureDB();
  const idx = db.leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  db.leads[idx] = { ...db.leads[idx], ...patch, updatedAt: new Date().toISOString() };
  await writeDB(db);
  return db.leads[idx];
}

export async function subscribeNewsletter(email: string, source = "footer"): Promise<{ subscriber: Subscriber; duplicate: boolean }> {
  const db = await ensureDB();
  const normalized = email.trim().toLowerCase();
  const existing = db.subscribers.find((s) => s.email === normalized);
  if (existing) return { subscriber: existing, duplicate: true };
  const subscriber: Subscriber = {
    id: randomUUID(),
    email: normalized,
    source,
    createdAt: new Date().toISOString(),
  };
  db.subscribers.push(subscriber);
  await writeDB(db);
  return { subscriber, duplicate: false };
}

export async function getSubscribers(): Promise<Subscriber[]> {
  const db = await ensureDB();
  return db.subscribers.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function getTestimonials(opts?: { publishedOnly?: boolean; featuredOnly?: boolean; serviceSlug?: string }): Promise<Testimonial[]> {
  const db = await ensureDB();
  let items = db.testimonials;
  if (opts?.publishedOnly) items = items.filter((t) => t.published);
  if (opts?.featuredOnly) items = items.filter((t) => t.featured);
  if (opts?.serviceSlug) items = items.filter((t) => !t.serviceSlug || t.serviceSlug === opts.serviceSlug);
  return items.sort((a, b) => a.sortOrder - b.sortOrder || +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function createTestimonial(input: Omit<Testimonial, "id" | "createdAt">): Promise<Testimonial> {
  const db = await ensureDB();
  const t: Testimonial = { id: randomUUID(), createdAt: new Date().toISOString(), ...input };
  db.testimonials.push(t);
  await writeDB(db);
  return t;
}

export async function updateTestimonial(id: string, patch: Partial<Omit<Testimonial, "id" | "createdAt">>): Promise<Testimonial | null> {
  const db = await ensureDB();
  const idx = db.testimonials.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  db.testimonials[idx] = { ...db.testimonials[idx], ...patch };
  await writeDB(db);
  return db.testimonials[idx];
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  const db = await ensureDB();
  const before = db.testimonials.length;
  db.testimonials = db.testimonials.filter((t) => t.id !== id);
  if (db.testimonials.length === before) return false;
  await writeDB(db);
  return true;
}

export async function getStats() {
  const db = await ensureDB();
  const leads = db.leads;
  const now = Date.now();
  const weekAgo = now - 7 * 24 * 60 * 60 * 1000;
  return {
    totalLeads: leads.length,
    newLeads: leads.filter((l) => l.status === "new").length,
    leadsThisWeek: leads.filter((l) => +new Date(l.createdAt) >= weekAgo).length,
    wonLeads: leads.filter((l) => l.status === "won").length,
    testimonials: db.testimonials.length,
    publishedTestimonials: db.testimonials.filter((t) => t.published).length,
  };
}
