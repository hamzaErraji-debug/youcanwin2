/* ── React & Icons Imports ── */
import React from "react";
import { FiZap, FiHeart, FiShare2, FiUsers, FiGift, FiBell, FiDownload, FiLayers, FiGlobe, FiCheck, FiArrowRight } from "react-icons/fi";
import { GiGamepad } from "react-icons/gi";
import { BiBarChartAlt2 } from "react-icons/bi";
import { MdQrCode } from "react-icons/md";
import { IoMdAlbums } from "react-icons/io";
import { FaServer } from "react-icons/fa";

/* ── Icons Mapping ── */
const Icons = {
  Zap: FiZap,
  Heart: FiHeart,
  Share: FiShare2,
  QrCode: MdQrCode,
  Users: FiUsers,
  GamePad: GiGamepad,
  BarChart: BiBarChartAlt2,
  Gift: FiGift,
  Bell: FiBell,
  Download: FiDownload,
  Layers: FiLayers,
  Arrow: FiArrowRight,
  Check: FiCheck,
  Globe: FiGlobe,
  Album: IoMdAlbums,
  Server: FaServer,
};


const benefits = [
  { Icon: Icons.Zap, title: "Engagement immédiat", desc: "Chaque produit devient une opportunité de jeu" },
  { Icon: Icons.Heart, title: "Fidélisation naturelle", desc: "Les clients reviennent pour compléter leur collection" },
  { Icon: Icons.Share, title: "Viralité organique", desc: "Les fans partagent et échangent entre eux" },
];

