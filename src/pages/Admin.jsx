import { useEffect, useState } from "react";
import { adminFetch, apiEnabled } from "../lib/api";
import { useSeo } from "../lib/seo";

const STATUSES = ["new", "under_review", "availability_offered", "confirmed", "cancelled"];
const LABEL = { new: "New enquiry", under_review: "Under review", availability_offered: "Availability offered", confirmed: "Confirmed", cancelled: "Cancelled / declined" };

export default function Admin() {
  useSeo("Staff dashboard");
  const [token, setToken] = useState(sessionStorage.getItem("wh_admin") || "");
  const [input, setInput] = useState("");
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [err, setErr] = useState("");

  async function load(t = token) {
    try {
      const r = await adminFetch("/api/admin/enquiries", t);
      setRows((await r.json()).items); setErr("");
    } catch (e) { setErr(e.message); setToken(""); sessionStorage.removeItem("wh_admin"); }
  }
  useEffect(() => { if (token) load(); }, []); // eslint-disable-line

  async function login(e) { e.preventDefault(); sessionStorage.setItem("wh_admin", input); setToken(input); load(input); }
  async function setStatus(id, status) {
    await adminFetch(`/api/admin/enquiries/${id}`, token, { method: "PATCH", body: JSON.stringify({ status }) });
    load();
  }
  async function exportCsv() {
    const r = await adminFetch("/api/admin/export.csv", token);
    const url = URL.createObjectURL(await r.blob());
    const a = document.createElement("a"); a.href = url; a.download = "enquiries.csv"; a.click(); URL.revokeObjectURL(url);
  }

  if (!apiEnabled) return <section className="block"><div className="narrow"><div className="notice err">Set VITE_API_URL to use the staff dashboard.</div></div></section>;
  if (!token) return (
    <section className="block"><div className="narrow">
      <h1>Staff login</h1>
      <form className="form" onSubmit={login}>
        <label htmlFor="tok">Admin access token</label>
        <input id="tok" type="password" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="current-password" />
        {err && <p className="err-text" role="alert">{err}</p>}
        <div className="actions"><button className="btn btn-forest" type="submit">Sign in</button></div>
      </form>
    </div></section>
  );

  const shown = rows.filter((r) => (!filter || r.status === filter) && (!q || `${r.reference} ${r.name} ${r.phone}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <section className="block"><div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: ".5rem" }}>
        <h1 style={{ fontSize: "2.2rem" }}>Enquiries ({shown.length})</h1>
        <div className="actions" style={{ marginTop: 0 }}>
          <button className="btn btn-outline" onClick={exportCsv}>Export CSV</button>
          <button className="btn btn-outline" onClick={() => { sessionStorage.removeItem("wh_admin"); setToken(""); }}>Log out</button>
        </div>
      </div>
      <div className="row">
        <div><label htmlFor="s">Search name, phone or reference</label><input id="s" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div><label htmlFor="f">Status</label><select id="f" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">All</option>{STATUSES.map((s) => <option key={s} value={s}>{LABEL[s]}</option>)}</select></div>
      </div>
      <div className="tablewrap"><table className="t">
        <thead><tr><th>Ref</th><th>Type</th><th>Guest</th><th>Contact</th><th>Dates</th><th>Guests</th><th>Details</th><th>Status</th></tr></thead>
        <tbody>{shown.map((r) => (
          <tr key={r.id}>
            <td>{r.reference}<br /><small>{new Date(r.created_at || r.createdAt).toLocaleString()}</small></td>
            <td>{r.kind}</td>
            <td>{r.name}</td>
            <td>{r.phone}<br />{r.email}</td>
            <td>{r.checkIn} → {r.checkOut}</td>
            <td>{r.guests}</td>
            <td style={{ maxWidth: 260 }}>{(r.activities || []).join(", ")} {r.requests}</td>
            <td><select aria-label={`Status for ${r.reference}`} value={r.status} onChange={(e) => setStatus(r.id, e.target.value)}>{STATUSES.map((s) => <option key={s} value={s}>{LABEL[s]}</option>)}</select></td>
          </tr>
        ))}</tbody>
      </table></div>
    </div></section>
  );
}
