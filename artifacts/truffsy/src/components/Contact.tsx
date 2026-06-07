import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const openWhatsApp = () => {
    window.open("https://wa.me/923092020200?text=Hello%20TRUFFSY!%20I'd%20like%20to%20inquire%20about%20your%20menu.", "_blank");
  };

  const info = [
    { icon: <MapPin size={20} className="text-orange" />, title: "Location", lines: ["Cloud Tower, B-17", "Islamabad, Pakistan"] },
    { icon: <Clock size={20} className="text-orange" />, title: "Opening Hours", lines: ["Monday – Sunday", "12:00 PM – 12:00 AM"] },
    { icon: <Phone size={20} className="text-orange" />, title: "Contact", lines: ["0309-2020200", "Available on WhatsApp"] },
  ];

  return (
    <section id="contact" className="py-28 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0D0D0D 0%, #080808 100%)" }}>
      <div className="absolute top-0 left-0 right-0 section-divider" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-8 pointer-events-none" style={{ background: "radial-gradient(circle, #E8500A, transparent)" }} />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-16"
          >
            <p className="text-orange text-sm tracking-[0.3em] uppercase font-medium mb-4">Visit Us</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-4">
              Find <span className="text-gradient-orange">TRUFFSY</span>
            </h2>
            <p className="text-white/50 max-w-lg mx-auto">Come experience the luxury in person, or order from wherever you are.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-10">
            <motion.div
              variants={{ hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } }}
              className="space-y-5"
            >
              {info.map(item => (
                <div key={item.title} className="luxury-card p-6 flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(232,80,10,0.1)", border: "1px solid rgba(232,80,10,0.15)" }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white/50 text-xs tracking-wider uppercase font-medium mb-1">{item.title}</p>
                    {item.lines.map(line => (
                      <p key={line} className="text-white font-medium">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              <motion.button
                onClick={openWhatsApp}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl font-bold text-lg tracking-wide cursor-pointer transition-all duration-300"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 8px 32px rgba(37,211,102,0.3)" }}
              >
                <MessageCircle size={22} />
                Chat on WhatsApp
              </motion.button>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } }}
            >
              <div className="luxury-card p-8 h-full flex flex-col gap-6">
                <div>
                  <p className="text-orange text-sm tracking-[0.3em] uppercase font-medium mb-3">Order Info</p>
                  <h3 className="section-title text-2xl text-white mb-4">Cash on Delivery</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    All orders are placed via WhatsApp and delivered with Cash on Delivery. No online payment required. Simple, fast, and trusted.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    ["🛒", "Add items to cart"],
                    ["📋", "Fill your delivery details"],
                    ["💬", "Order sent to WhatsApp"],
                    ["✅", "Confirmed & delivered to you"],
                  ].map(([icon, step], i) => (
                    <div key={step} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: "rgba(232,80,10,0.15)", color: "#E8500A" }}>
                        {i + 1}
                      </div>
                      <span className="text-sm mr-2">{icon}</span>
                      <span className="text-white/60 text-sm">{step}</span>
                    </div>
                  ))}
                </div>

                <div className="glass rounded-2xl p-5 mt-auto">
                  <p className="text-center text-white/40 text-xs leading-relaxed">
                    TRUFFSY · Cloud Tower · B-17 Islamabad · Pakistan<br />
                    <span className="text-orange">0309-2020200</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