function GreenBanner() {
  return (
    <section className="ycw relative overflow-hidden py-16 px-6" style={{ background:"linear-gradient(135deg,#14532d 0%,#16a34a 60%,#15803d 100%)" }}>
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"radial-gradient(circle,rgba(255,255,255,0.06) 1px,transparent 1px)",
        backgroundSize:"28px 28px", pointerEvents:"none",
      }}/>
      <div style={{
        position:"absolute", top:"-40%", right:"-10%",
        width:500, height:500, borderRadius:"50%",
        background:"radial-gradient(circle,rgba(255,255,255,0.08) 0%,transparent 65%)",
        pointerEvents:"none",
      }}/>
      <div className="relative max-w-5xl mx-auto text-center">
        <h2 className=" font-black text-white leading-[1.1] mb-3 anim-up"
            style={{ fontSize:"clamp(1.6rem,3.2vw,2.2rem)" }}>
          Transformez vos ventes en expérience mémorable
        </h2>
        <p className="text-green-200 text-[15px] mb-12 anim-up" style={{ animationDelay:".1s" }}>
          YouCanWin offre à vos clients plus qu'un produit : une expérience interactive<br/>complète autour du football
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {benefits.map(({ Icon, title, desc }, i) => (
            <div key={title} className="benefit-card rounded-2xl p-6 text-center anim-up"
                 style={{
                   animationDelay:`${0.15 + i * 0.1}s`,
                   background:"rgba(255,255,255,0.1)",
                   border:"1px solid rgba(255,255,255,0.18)",
                   backdropFilter:"blur(10px)",
                 }}>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4"
                   style={{ background:"rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.2)" }}>
                <span className="text-white text-xl"><Icon /></span>
              </div>
              <h3 className=" text-white font-bold text-[15px] mb-1.5">{title}</h3>
              <p className="text-green-200 text-[13px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const backofficeFeatures = [
  { Icon: Icons.QrCode,   title: "Générateur QR Codes",  desc: "Créez et téléchargez vos QR codes uniques en masse" },
  { Icon: Icons.Users,    title: "CRM Participants",      desc: "Collectez et gérez vos participants avec segmentation avancée" },
  { Icon: Icons.GamePad,  title: "Configuration jeux",   desc: "Paramétrez entièrement vos jeux : règles, lots, durée, visuels" },
  { Icon: Icons.BarChart, title: "Analytics temps réel", desc: "Suivez vos KPIs : scans, conversions, engagement, ROI" },
  { Icon: Icons.Gift,     title: "Gestion des lots",     desc: "Référencez vos récompenses et gérez les tirages en tout" },
  { Icon: Icons.Bell,     title: "Notifications",        desc: "Envoyez des push, emails et SMS à vos participants" },
  { Icon: Icons.Download, title: "Export données",       desc: "Téléchargez vos données en CSV, Excel ou via API" },
  { Icon: Icons.Layers,   title: "Multi-campagnes",      desc: "Gérez plusieurs campagnes simultanément" },
];

function BackofficeSection() {
  return (
    <section className="ycw bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-center mb-5 anim-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-green-200 bg-green-50">
            <span className="text-green-600"><Icons.Check /></span>
            <span className="text-green-700 text-xs font-semibold">Backoffice tout-en-un</span>
          </div>
        </div>

        <div className="text-center mb-4 anim-up" style={{ animationDelay:".08s" }}>
          <h2 className=" font-black text-gray-900 leading-[1.1] mb-3"
              style={{ fontSize:"clamp(1.75rem,3.2vw,2.5rem)" }}>
            Gérez tout depuis une interface unique
          </h2>
          <p className="text-gray-500 text-[15px] max-w-lg mx-auto leading-relaxed">
            Notre backoffice intuitif vous permet de créer, configurer et piloter vos campagnes en toute autonomie
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 mb-10">
          {backofficeFeatures.map(({ Icon, title, desc }, i) => (
            <div key={title} className="cursor-pointer hover:scale-[110%] hover:transition hover:duration-300 rounded-2xl p-5 anim-up"
                 style={{
                   animationDelay:`${0.05 + i * 0.06}s`,
                   border:"1.5px solid #f3f4f6",
                   background:"#fafafa",
                 }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 text-green-600"
                   style={{ background:"#f0fdf4", border:"1px solid #bbf7d0" }}>
                <Icon />
              </div>
              <p className="text-gray-900 text-[13px] font-bold leading-snug mb-1">{title}</p>
              <p className="text-gray-400 text-[12px] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center anim-up" style={{ animationDelay:".6s" }}>
          <button className="cursor-pointer hover:scale-[106%] hover:opacity-85 hover:transition hover:duration-300 flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-white text-sm font-bold"
                  style={{
                    background:"linear-gradient(135deg,#16a34a 0%,#15803d 100%)",
                    boxShadow:"0 4px 18px rgba(22,163,74,0.32)",
                  }}>
            Demander un accès au backoffice
            <Icons.Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}


const stats = [
  { Icon: Icons.Users,  value: "De 5 à 5 mds",       label: "Utilisateurs" },
  { Icon: Icons.QrCode, value: "Volume annuel",       label: "QR Codes" },
  { Icon: Icons.Globe,  value: "Jusqu'à mondial",     label: "Couverture" },
  { Icon: Icons.Album,  value: "Entièrement au choix",label: "Albums" },
  { Icon: Icons.Server, value: "Cloud ou On-Premise", label: "Infrastructure" },
];

function StatsStrip() {
  return (
    <section className="bg-white border-t border-gray-100 py-10 px-6 ">
      <div className="max-w-5xl mx-auto">
        <div className="cursor-pointer  grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map(({ Icon, value, label }, i) => (
            <div key={label} className=" hover:scale-[110%] hover:transition hover:duration-300 flex flex-col items-center text-center anim-up"
                 style={{ animationDelay:`${0.05 + i * 0.08}s` }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 text-green-600"
                   style={{ background:"#f0fdf4", border:"1px solid #bbf7d0" }}>
                <Icon />
              </div>
              <p className="text-gray-900 text-[11px] font-bold leading-snug">{label}</p>
              <p className="text-gray-400 text-[11px] leading-snug mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export default function YouCanWinMarketing() {
  return (
    <>
      

      <div>
        <GreenBanner />
        <BackofficeSection />
        <StatsStrip />
      </div>
    </>
  );
}