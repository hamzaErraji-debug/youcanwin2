/* ─── Inline SVG Icons ─── */
import {
  FiCheck,
  FiArrowRight,
  FiZap,
  FiUsers,
  FiShoppingBag,
  FiStar,
  FiClock,
  FiMail
} from "react-icons/fi";



const Icons = {
  Check: () => (
    <FiCheck/>
  ),
  Arrow: () => (
    <FiArrowRight/>
  ),
  Zap: () => (
   <FiZap/>
  ),
  Users: () => (
    <FiUsers/>
  ),
  Store: () => (
    <FiShoppingBag/>
  ),
  Star: () => (
    <FiStar/>
  ),
  Clock: () => (
    <FiClock/>
  ),
  Mail: () => (
    <FiMail/>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 011.04 1.18 2 2 0 013 .02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
    </svg>
  ),
  
};


const plans = [
  {
    name: "Starter",
    tag: "Entreprise locale",
    desc: "Idéal pour tester sur un marché",
    color: "#16a34a",
    popular: false,
    features: [
      "Jusqu'à 500 utilisateurs",
      "1 type de QR codes",
      "1 jeu au choix",
      "Accès admin basique (reporting)",
      "Hébergement cloud standard",
      "Support via email",
      "1 marque",
    ],
    cta: "Demander le tarif",
    ctaStyle: "outline",
  },
  {
    name: "Scale",
    tag: "Pour des campagnes d'envergure",
    desc: "Fonctionnez en résolution vos achats",
    color: "#ef4444",
    popular: true,
    features: [
      "Jusqu'à 500 000 utilisateurs",
      "Multi jeux (jusqu'à 5)",
      "Album Digital complet",
      "CRM Participants intégré",
      "Analytics et KPIs Poussés",
      "Support dédié (24h7)",
      "Jusqu'à 5 marques",
      "API REST disponible",
    ],
    cta: "Planifier une démo",
    ctaStyle: "filled",
  },
  {
    name: "Entreprise",
    tag: "Pour les grandes distributions",
    desc: "Déployez sur mesure avec votre équipe",
    color: "#16a34a",
    popular: false,
    features: [
      "Utilisateurs illimités",
      "Jeux illimités",
      "Applications mobiles dédiées",
      "Infrastructure personnalisée",
      "Intégrations sur mesure (ERP, POS)",
      "Développez avec votre marque",
      "Account manager dédié",
      "SLA garanti 99.9%",
      "Synchronisation shopping",
    ],
    cta: "Contactez-nous",
    ctaStyle: "outline",
  },
];

