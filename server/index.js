import "dotenv/config";
import crypto from "node:crypto";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { createStore } from "./store.js";

const app = express();
const store = await createStore();
const PORT = process.env.PORT || 8080;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "";
const origins = (process.env.ALLOWED_ORIGINS || "http://localhost:5173").split(",").map((s) => s.trim()).filter(Boolean);

app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: (o, cb) => (!o || origins.includes(o) ? cb(null, true) : cb(new Error("Origin not allowed"))), methods: ["GET", "POST", "PATCH"] }));
app.use(express.json({ limit: "20kb" }));

const publicLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { error: "Too many requests. Please try again later." } });
const adminLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 200, standardHeaders: true, legacyHeaders: false });

const clean = (s) => s.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
const str = (max) => z.string().max(max).transform(clean);

const guestSchema = z.object({
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guests: z.number().int().min(1).max(100),
  accommodation: str(60).optional().default(""),
  activities: z.array(str(60)).max(12).default([]),
  name: str(100).pipe(z.string().min(2)),
  email: z.union([z.literal(""), z.string().email().max(120)]).optional().default(""),
  phone: z.string().regex(/^\+?[0-9\s\-()]{7,20}$/),
  requests: str(1000).optional().default(""),
  consent: z.literal(true),
  website: z.string().optional(), // honeypot
}).refine((d) => d.checkOut > d.checkIn, { message: "Check-out must be after check-in", path: ["checkOut"] });

const tradeSchema = z.object({
  company: str(120).pipe(z.string().min(2)),
  website: str(200).optional().default(""),
  country: str(80).pipe(z.string().min(2)),
  contact: str(100).pipe(z.string().min(2)),
  role: str(80).optional().default(""),
  email: z.string().email().max(120),
  phone: str(30).optional().default(""),
  dates: str(100).optional().default(""),
  groupSize: z.number().int().min(1).max(1000).optional(),
  services: z.array(str(60)).max(10).default([]),
  requirements: str(1500).optional().default(""),
  consent: z.literal(true),
  hp: z.string().optional(),
});

function handle(schema, kind) {
  return async (req, res) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Please check the form and try again.", details: parsed.error.flatten().fieldErrors });
    const { website, hp, consent, ...data } = parsed.data;
    if (kind === "guest" && website) return res.json({ reference: "WH-OK", status: "new" }); // bot: pretend success
    if (kind === "trade" && hp) return res.json({ reference: "WT-OK", status: "new" });
    if (kind === "trade") data.website = req.body.website ? clean(String(req.body.website)).slice(0, 200) : "";
    if (kind === "guest" && data.checkIn < new Date().toISOString().slice(0, 10)) return res.status(400).json({ error: "Check-in cannot be in the past." });
    try {
      const row = await store.add(kind === "guest" ? "guest" : "trade", { ...data, name: data.name || data.contact, checkIn: data.checkIn, checkOut: data.checkOut });
      res.status(201).json({ reference: row.reference, status: row.status });
    } catch (e) {
      console.error("store error:", e.message); // no guest data in logs
      res.status(500).json({ error: "We could not save your enquiry. Please use WhatsApp." });
    }
  };
}

// The trade form uses the field name `website` for the company site, so the honeypot is `hp`.
app.post("/api/enquiries", publicLimiter, handle(guestSchema, "guest"));
app.post("/api/partner-enquiries", publicLimiter, handle(tradeSchema, "trade"));
app.get("/api/health", (_q, r) => r.json({ ok: true, storage: store.mode }));

function requireAdmin(req, res, next) {
  const given = Buffer.from((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  const real = Buffer.from(ADMIN_TOKEN);
  if (!ADMIN_TOKEN || given.length !== real.length || !crypto.timingSafeEqual(given, real)) return res.status(401).json({ error: "Unauthorised" });
  next();
}
app.use("/api/admin", adminLimiter, requireAdmin);
app.get("/api/admin/enquiries", async (_q, r) => r.json({ items: await store.list() }));
app.patch("/api/admin/enquiries/:id", async (req, res) => {
  const s = z.object({ status: z.enum(["new", "under_review", "availability_offered", "confirmed", "cancelled"]) }).safeParse(req.body);
  if (!s.success) return res.status(400).json({ error: "Invalid status" });
  const row = await store.setStatus(Number(req.params.id), s.data.status);
  row ? res.json(row) : res.status(404).json({ error: "Not found" });
});
app.get("/api/admin/export.csv", async (_q, res) => {
  const items = await store.list();
  const cols = ["reference", "kind", "status", "created_at", "name", "phone", "email", "company", "country", "checkIn", "checkOut", "guests", "accommodation", "activities", "services", "requests", "requirements"];
  const esc = (v) => { let s = Array.isArray(v) ? v.join("; ") : v ?? ""; s = String(s); if (/^[=+\-@]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  res.type("text/csv").attachment("enquiries.csv").send([cols.join(","), ...items.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n"));
});

app.use((err, _q, res, _n) => res.status(err.message === "Origin not allowed" ? 403 : 500).json({ error: "Request failed" }));
app.listen(PORT, () => console.log(`API on :${PORT} · storage: ${store.mode}${ADMIN_TOKEN ? "" : " · WARNING: ADMIN_TOKEN not set, admin disabled"}`));
