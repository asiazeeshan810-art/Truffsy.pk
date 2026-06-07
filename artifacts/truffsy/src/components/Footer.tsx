import { motion } from "framer-motion";
import { MessageCircle, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden" style={{ background: "#060606", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full blur-3xl opacity-6" style={{ background: "radial-gradient(circle, #E8500A, transparent)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo-icon.jpg" alt="TRUFFSY" className="w-12 h-12 rounded-full object-cover ring-2 ring-orange/30" />
              <span className="text-white font-bold text-2xl tracking-widest font-display">TRUFFSY</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Where luxury meets flavor. Premium burgers, specialty coffee, and truffle-inspired creations at Cloud Tower, B-17 Islamabad.
            </p>
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-orange flex-shrink-0" />
              <span className="text-white/40 text-sm">Cloud Tower, B-17, Islamabad, Pakistan</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Phone size={14} className="text-orange flex-shrink-0" />
              <span className="text-white/40 text-sm">0309-2020200</span>
            </div>
          </div>

          <div>
            <p className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Quick Links</p>
            <div className="space-y-3">
              {[["About", "#about"], ["Menu", "#menu"], ["Gallery", "#gallery"], ["Reviews", "#reviews"], ["Contact", "#contact"]].map(([label, href]) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="block text-white/40 hover:text-orange transition-colors text-sm cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Hours</p>
            <div className="space-y-2 text-sm text-white/40">
              <p>Monday – Sunday</p>
              <p>12:00 PM – 12:00 AM</p>
            </div>
            <div className="mt-6">
              <p className="text-white font-semibold text-sm tracking-wider uppercase mb-3">Order Now</p>
              <button
                onClick={() => window.open("https://wa.me/923092020200", "_blank")}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm cursor-pointer transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 4px 16px rgba(37,211,102,0.25)" }}
              >
                <MessageCircle size={16} />
                WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-white/6 gap-4">
          <p className="text-white/25 text-xs">© 2025 TRUFFSY · All Rights Reserved · Cloud Tower, B-17 Islamabad</p>
          <p className="text-white/20 text-xs">Crafted with <span className="text-orange">♥</span> for luxury dining</p>
        </div>
      </div>
    </footer>
  );
}
