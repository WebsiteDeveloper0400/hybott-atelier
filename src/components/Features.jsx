import { useState } from "react";
import { Link } from "react-router-dom";
import { getProduct, inr, PRODUCTS } from "../lib/catalog.js";
import { APPLIANCES, yearlySavings } from "../lib/energy.js";
import { checkFit, REASON_TEXT } from "../lib/fit.js";
import { QUESTIONS, recommend } from "../lib/finder.js";
import { ROOMS } from "../data/home.js";

export function ProductCard({ p }) {
  return (
    <Link to={`/products/${p.id}`} className="card" data-testid="product-card">
      <div className="pic"><img src={p.finishes[0].image} alt={`${p.name} in ${p.finishes[0].label}`} width="300" height="300" loading="lazy" decoding="async" /></div>
      <div className="body">
        <span className="name">{p.name}</span>
        <span className="tag">{p.tagline}</span>
        <div className="row"><span className="price" style={{ fontSize: 22 }}>{inr(p.price)}</span><span className="note">★ {p.rating} ({p.reviews})</span></div>
      </div>
    </Link>
  );
}

/* Shop the room: hotspots on a photo */
export function ShopTheRoom() {
  const [roomKey, setRoom] = useState(ROOMS[0].key);
  const [spotIdx, setSpot] = useState(0);
  const room = ROOMS.find((r) => r.key === roomKey);
  const spot = room.spots[Math.min(spotIdx, room.spots.length - 1)];
  const p = getProduct(spot.id);
  return (
    <section id="room" className="sec soft" aria-labelledby="room-title">
      <div className="wrap">
        <div className="head">
          <div><span className="eyebrow">Interactive</span><h2 id="room-title" className="h2">Shop the room</h2><p className="lead" style={{ fontSize: 16 }}>Tap a glowing point to see the appliance in the photo.</p></div>
          <div className="tabs" role="tablist" aria-label="Rooms">
            {ROOMS.map((r) => (
              <button key={r.key} role="tab" className="pill" aria-selected={r.key === roomKey} onClick={() => { setRoom(r.key); setSpot(0); }}>{r.name}</button>
            ))}
          </div>
        </div>
        <div className="room">
          <div className="room-photo">
            <img src={room.image} srcSet={`${room.small} 600w, ${room.image} ${room.w}w`} sizes="(max-width: 1024px) 100vw, 70vw" alt={room.alt} width={room.w} height={room.h} loading="lazy" decoding="async" />
            {room.spots.map((s, i) => (
              <button key={s.id} className="spot" style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-pressed={s === spot} aria-label={`${i + 1}: show ${getProduct(s.id).name}`} onClick={() => setSpot(i)}>{i + 1}</button>
            ))}
          </div>
          <article className="room-card" aria-live="polite" data-testid="room-card">
            <span className="eyebrow">In this room · {room.spots.indexOf(spot) + 1} of {room.spots.length}</span>
            <div className="pic"><img src={p.finishes[0].image} alt="" width="240" height="240" loading="lazy" /></div>
            <h3 style={{ fontSize: 28, fontWeight: 500 }}>{p.name}</h3>
            <p style={{ color: "var(--mute)" }}>{spot.text}</p>
            <div className="row"><span className="price">{inr(p.price)}</span><Link to={`/products/${p.id}`} className="btn btn-primary">View details</Link></div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* Appliance finder */
export function Finder() {
  const [a, setA] = useState({ room: "kitchen", size: "3-4", prio: "energy" });
  const r = recommend(a);
  const p = getProduct(r.id);
  return (
    <div className="tool" id="finder">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}><h3>Appliance finder</h3><span className="note">3 questions</span></div>
      {QUESTIONS.map((q) => (
        <fieldset key={q.key}>
          <legend>{q.label}</legend>
          <div className="opts">
            {q.options.map(([v, l]) => <button key={v} type="button" className="pill" aria-pressed={a[q.key] === v} onClick={() => setA({ ...a, [q.key]: v })}>{l}</button>)}
          </div>
        </fieldset>
      ))}
      <Link to={`/products/${p.id}`} className="match" aria-live="polite" data-testid="finder-result">
        <img src={p.finishes[0].image} alt="" width="72" height="72" loading="lazy" />
        <div><small>YOUR MATCH</small><b>{p.name}</b><span>{r.why}</span></div>
      </Link>
    </div>
  );
}

/* Energy savings calculator */
export function EnergyCalc({ initial = "ac" }) {
  const [app, setApp] = useState(initial);
  const [usage, setUsage] = useState(APPLIANCES[initial].def);
  const [tariff, setTariff] = useState(8);
  const cfg = APPLIANCES[app];
  const s = yearlySavings(app, usage, tariff);
  return (
    <div className="tool" id="energy">
      <h3>Energy savings calculator</h3>
      <div className="opts" role="group" aria-label="Appliance">
        {Object.entries(APPLIANCES).map(([k, v]) => (
          <button key={k} type="button" className="pill" aria-pressed={k === app} onClick={() => { setApp(k); setUsage(v.def); }}>{v.label}</button>
        ))}
      </div>
      <label className="range">{cfg.unit}: {usage}
        <input type="range" min="1" max={cfg.max} value={usage} onChange={(e) => setUsage(Number(e.target.value))} aria-label={cfg.unit} />
      </label>
      <label className="range">Electricity tariff: ₹{tariff} per unit
        <input type="range" min="4" max="12" value={tariff} onChange={(e) => setTariff(Number(e.target.value))} aria-label="Electricity tariff in rupees per unit" />
      </label>
      <div className="result" aria-live="polite">
        <div><b data-testid="energy-rupees">{inr(s.rupees)}</b><span>saved per year</span></div>
        <div><b data-testid="energy-units">{s.units.toLocaleString("en-IN")}</b><span>units (kWh) saved</span></div>
      </div>
      <p className="note">Compared with a typical 10-year-old model. Estimate only.</p>
    </div>
  );
}

/* Will it fit? */
const FRIDGES = PRODUCTS.filter((p) => p.dims);
export function FitChecker({ only }) {
  const [s, setS] = useState({ w: "90", h: "185", d: "75" });
  const list = only ? FRIDGES.filter((p) => p.id === only) : FRIDGES;
  const set = (k) => (e) => setS({ ...s, [k]: e.target.value });
  return (
    <div className="tool" id="fit">
      <h3>Will it fit?</h3>
      <p className="note" style={{ fontSize: 14 }}>Enter your refrigerator space in centimetres. We add the airflow gap for you.</p>
      <div className="dims">
        {[["w", "Width"], ["h", "Height"], ["d", "Depth"]].map(([k, l]) => (
          <label key={k} className="field">{l} (cm)<input type="number" inputMode="decimal" min="1" max="400" value={s[k]} onChange={set(k)} /></label>
        ))}
      </div>
      <ul className="fitlist" aria-live="polite">
        {list.map((p) => {
          const r = checkFit(p.dims, s);
          return (
            <li key={p.id} data-testid="fit-row">
              <Link to={`/products/${p.id}`}>{p.name}</Link>
              <span className={`badge ${r.fits ? "ok" : "no"}`}>{r.fits ? "Fits" : REASON_TEXT[r.reason]}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
