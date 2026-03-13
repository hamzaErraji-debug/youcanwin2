import { FiZap, FiCheck, FiArrowRight } from "react-icons/fi";
import { BsCollection, BsTrophy, BsBarChart, BsCart, BsQrCode, BsUnlock, BsGift } from "react-icons/bs";
import { MdSportsSoccer } from "react-icons/md";



/* ── Features & Steps Data ── */
const features = [
  { Icon: FiZap, title: "Activation instantanée",  desc: "QR codes uniques sur chaque produit" },
  { Icon: BsCollection, title: "Collection digitale", desc: "Cartes de joueurs, raretés, échanges" },
  { Icon: BsTrophy, title: "Récompenses exclusives", desc: "Tirages au sort, lots partenaires, expériences VIP" },
  { Icon: BsBarChart, title: "Analytics avancés", desc: "Dashboard temps réel, insights consommateurs" },
];

const steps = [
  { Icon: BsCart, n:"1", title:"Achat produit", desc:"Le client achète votre produit en magasin", red:false },
  { Icon: BsQrCode, n:"2", title:"Scan QR Code", desc:"Il scanne le code sur l'emballage", red:false },
  { Icon: BsUnlock, n:"3", title:"Déblocage carte", desc:"Une carte digitale est débloquée", red:false },
  { Icon: MdSportsSoccer, n:"4", title:"Collection", desc:"Il complète sa collection", red:false },
  { Icon: BsGift, n:"5", title:"Récompenses", desc:"Participe aux tirages", red:true },
];

/* ── Feature Section ── */
function FeatureSection() {
  return (
    <section className=" bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-14">

        <div className="flex-1 flex justify-center lg:justify-start">
          <img src="./football.jpg" alt="football" className="w-100" />
        </div>

        <div className="flex-1 max-w-125">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-200 bg-green-50 mb-5">
            <span className="text-green-600"><FiCheck /></span>
            <span className="text-green-700 text-xs font-semibold">Solution complète</span>
          </div>

          <h2 className=" font-black text-gray-900 leading-[1.1] mb-4 text-[clamp(1.75rem,3vw,2.4rem)]">
            Le terrain de jeu digital<br/>de votre marque
          </h2>

          <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
            YouCanWin transforme vos produits en expériences interactives.
            Chaque achat devient une opportunité d'engagement avec vos consommateurs.
          </p>

          <ul className="space-y-4 mb-9">
            {features.map(({ Icon, title, desc }) => (
              <li key={title} className="feat-row flex items-start gap-3.5">
                <span className="shrink-0 mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center text-green-600 bg-green-50 border border-green-200">
                  <Icon />
                </span>
                <div>
                  <p className="text-gray-900 text-sm font-bold leading-snug">{title}</p>
                  <p className="text-gray-400 text-[13px] leading-snug mt-0.5">{desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <button className="cursor-pointer flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-white text-sm font-bold bg-red-600 hover:bg-red-700">
            Planifier une démo
            <FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Journey Section ── */
function JourneySection() {
  return (
    <section className=" bg-gray-50 py-20 px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h2 className=" font-black text-gray-900 text-[1.85rem] mb-2">
          Un parcours client simple et engageant
        </h2>
        <p className="text-gray-400 text-[15px]">De l'achat du produit à la récompense, en 5 étapes</p>

        <div className="relative flex flex-col md:flex-row items-start justify-between gap-8 md:gap-2 mt-10">
          <div
            className="hidden md:block absolute top-8 left-[8%] right-[8%] h-px bg-[repeating-linear-gradient(90deg,#d1d5db_0,#d1d5db_8px,transparent_8px,transparent_18px)] z-0"
          />

          {steps.map(({ Icon, n, title, desc, red }, i) => (
            <div key={title} className="step-card relative flex-1 flex flex-col items-center text-center">
              <div className="relative mb-3 cursor-pointer">
                <span
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white font-black text-[10px]"
                  style={{ background: red ? "#ef4444" : "#16a34a" }}
                >
                  {n}
                </span>
                <div className="step-icon w-16 h-16 rounded-2xl flex items-center justify-center text-green-600 bg-white border border-gray-200 shadow-sm">
                  <Icon />
                </div>
              </div>

              <p className="text-gray-900 text-sm font-bold leading-tight mb-1">{title}</p>
              <p className="text-gray-400 text-[12px] leading-snug max-w-27.5">{desc}</p>

              {i < steps.length - 1 && (
                <div className="hidden md:flex absolute -right-3.5 top-6 w-7 h-7 rounded-full bg-white border border-gray-200 items-center justify-center text-gray-400 shadow-sm">
                  <FiArrowRight />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Export ── */
export default function YouCanWinSections() {
  return (
    <>
      <div>
        <FeatureSection />
        <JourneySection />
      </div>
    </>
  );
}