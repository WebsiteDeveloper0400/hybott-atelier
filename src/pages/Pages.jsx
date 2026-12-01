import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { CATEGORIES, PRODUCTS, SORT_OPTIONS, filterProducts, getProduct, inr, sortProducts } from "../lib/catalog.js";
import { CITIES, INTERESTS, validateDemo } from "../lib/forms.js";
import { EnergyCalc, Finder, FitChecker, ProductCard } from "../components/Features.jsx";

const SWATCH = { black: "#1C1C1C", white: "#F7F7F7", steel: "linear-gradient(135deg,#E3E5E8,#9EA3A8)" };
const ENERGY_FOR = { "air-conditioners": "ac", refrigerators: "fridge", "washing-machines": "washer" };

/* Hydration-safe: the pre-rendered HTML has no query string, so read it after the first paint. */
function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export function Products() {
  const [params, setParams] = useSearchParams();
  const mounted = useMounted();
  const category = mounted ? params.get("category") || "all" : "all";
  const sort = mounted ? params.get("sort") || "featured" : "featured";
  const q = mounted ? params.get("q") || "" : "";
  const list = sortProducts(filterProducts(PRODUCTS, { category, q }), sort);
  const set = (k, v) => { const n = new URLSearchParams(params); if (!v || v === "all" || v === "featured") n.delete(k); else n.set(k, v); setParams(n, { replace: true }); };
  const cat = CATEGORIES.find((c) => c.slug === category);

  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="wrap">
        <div className="head"><div><span className="eyebrow">The collection</span><h1 className="h2">{cat ? cat.name : "All appliances"}</h1></div><p className="note" style={{ fontSize: 14 }} data-testid="count">{list.length} products</p></div>
        <div className="toolbar">
          <div className="opts" role="group" aria-label="Category">
            <button className="pill" aria-pressed={!cat} onClick={() => set("category", "all")}>All</button>
            {CATEGORIES.map((c) => <button key={c.slug} className="pill" aria-pressed={c.slug === category} onClick={() => set("category", c.slug)}>{c.name}</button>)}
          </div>
          <label><span className="sr-only">Sort by</span>
            <select aria-label="Sort by" value={sort} onChange={(e) => set("sort", e.target.value)}>{SORT_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          </label>
        </div>
        <label className="field" style={{ maxWidth: 420, marginBottom: 24 }}><span className="sr-only">Search products</span>
          <input type="search" placeholder="Search the collection" value={q} onChange={(e) => set("q", e.target.value)} aria-label="Search products" />
        </label>
        {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          : <div className="empty"><h2 style={{ fontSize: 28 }}>Nothing matches “{q}”.</h2><button className="btn btn-primary" onClick={() => setParams({}, { replace: true })}>Show all products</button></div>}
      </div>
    </section>
  );
}

export function ProductPage() {
  const { id } = useParams();
  const p = getProduct(id);
  const [finish, setFinish] = useState(p?.finishes[0].key);
  if (!p) return <NotFound />;
  const f = p.finishes.find((x) => x.key === finish) || p.finishes[0];
  const cat = CATEGORIES.find((c) => c.slug === p.category);
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  const energyKey = ENERGY_FOR[p.category];

  return (
    <div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to={`/products?category=${p.category}`}>{cat.name}</Link> / {p.name}</nav>
      <div className="pdp">
        <div className="gallery">
          <div className="main"><img src={f.image} alt={`${p.name} in ${f.label}`} width="600" height="600" fetchpriority="high" /></div>
        </div>
        <div className="info">
          <span className="eyebrow">{cat.name}</span>
          <h1 className="h2" style={{ fontSize: "clamp(36px,4.5vw,56px)" }}>{p.name}</h1>
          <p className="lead">{p.tagline}</p>
          <p><span className="price" data-testid="pdp-price">{inr(p.price)}</span> <span className="note">incl. GST · ★ {p.rating} ({p.reviews} ratings)</span></p>
          <div>
            <p className="note" style={{ marginBottom: 8, fontSize: 13 }}>Finish: <strong>{f.label}</strong></p>
            <div className="swatches">
              {p.finishes.map((x) => <button key={x.key} className="swatch" aria-pressed={x.key === f.key} onClick={() => setFinish(x.key)}><i style={{ background: SWATCH[x.key] }} />{x.label}</button>)}
            </div>
          </div>
          <p>{p.text}</p>
          <div className="ctas">
            <Link to={`/demo?interest=${INTERESTS.some(([v]) => v === p.category) ? p.category : "whole-home"}`} className="btn btn-primary">See it in a showroom</Link>
            <Link to="/support#contact" className="btn btn-line">Ask an expert</Link>
          </div>
          <table className="specs"><caption className="sr-only">Specifications</caption><tbody>
            {Object.entries(p.specs).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
          </tbody></table>
        </div>
      </div>
      {(p.dims || energyKey) && (
        <section className="tools" style={{ paddingBottom: 72, gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }} aria-labelledby="pdp-tools">
          <h2 id="pdp-tools" className="sr-only">Tools for this product</h2>
          {p.dims && <FitChecker only={p.id} />}
          {energyKey && <EnergyCalc initial={energyKey} />}
        </section>
      )}
      {related.length > 0 && (
        <section style={{ paddingBottom: 96 }}><div className="head"><h2 className="h2">You may also like</h2></div><div className="grid">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div></section>
      )}
    </div>
  );
}

export function Tools() {
  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="wrap">
        <div className="head"><div><span className="eyebrow">Smart tools</span><h1 className="h2">Find it, size it, cost it.</h1><p className="lead">Three quick tools that answer the questions people ask in showrooms.</p></div></div>
        <div className="tools"><Finder /><EnergyCalc /><FitChecker /></div>
      </div>
    </section>
  );
}