function PricingSection() {
  return (
    <section className="ycw bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 anim-up">
          <h2 className="ycw-display font-black text-gray-900 mb-2" style={{ fontSize: "clamp(1.7rem,3vw,2.3rem)" }}>
            Des formules adaptées à votre échelle
          </h2>
          <p className="text-gray-500 text-[15px]">Choisissez la solution qui correspond le mieux à votre ambition</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {plans.map(({ name, tag, desc, color, popular, features, cta, ctaStyle }, i) => (
            <div
              key={name}
              className={`plan-card relative rounded-2xl flex flex-col anim-up ${popular ? "popular-card" : ""}`}
              style={{
                animationDelay: `${0.1 + i * 0.1}s`,
                border: popular ? "2px solid #ef4444" : "1.5px solid #e5e7eb",
                background: popular ? "white" : "#fafafa",
                boxShadow: popular ? "0 20px 60px rgba(239,68,68,0.12)" : "none",
              }}
            >
              {popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full text-white text-[11px] font-bold" style={{ background: "#ef4444" }}>
                    Populaire
                  </span>
                </div>
              )}

              <div className="p-6 pb-4 border-b border-gray-100">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-xl mb-3" style={{ background: "#f0fdf4" }}>
                  <span style={{ color }}><Icons.Zap /></span>
                </div>
                <h3 className="ycw-display font-black text-gray-900 text-lg">{name}</h3>
                <p className="text-[11px] font-semibold mt-0.5" style={{ color }}>{tag}</p>
                <p className="text-gray-400 text-[12px] mt-1 leading-snug">{desc}</p>
              </div>

              <ul className="p-6 pt-4 flex-1 space-y-2.5">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[12px] text-gray-600">
                    <span className="shrink-0 mt-0.5 text-green-500"><Icons.Check /></span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="px-6 pb-6">
                <button
                  className="w-full cursor-pointer py-3 rounded-xl text-sm font-bold transition-all duration-200 plan-btn"
                  style={
                    ctaStyle === "filled"
                      ? { background: "linear-gradient(135deg,#ef4444,#dc2626)", color: "white", boxShadow: "0 4px 16px rgba(239,68,68,0.3)" }
                      : { background: "transparent", color: "#16a34a", border: "1.5px solid #16a34a" }
                  }
                >
                  {cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   SECTION 2 — Game Catalogue
══════════════════════════════════════════ */
const games = [
  {
    title: "Album Digital 2025",
    desc: "Collection de cartes, scan pour compléter & vote",
    tag: "Nouveau",
    bg: "linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)",
    image: "/image1.jpg",
  },
  {
    title: "Quiz Football",
    desc: "Engagez vos clients, Proposez vos Récompenses football",
    tag: "Populaire",
    bg: "linear-gradient(135deg,#1e3a2f 0%,#166534 100%)",
    big: true,
    image: "/image2.png",
  },
  {
    title: "L'ardoise digitale",
    desc: "Frappez sur votre écran pour Graver 700 lettres",
    tag: null,
    bg: "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)",
    image: "/image3.png",
  },
  {
    title: "Pronostics",
    desc: "Prédictions de résultats et classements",
    tag: null,
    bg: "linear-gradient(135deg,#0c1445 0%,#1a237e 100%)",
    image: "/image4.png",
  },
];

function GameCard({ title, desc, tag, bg, big, image }) {
  return (
    <div
      className="group relative rounded-2xl overflow-hidden flex flex-col justify-end cursor-pointer"
      style={{
        minHeight: big ? 220 : 180,
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >

      {/* Image */}
      {image && (
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      )}

      {/* Dark overlay on hover */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300" />

      {/* Texture overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle,rgba(255,255,255,0.04) 1px,transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Content */}
      <div className="relative p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        {tag && (
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-white text-[10px] font-bold mb-2"
            style={{ background: tag === "Populaire" ? "#ef4444" : "#16a34a" }}
          >
            {tag}
          </span>
        )}

        <p className="text-white text-sm font-bold">{title}</p>
        <p className="text-white/70 text-[11px] mt-1">{desc}</p>
      </div>
    </div>
  );
}


function CatalogueSection() {
  return (
    <section className="ycw bg-gray-50 py-20 px-6 border-t border-gray-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 anim-up">
          <h2 className="ycw-display font-black text-gray-900 text-[2rem] mb-2">Catalogue de jeux</h2>
          <p className="text-gray-500 text-[15px]">Des mécaniques éprouvées pour engager vos audiences</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {games.map((g) => <GameCard key={g.title} {...g} />)}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-gray-200">
          {[
            { Icon: Icons.Users, value: "500K+", label: "Participants & utilisateurs" },
            { Icon: Icons.Store, value: "50+",   label: "Marques partenaires" },
            { Icon: Icons.Star,  value: "98%",   label: "Taux de satisfaction" },
            { Icon: Icons.Clock, value: "24/7",  label: "Support disponible" },
          ].map(({ Icon, value, label }, i) => (
            <div key={label} className="flex flex-col items-center text-center anim-up" style={{ animationDelay: `${0.1 + i * 0.09}s` }}>
              <span className="text-gray-300 mb-2"><Icon /></span>
              <p className="ycw-display font-black text-gray-900 text-2xl leading-none mb-0.5">{value}</p>
              <p className="text-gray-400 text-[12px] leading-snug">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function CtaBanner() {
  return (
    <section className=" relative overflow-hidden py-16 px-6" style={{ background: "linear-gradient(135deg,#dc2626 0%,#ef4444 60%,#b91c1c 100%)" }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle,rgba(255,255,255,0.05) 1px,transparent 1px)",
        backgroundSize: "24px 24px", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", top: "-30%", right: "-5%", width: 450, height: 450, borderRadius: "50%",
        background: "radial-gradient(circle,rgba(255,255,255,0.07) 0%,transparent 65%)", pointerEvents: "none",
      }} />

      <div className="relative max-w-2xl mx-auto text-center anim-up">
        <h2 className=" font-black text-white mb-3" style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)" }}>
          Prêt à transformer votre marketing ?
        </h2>
        <p className="text-red-200 text-[15px] mb-8 leading-relaxed">
          Rejoignez des marques qui engagent leurs fans, fidèlisent leurs clients et boostent leurs ventes
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button className="cursor-pointer flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-sm"
            style={{ background: "white", color: "#dc2626" }}>
            Planifier une démo gratuite
            <Icons.Arrow />
          </button>
          <button className="cursor-pointer flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-sm"
            style={{ background: "rgba(255,255,255,0.12)", color: "white", border: "1.5px solid rgba(255,255,255,0.3)" }}>
            <Icons.Mail />
            Nous contacter
          </button>
        </div>
      </div>
    </section>
  );
}



/* ══════════════════════════════════════════
   ROOT EXPORT
══════════════════════════════════════════ */
export default function YouCanWinBottom() {
  return (
    <>
      <div>
        <PricingSection />
        <CatalogueSection />
        <CtaBanner />
      </div>
    </>
  );
}