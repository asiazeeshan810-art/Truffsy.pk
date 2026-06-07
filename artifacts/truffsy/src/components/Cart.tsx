import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Checkout from "./Checkout";

export default function Cart() {
  const { items, isOpen, setIsOpen, removeItem, updateQty, total, count } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
              style={{ background: "rgba(150,50,0,0.7)", backdropFilter: "blur(8px)" }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col"
              style={{ background: "var(--t-orange-dark)", borderLeft: "1px solid rgba(255,255,255,0.1)" }}
            >
              <div className="flex items-center justify-between p-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                <div className="flex items-center gap-3">
                  <ShoppingBag size={20} className="text-white" />
                  <h2 className="text-white font-bold text-lg">Your Cart</h2>
                  {count > 0 && (
                    <span className="bg-white text-orange-600 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </div>
                <button onClick={() => setIsOpen(false)} aria-label="Close cart" className="text-white/50 hover:text-white transition-colors cursor-pointer">
                  <X size={22} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center"
                  >
                    <div className="text-7xl mb-5">🛒</div>
                    <p className="text-white font-semibold text-lg mb-2">Your cart is empty</p>
                    <p className="text-white/50 text-sm mb-7">Add some premium items to get started</p>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        const el = document.querySelector("#menu");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="btn-white px-6 py-3 rounded-full font-semibold text-sm cursor-pointer"
                    >
                      Browse Menu
                    </button>
                  </motion.div>
                ) : (
                  <div className="space-y-3">
                    <AnimatePresence>
                      {items.map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          layout
                          className="t-card p-4 flex items-start gap-3"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-semibold text-sm truncate">{item.name}</p>
                            <p className="text-white/45 text-xs mt-0.5">{item.category}</p>
                            <p className="text-white font-bold mt-1.5 text-sm">Rs. {Number(item.price) * item.quantity}</p>
                          </div>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-all cursor-pointer"
                              style={{ background: "rgba(255,255,255,0.12)" }}
                            >
                              <Minus size={11} />
                            </button>
                            <span className="text-white font-bold text-sm w-5 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-all cursor-pointer"
                              style={{ background: "rgba(255,255,255,0.12)" }}
                            >
                              <Plus size={11} />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name} from cart`}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white/30 hover:text-red-300 transition-colors cursor-pointer ml-0.5"
                            >
                              <Trash2 size={11} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-5" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/65 font-medium">Total</span>
                    <span className="text-white font-bold text-2xl">Rs. {total}</span>
                  </div>
                  <button
                    onClick={() => { setShowCheckout(true); setIsOpen(false); }}
                    className="w-full btn-white py-4 rounded-2xl font-bold text-base cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                  <p className="text-center text-white/35 text-xs mt-3">Cash on Delivery · WhatsApp Order</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {showCheckout && <Checkout onClose={() => setShowCheckout(false)} />}
    </>
  );
}
