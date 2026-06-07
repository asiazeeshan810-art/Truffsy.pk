import { MessageCircle, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const scrollTo = (href: string) => {
    if (href === "#home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative pt-16 pb-8 overflow-hidden" style={{ background: "var(--t-footer)" }}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/logo-icon.jpg" alt="TRUFFSY" className="w-10 h-10 rounded-full object-cover ring-2 ring-white/25" />
              <span className="text-white font-bold text-xl tracking-widest">TRUFFSY</span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed mb-4">
              Premium gourmet burgers, specialty coffee, and truffle-inspired creations at Cloud Tower, B-17 Islamabad.
            </p>
            <div className="flex items-center gap-1.5 mb-1.5">
              <MapPin size={13} className="text-white/40 flex-shrink-0" />
              <span className="text-white/40 text-xs">Cloud Tower, B-17, Islamabad</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Phone size={13} className="text-white/40 flex-shrink-0" />
              <span className="text-white/40 text-xs">0309-2020200</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Quick Links</p>
            <div className="space-y-3">
              {[["Home", "#home"], ["Menu", "#menu"], ["Our Story", "#about"], ["Gallery", "#gallery"], ["Contact", "#contact"]].map(([label, href]) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="block text-white/45 hover:text-white/80 transition-colors text-sm cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Contact</p>
            <div className="space-y-2 text-sm text-white/45">
              <p>Cloud Tower, B-17 Islamabad</p>
              <p>0309-2020200</p>
              <p>Mon–Sun: 12PM – 12AM</p>
              <button
                onClick={() => window.open("https://wa.me/923092020200", "_blank")}
                className="text-white/70 hover:text-white transition-colors text-sm cursor-pointer"
              >
                WhatsApp us →
              </button>
            </div>
          </div>

          {/* Order Now */}
          <div>
            <p className="text-white font-semibold text-sm tracking-wider uppercase mb-5">Order Now</p>
            <p className="text-white/45 text-sm leading-relaxed mb-4">
              Browse our menu and place your order directly via WhatsApp. Cash on Delivery.
            </p>
            <button
              onClick={() => window.open("https://wa.me/923092020200", "_blank")}
              className="flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm cursor-pointer transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 4px 16px rgba(37,211,102,0.25)" }}
            >
              <MessageCircle size={15} />
              View Menu
            </button>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between pt-6 gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-white/25 text-xs">© 2025 TRUFFSY · All Rights Reserved · Cloud Tower, B-17 Islamabad</p>
          <p className="text-white/20 text-xs">Crafted with ♥ for luxury dining</p>
        </div>
      </div>
    </footer>
  );
}
