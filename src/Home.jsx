import { useState } from "react";
import { FiArrowRight, FiSettings, FiAward, FiGrid } from "react-icons/fi";
import { BsQrCode, BsLightningChargeFill } from "react-icons/bs";
import { MdOutlineSportsFootball } from "react-icons/md";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { RiTrophyLine } from "react-icons/ri";
import YouCanWinSections from "./components/YouCanWinSections";
import YouCanWinMarketing from "./components/YouCanWinMarketing";
import YouCanWinBottom from "./components/YouCanWinBottom";

/* ─── Phone mockup ─── */
function PhoneMockup() {
  const cards = Array.from({ length: 9 });
  return (
    <div className="relative mx-auto" style={{ width: 320 }}>
      <div
        className="relative rounded-[36px] overflow-hidden"
        style={{
          background: "#111827",
          border: "4px solid #1f2937",
          boxShadow: "0 40px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
       

        {/* App green header */}
        <div className="px-8 py-10 " style={{ background: "#15803d" }}>
          <p className="text-green-200 text-[9px] font-bold uppercase tracking-widest mb-0.5">
            Album Digital 2025
          </p>
          <h3 className="text-white text-[22px] font-black leading-tight">Ma Collection</h3>
          <div className="flex gap-5 mt-2.5">
            {[["127", "Cartes"], ["76%", "Complet"], ["#12", "Rang"]].map(([val, lbl]) => (
              <div key={lbl}>
                <p className="text-white text-sm font-black leading-none">{val}</p>
                <p className="text-green-200 text-[9px] mt-0.5">{lbl}</p>
              </div>
            ))}
          </div>
        </div>

        {/* QR scan floating pill */}
        <div
          className="absolute top-[72px] right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl z-10"
          style={{ background: "white", boxShadow: "0 4px 14px rgba(0,0,0,0.14)" }}
        >
          <BsQrCode size={12} className="text-green-600" />
          <div>
            <p className="text-[9px] font-black text-gray-900 leading-none">Scan QR Code</p>
            <p className="text-[8px] text-gray-400 leading-none">Débloquer une carte</p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-3 gap-2 p-3.5" style={{ background: "#f3f4f6", minHeight: 196 }}>
          {cards.map((_, i) => (
            <div
              key={i}
              className="rounded-xl aspect-square flex items-center justify-center"
              style={{
                background: i < 5 ? "linear-gradient(135deg,#d1fae5,#bbf7d0)" : "#e5e7eb",
                border: i < 5 ? "1.5px solid #86efac" : "1.5px solid #d1d5db",
              }}
            >
            </div>
          ))}
        </div>

        {/* Bottom nav */}
        <div className="flex justify-around items-center px-4 py-3 border-t border-gray-200" style={{ background: "white" }}>
          {[[FiGrid, true], [RiTrophyLine, false], [HiOutlineDeviceMobile, false]].map(
            ([Icon, active], i) => (
              <Icon key={i} size={18} className={active ? "text-green-600" : "text-gray-300"} />
            )
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Hero Section ─── */
export default function Home() {
  return (
    <>
    <section className="relative overflow-hidden bg-white py-20  w-[97%] mx-auto">
      <div className="relative max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        {/* LEFT COPY */}
        <div className="flex-1 max-w-135">
          

          {/* Headline */}
          <h1 className="font-black text-gray-900 leading-[1.04] mb-5 text-4xl lg:text-6xl">
            Transformez<br />
            chaque <span className="text-green-600">produit</span><br />
            en expérience<br />
            de jeu
          </h1>

          {/* Sub copy */}
          <p className="text-gray-500 text-[15px] leading-relaxed mb-8 max-w-md">
            YouCanWin connecte vos marques aux fans de football à travers des mécaniques de gamification innovantes.{" "}
            <strong className="font-semibold text-gray-700">Codes QR, cartes digitales, défis et récompenses.</strong>
          </p>

          <div className="flex justify-between mb-5 max-w-112.5">
            <div className="flex flex-col text-[26px] text-green-600 font-bold">
                    500k+
                    <span className="text-[12px] mt-3 text-black font-normal">
                        interactions/mois
                    </span>
            </div>
            <div className="flex flex-col text-[26px] text-red-600 font-bold">
                    50+
                    <span className="text-[12px] mt-3 text-black font-normal">
                        Marques actives
                    </span>
            </div>
            <div className="flex flex-col text-[26px] text-green-600 font-bold">
                    x 3.5
                    <span className="text-[12px] mt-3 text-black font-normal">
                        ROI moyen
                    </span>
            </div>
          </div>

          {/* CTA Row */}
          <div className="flex flex-wrap gap-3 mb-10">
            <button className="flex cursor-pointer items-center gap-2.5 px-6 py-3.5 rounded-xl text-white text-sm font-bold"
              style={{ background: "linear-gradient(135deg,#16a34a 0%,#15803d 100%)", boxShadow: "0 4px 16px rgba(22,163,74,0.35)" }}>
              Voir la démo
              <FiArrowRight size={13} />
            </button>

            <button className="flex cursor-pointer items-center gap-2 px-5 py-3.5 rounded-xl text-gray-600 text-sm font-semibold border border-gray-200 bg-white">
              <FiSettings size={14} className="text-gray-400" />
              Comment ça marche
            </button>
          </div>
        </div>

        {/* RIGHT PHONE */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <PhoneMockup />
        </div>
      </div>
    </section>

    <YouCanWinSections/>  
    <YouCanWinMarketing/>
    <YouCanWinBottom/>  

    </>

  );
}