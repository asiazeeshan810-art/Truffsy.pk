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
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md flex flex-col"
              style={{ background: "#111111", borderLeft: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/8">
                <div className="flex items-center gap-3">
                  <ShoppingBag size={22} className="text-orange" />
                  <h2 className="text-white font-bold text-lg font-display">Your Cart</h2>
                  {count > 0 && (
                    <span className="bg-orange text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                      {count}
                    </span>
                  )}
                </div>
                <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors cursor-pointer p-1">
                  <X size={22} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center"
                  >
                    <div className="text-7xl mb-5">🛒</div>
                    <p className="text-white/50 text-lg font-medium mb-2">Your cart is empty</p>
                    <p className="text-white/30 text-sm mb-8">Add some premium items to get started</p>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        const el = document.querySelector("#menu");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="btn-orange px-6 py-3 rounded-full font-semibold cursor-pointer text-sm"
                    >
                      Browse Menu
                    </button>
                  </motion.div>
                ) : (
                  <AnimatePresence>
                    <div className="space-y-3">
                      {items.map(item => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          layout
                          className="glass rounded-2xl p-4 flex items-start gap-4"
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-semibold text-sm truncate">{item.name}</p>
                            <p className="text-white/40 text-xs mt-0.5">{item.category}</p>
                            <p className="text-orange font-bold mt-2">Rs. {Number(item.price) * item.quantity}</p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-orange/50 transition-all cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-white font-bold text-sm w-5 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-orange/50 transition-all cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-white/30 hover:text-red-400 transition-colors cursor-pointer ml-1"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </AnimatePresence>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-6 border-t border-white/8">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-white/60 font-medium">Total</span>
                    <span className="text-orange font-bold text-2xl font-display">Rs. {total}</span>
                  </div>
                  <button
                    onClick={() => { setShowCheckout(true); setIsOpen(false); }}
                    className="w-full btn-orange py-4 rounded-2xl font-bold text-base tracking-wide cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                  <p className="text-center text-white/25 text-xs mt-3">Cash on Delivery · WhatsApp Order</p>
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