export function Demo() {
  const [params] = useSearchParams();
  const mounted = useMounted();
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", date: "", interest: "", consent: false });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  useEffect(() => { const i = params.get("interest"); if (mounted && i && INTERESTS.some(([v]) => v === i)) setForm((f) => ({ ...f, interest: i })); }, [mounted, params]);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const errs = validateDemo(form);
    setErrors(errs);
    if (!Object.keys(errs).length) setDone({ ref: "DM" + String(Date.now()).slice(-6), ...form });
  };
  const Field = (k, label, input) => (
    <div className={`field ${errors[k] ? "err" : ""}`}><label htmlFor={`d-${k}`}>{label}</label>{input}{errors[k] && <span className="msg" id={`d-${k}-e`}>{errors[k]}</span>}</div>
  );
  const common = (k) => ({ id: `d-${k}`, value: form[k], onChange: set(k), "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `d-${k}-e` : undefined });

  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="wrap two">
        <div>
          <span className="eyebrow">Private demo</span>
          <h1 className="h2" style={{ margin: "12px 0 16px" }}>See it, hear it, feel it.</h1>
          <p className="lead" style={{ marginBottom: 32 }}>A 30-minute one-to-one session in a showroom near you. Free, and no obligation to buy.</p>
          {done ? (
            <div className="success" role="status">
              <span className="eyebrow">Request received · {done.ref}</span>
              <h2 style={{ fontSize: 34 }}>Thank you, {done.name.trim().split(" ")[0]}.</h2>
              <p className="lead" style={{ fontSize: 16 }}>This is a demo website, so nothing was sent. On the live site, the {done.city} showroom would confirm your {done.date} slot by phone.</p>
              <button className="btn btn-line" onClick={() => setDone(null)}>Book another</button>
            </div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              {Field("name", "Full name", <input {...common("name")} autoComplete="name" />)}
              {Field("phone", "Mobile number", <input {...common("phone")} inputMode="tel" autoComplete="tel" />)}
              <div className="full">{Field("email", "Email", <input {...common("email")} type="email" autoComplete="email" />)}</div>
              {Field("city", "Showroom city", <select {...common("city")}><option value="">Choose…</option>{CITIES.map((c) => <option key={c}>{c}</option>)}</select>)}
              {Field("date", "Preferred date", <input {...common("date")} type="date" />)}
              <div className="full">{Field("interest", "I'd like to see", <select {...common("interest")}><option value="">Choose…</option>{INTERESTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>)}</div>
              <div className="full">
                <label className="check"><input type="checkbox" checked={form.consent} onChange={set("consent")} aria-invalid={!!errors.consent} />I agree that HYBOTT may contact me about this demo.</label>
                {errors.consent && <span className="field"><span className="msg">{errors.consent}</span></span>}
              </div>
              <div className="full"><button className="btn btn-primary" type="submit">Request my demo</button></div>
            </form>
          )}
        </div>
        <aside className="contact-card" aria-label="Showrooms">
          <h2 style={{ fontSize: 26 }}>Showrooms</h2>
          <ul style={{ display: "grid", gap: 10 }}>{CITIES.map((c) => <li key={c} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--line)", paddingBottom: 10 }}><span>{c}</span><span className="note">Mon–Sun · 11–8</span></li>)}</ul>
        </aside>
      </div>
    </section>
  );
}

const FAQS = [
  ["Is installation included?", "Yes. A certified engineer installs every SENSE appliance within 48 hours of delivery in our service cities, at no extra cost."],
  ["What does the 10-year promise cover?", "The compressor on refrigerators and air conditioners, and the motor on washing machines, for ten years from delivery. Other parts are covered for one to two years depending on the product."],
  ["Do the tools on this site give exact numbers?", "No. The energy calculator and fit checker give estimates based on typical usage and published dimensions. Confirm measurements with our team before ordering."],
  ["Can I pay in instalments?", "No-cost EMI is available on major credit cards for 3, 6 and 9 months at checkout and in showrooms."],
  ["How do I book a service visit?", "Call 1800-HYBOTT, message us on WhatsApp, or use the contact details below. Most visits happen within 24 hours."]
];

export function Support() {
  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <div className="wrap two">
        <div>
          <span className="eyebrow">Support</span>
          <h1 className="h2" style={{ margin: "12px 0 24px" }}>How can we help?</h1>
          {FAQS.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
        <aside className="contact-card" id="contact" aria-label="Contact">
          <h2 style={{ fontSize: 26 }}>Talk to us</h2>
          <p><strong>Call</strong><br /><span className="note" style={{ fontSize: 15 }}>1800-HYBOTT · every day, 8 am to 10 pm</span></p>
          <p><strong>Email</strong><br /><span className="note" style={{ fontSize: 15 }}>care@hybott.example</span></p>
          <p><strong>Visit</strong><br /><span className="note" style={{ fontSize: 15 }}>Eight showrooms across India</span></p>
          <Link to="/demo" className="btn btn-primary">Book a private demo</Link>
        </aside>
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="sec wrap" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <span className="eyebrow">Error 404</span>
      <h1 className="h1">This room is empty.</h1>
      <p className="lead">The page you were looking for has moved or never existed.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  );
}
