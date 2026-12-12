// Storage adapter: PostgreSQL when DATABASE_URL is set, otherwise a local JSON file (testing only).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import pg from "pg";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(__dirname, "data", "enquiries.json");

function makeRef(kind) {
  const d = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `${kind === "trade" ? "WT" : "WH"}-${d}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
}
const flat = (r) => ({ id: r.id, reference: r.reference, kind: r.kind, status: r.status, created_at: r.created_at, ...r.data });

export async function createStore() {
  if (process.env.DATABASE_URL) {
    const pool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL) ? false : { rejectUnauthorized: false },
    });
    await pool.query(`
      CREATE TABLE IF NOT EXISTS enquiries (
        id SERIAL PRIMARY KEY, reference TEXT UNIQUE NOT NULL, kind TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new', data JSONB NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
      CREATE TABLE IF NOT EXISTS status_history (
        id SERIAL PRIMARY KEY, enquiry_id INT REFERENCES enquiries(id) ON DELETE CASCADE,
        status TEXT NOT NULL, note TEXT, changed_at TIMESTAMPTZ NOT NULL DEFAULT now());`);
    return {
      async add(kind, data) {
        const reference = makeRef(kind);
        const { rows } = await pool.query("INSERT INTO enquiries(reference,kind,data) VALUES($1,$2,$3) RETURNING *", [reference, kind, data]);
        await pool.query("INSERT INTO status_history(enquiry_id,status) VALUES($1,'new')", [rows[0].id]);
        return flat(rows[0]);
      },
      async list() { return (await pool.query("SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 1000")).rows.map(flat); },
      async setStatus(id, status) {
        const { rows } = await pool.query("UPDATE enquiries SET status=$2 WHERE id=$1 RETURNING *", [id, status]);
        if (rows[0]) await pool.query("INSERT INTO status_history(enquiry_id,status) VALUES($1,$2)", [id, status]);
        return rows[0] ? flat(rows[0]) : null;
      },
      mode: "postgres",
    };
  }
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  const read = () => (fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : []);
  const write = (x) => fs.writeFileSync(FILE, JSON.stringify(x, null, 2));
  return {
    async add(kind, data) {
      const all = read();
      const row = { id: (all.at(-1)?.id || 0) + 1, reference: makeRef(kind), kind, status: "new", data, created_at: new Date().toISOString(), history: [{ status: "new", at: new Date().toISOString() }] };
      all.push(row); write(all); return flat(row);
    },
    async list() { return read().reverse().map(flat); },
    async setStatus(id, status) {
      const all = read(); const r = all.find((x) => x.id === id);
      if (!r) return null; r.status = status; r.history.push({ status, at: new Date().toISOString() }); write(all); return flat(r);
    },
    mode: "json-file (testing only)",
  };
}
