import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { GiTrophy } from "react-icons/gi";

const Icons = {
  Twitter: () => <FaTwitter />,
  LinkedIn: () => <FaLinkedin />,
  Instagram: () => <FaInstagram />,
  Trophy: () => <GiTrophy />,
};

function Footer() {
  const quickLinks = ["Nos offres", "Nos jeux", "Album 2025", "À propos"];
  const legalLinks = ["privacy@youcanwin.fr", "Mentions légales", "CGU / CGV", "Cookies"];

  return (
    <footer className="ycw bg-white border-t border-gray-100 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#16a34a" }}>
                <Icons.Trophy />
              </div>
              <span className="ycw-display font-black text-gray-900 text-base">Youcanwin</span>
            </div>

            <p className="text-gray-400 text-[13px] leading-relaxed mb-4">
              Plateforme de jeux digitaux pour engager vos consommateurs autour du football en point d'achat physique.
            </p>

            <div className="flex gap-3">
              {[Icons.Twitter, Icons.Instagram, Icons.LinkedIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-green-600 transition-colors"
                  style={{ background: "#f3f4f6" }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="ycw-display font-bold text-gray-900 text-sm mb-4">Liens rapides</p>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-gray-400 text-[13px] hover:text-green-600 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="ycw-display font-bold text-gray-900 text-sm mb-4">Contact & légal</p>
            <ul className="space-y-2.5">
              {legalLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-gray-400 text-[13px] hover:text-green-600 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-400 text-[12px]">© 2025 Youcanwin. Tous droits réservés.</p>

          <p className="text-gray-300 text-[12px] flex items-center gap-1.5">
            <span>Site réalisé par</span>
            <a href="#" className="text-green-600 font-semibold hover:underline">
              Agency VOID
            </a>
            <span>— grand-sport.pro</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;