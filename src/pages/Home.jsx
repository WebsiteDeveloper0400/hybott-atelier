import { Link } from "react-router-dom";
import { CATEGORIES, getProduct, inr } from "../lib/catalog.js";
import { EnergyCalc, Finder, FitChecker, ShopTheRoom } from "../components/Features.jsx";
import { REVIEWS, STORIES } from "../data/home.js";

export default function Home() {
  const flagship = getProduct("sense-cool-680");
  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow">The SENSE collection · 2026</span>
          <h1 id="hero-title" className="h1">Quiet luxury, engineered for the way you live.</h1>
          <p className="lead">Appliances finished like furniture, tuned by sensors that learn your home. Silent when you are resting, precise when you are cooking.</p>
          <div className="ctas">
            <Link to="/products" className="btn btn-primary">Discover the collection</Link>
            <Link to="/tools" className="btn btn-line">Find my appliance</Link>
          </div>
          <div className="stats">
            <div><b>21 dB</b>Quietest cooling</div>
            <div><b>5-star</b>Energy-rated range</div>
            <div><b>48 hrs</b>White-glove install</div>
          </div>
        </div>
        <div className="arch">
          <div className="arch-frame">
            <img src="/img/scene-kitchen.webp" srcSet="/img/scene-kitchen-600.webp 600w, /img/scene-kitchen.webp 1100w" sizes="(max-width: 1024px) 90vw, 500px"
              alt="A warm modern kitchen with a SENSE side-by-side refrigerator" width="1100" height="722" fetchpriority="high" decoding="async" />
          </div>
          <Link to={`/products/${flagship.id}`} className="float-card">
            <img src={flagship.finishes[0].image} alt="" width="56" height="56" />
            <span><b>{flagship.name}</b><small>From {inr(flagship.price)} · in stock</small></span>
          </Link>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 104 }} aria-labelledby="cat-title">
        <div className="head"><h2 id="cat-title" className="h2">Shop by category</h2><Link to="/products" className="link">View all products</Link></div>
        <div className="arches">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/products?category=${c.slug}`} className="arch-card">
              <span className="frame" style={{ background: c.tint }}><img src={c.image} alt="" width="200" height="200" loading="lazy" /></span>
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <ShopTheRoom />

      <section className="sec" id="tools" aria-labelledby="tools-title">
        <div className="wrap">
          <div className="head"><div><span className="eyebrow">Smart tools · no sign-up</span><h2 id="tools-title" className="h2" style={{ maxWidth: 760 }}>Choose with confidence before you visit a store.</h2></div></div>
          <div className="tools"><Finder /><EnergyCalc /><FitChecker /></div>
        </div>
      </section>

      <section className="sec forest" id="stories" aria-labelledby="stories-title">
        <div className="wrap">
          <div className="head"><h2 id="stories-title" className="h2" style={{ maxWidth: 640 }}>Stories from homes that switched.</h2><p className="lead" style={{ fontSize: 15, maxWidth: 380 }}>Our latest campaigns, photographed in real living spaces.</p></div>
          <div className="stories">
            {STORIES.map((s) => (
              <Link key={s.title} to={s.to} className="story">
                <span className="frame"><img src={s.image} srcSet={`${s.small} 1100w, ${s.image} 2200w`} sizes="(max-width: 640px) 100vw, 50vw" alt={s.alt} width="2200" height="783" loading="lazy" decoding="async" /></span>
                <span>{s.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap craft" aria-label="Our promise">
        <div><b>10 years</b><strong>Compressor &amp; motor promise</strong><p>Built to outlast trends, backed in writing.</p></div>
        <div><b>48 hours</b><strong>White-glove installation</strong><p>Certified engineers, floors protected, packaging taken away.</p></div>
        <div><b>One app</b><strong>Every appliance, one place</strong><p>Schedules, alerts and remote diagnosis from your phone.</p></div>
      </section>

      <section className="sec soft" aria-labelledby="reviews-title">
        <div className="wrap reviews">
          <div>
            <h2 id="reviews-title" className="h2">Owners' ratings</h2>
            <p className="score" style={{ marginTop: 12 }}>{REVIEWS.score}<small> / 5</small></p>
            <p className="note">Sample ratings for presentation</p>
            <ul className="bars" aria-label="Rating breakdown">
              {REVIEWS.bars.map(([s, pct]) => <li key={s}><span style={{ width: 28 }}>{s} ★</span><span className="track"><span className="fill" style={{ width: `${pct}%` }} /></span><span style={{ width: 36, textAlign: "right" }}>{pct}%</span></li>)}
            </ul>
          </div>
          <div className="quotes">
            {REVIEWS.quotes.map((q) => (
              <figure className="quote" key={q.name}>
                <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                <blockquote>{q.text}</blockquote>
                <figcaption><strong>{q.name}</strong> · {q.product}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
