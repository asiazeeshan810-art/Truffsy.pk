import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { ShoppingCart, Menu, X, Phone } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { count, setIsOpen } = useCart();
  const [location, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Our Story", href: "/story" },
    { label: "Contact", href: "/contact" },
  ];

  const navigate = (href: string) => {
    setMobileOpen(false);
    setLocation(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        className={`w-full transition-all duration-400 ${
          scrolled ? "navbar-blur shadow-lg py-3" : "bg-transparent py-4"
        }`}
        style={{ borderBottom: scrolled ? "1px solid rgba(255,255,255,0.1)" : "none" }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => navigate("/")} className="flex items-center gap-2.5 group cursor-pointer">
            <img
              src="/logo-icon.jpg"
              alt="TRUFFSY"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-white/30 group-hover:ring-white/60 transition-all duration-300"
            />
            <span className="text-white font-bold text-lg tracking-widest">TRUFFSY</span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {links.map(link => (
              <button
                key={link.href}
                onClick={() => navigate(link.href)}
                className={`relative transition-colors duration-200 text-sm font-medium cursor-pointer ${
                  location === link.href ? "text-white" : "text-white/85 hover:text-white"
                }`}
              >
                {link.label}
                {location === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-white"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href="tel:03092020200"
              className="hidden lg:flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              <Phone size={14} />
              0309-2020200
            </a>
            <button
              onClick={() => setIsOpen(true)}
              className="relative btn-white px-4 py-2 rounded-full flex items-center gap-2 text-sm cursor-pointer"
            >
              <ShoppingCart size={15} />
              <span>Cart</span>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-orange-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                >
                  {count}
                </motion.span>
              )}
            </button>
            <button
              className="md:hidden text-white p-1.5 cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[60px] left-0 right-0 z-40 flex flex-col gap-1 p-4"
            style={{ background: "rgba(200,70,0,0.97)", backdropFilter: "blur(20px)" }}
          >
            {links.map(link => (
              <button
                key={link.href}
                onClick={() => navigate(link.href)}
                className={`text-base font-medium py-3 px-4 rounded-xl transition-colors text-left cursor-pointer ${
                  location === link.href ? "text-white bg-white/15" : "text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
