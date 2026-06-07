import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const openWhatsApp = () => {
    window.open("https://wa.me/923092020200?text=Hello%20TRUFFSY!%20I'd%20like%20to%20place%20an%20order.", "_blank");
  };

  const info = [
    { icon: <MapPin size={18} className="text-white" />, title: "Location", lines: ["Cloud Tower, B-17", "Islamabad, Pakistan"] },
    { icon: <Clock size={18} className="text-white" />, title: "Opening Hours", lines: ["Monday – Sunday", "12:00 PM – 12:00 AM"] },
    { icon: <Phone size={18} className="text-white" />, title: "Contact", lines: ["0309-2020200", "Available on WhatsApp"] },
  ];

  return (
    <section id="contact" className="py-28 relative overflow-hidden" style={{ background: "var(--t-orange)" }}>
      <div className="blob w-[450px] h-[450px] bg-white bottom-[-60px] right-[-80px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}
            className="text-center mb-14"
          >
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-semibold mb-3">Visit Us</p>
            <h2 className="section-title text-4xl md:text-5xl text-white mb-3">Find TRUFFSY</h2>
            <p className="text-white/65 max-w-lg mx-auto">Come experience the luxury in person, or order from wherever you are.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              variants={{ hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } }}
              className="space-y-4"
            >
              {info.map(item => (
                <div key={item.title} className="t-card p-5 flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,255,255,0.2)" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white/55 text-xs tracking-wider uppercase font-medium mb-1">{item.title}</p>
                    {item.lines.map(line => <p key={line} className="text-white font-medium text-sm">{line}</p>)}
                  </div>
                </div>
              ))}

              <motion.button
                onClick={openWhatsApp}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg cursor-pointer"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 8px 32px rgba(37,211,102,0.3)" }}
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </motion.button>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.7 } } }}
            >
              <div className="t-card p-8 h-full flex flex-col gap-6">
                <div>
                  <p className="text-white/60 text-xs tracking-[0.3em] uppercase font-semibold mb-3">How to Order</p>
                  <h3 className="section-title text-2xl text-white mb-4">Cash on Delivery</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    All orders are placed via WhatsApp and delivered with Cash on Delivery. No online payment required — simple, fast, and trusted.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    ["🛒", "Add items to your cart"],
                    ["📋", "Fill your delivery details"],
                    ["💬", "Order sent to WhatsApp"],
                    ["✅", "Confirmed & delivered to you"],
                  ].map(([icon, step], i) => (
                    <div key={step} className="flex items-center gap-3">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-orange-600"
                        style={{ background: "white" }}
                      >
                        {i + 1}
                      </div>
                      <span className="text-lg">{icon}</span>
                      <span className="text-white/65 text-sm">{step}</span>
                    </div>
                  ))}
                </div>

                <div className="t-card rounded-2xl p-4 mt-auto text-center" style={{ background: "rgba(0,0,0,0.15)" }}>
                  <p className="text-white/50 text-xs leading-relaxed">
                    TRUFFSY · Cloud Tower · B-17 Islamabad · Pakistan<br />
                    <span className="text-white font-semibold">0309-2020200</span>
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
