import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, AlertCircle, CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface CheckoutProps { onClose: () => void; }

interface FormData {
  fullName: string; phone: string; address: string;
  houseNumber: string; area: string; city: string; instructions: string;
}

const empty: FormData = { fullName: "", phone: "", address: "", houseNumber: "", area: "", city: "", instructions: "" };

export default function Checkout({ onClose }: CheckoutProps) {
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState<FormData>(empty);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [placed, setPlaced] = useState(false);

  const required: (keyof FormData)[] = ["fullName", "phone", "address", "houseNumber", "area", "city"];

  const validate = () => {
    const errs: Partial<FormData> = {};
    for (const field of required) {
      if (!form[field].trim()) errs[field] = "Required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (items.length === 0) return;
    if (!validate()) return;
    const orderLines = items.map(i => `• ${i.name} x${i.quantity} = Rs. ${Number(i.price) * i.quantity}`).join("\n");
    const message = encodeURIComponent(
`🍔 *NEW ORDER — TRUFFSY*

*Customer Details:*
Name: ${form.fullName}
Phone: ${form.phone}
House No: ${form.houseNumber}
Address: ${form.address}
Area: ${form.area}
City: ${form.city}

*Order Items:*
${orderLines}

*Total: Rs. ${total}*
*Payment: Cash on Delivery (online payment available at doorstep)*
${form.instructions ? `\n*Special Instructions:*\n${form.instructions}` : ""}

_Order placed via TRUFFSY Website_`
    );
    window.open(`https://wa.me/923092020200?text=${message}`, "_blank");
    setPlaced(true);
    setTimeout(() => {
      clearCart();
      onClose();
    }, 2000);
  };

  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors(er => ({ ...er, [k]: undefined }));
  };

  const fields: { key: keyof FormData; label: string; placeholder: string; required?: boolean; half?: boolean }[] = [
    { key: "fullName", label: "Full Name", placeholder: "Your full name", required: true },
    { key: "phone", label: "Phone Number", placeholder: "03XX-XXXXXXX", required: true },
    { key: "houseNumber", label: "House Number", placeholder: "House / Flat no.", required: true, half: true },
    { key: "area", label: "Area", placeholder: "Area / Sector", required: true, half: true },
    { key: "address", label: "Complete Address", placeholder: "Street, block, full address", required: true },
    { key: "city", label: "City", placeholder: "City", required: true, half: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-8 overflow-y-auto"
      style={{ background: "rgba(150,50,0,0.85)", backdropFilter: "blur(16px)" }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const }}
        className="w-full max-w-lg rounded-3xl overflow-hidden mb-8"
        style={{ background: "var(--t-orange-dark)", border: "1px solid rgba(255,255,255,0.12)" }}
      >
        <div className="flex items-center justify-between p-6" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <h2 className="text-white font-bold text-xl">Delivery Details</h2>
          <button onClick={onClose} aria-label="Close checkout" className="text-white/50 hover:text-white cursor-pointer transition-colors">
            <X size={22} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {placed ? (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="p-12 text-center">
              <div className="text-7xl mb-5">🎉</div>
              <CheckCircle size={28} className="text-green-300 mx-auto mb-4" />
              <h3 className="text-white text-2xl font-bold mb-3">Order Placed!</h3>
              <p className="text-white/60 text-sm leading-relaxed">Opening WhatsApp to confirm your order with TRUFFSY...</p>
            </motion.div>
          ) : (
            <motion.div key="form" className="p-6">
              <div className="rounded-2xl p-4 mb-5 flex items-start gap-3" style={{ background: "rgba(255,255,255,0.1)" }}>
                <AlertCircle size={16} className="text-white flex-shrink-0 mt-0.5" />
                <p className="text-white/75 text-xs leading-relaxed">
                  <span className="text-white font-semibold">Important:</span> Orders are confirmed through WhatsApp. Please review your details carefully before placing your order.
                </p>
              </div>

              <div className="mb-5">
                <p className="text-white/55 text-xs font-medium uppercase tracking-wider mb-3">Order Summary</p>
                <div className="space-y-2 max-h-32 overflow-y-auto scrollbar-thin">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-white/65">{item.name} × {item.quantity}</span>
                      <span className="text-white font-semibold">Rs. {Number(item.price) * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                  <span className="text-white font-semibold">Total</span>
                  <span className="text-white font-bold text-lg">Rs. {total}</span>
                </div>
                <p className="text-white/35 text-xs mt-1">Payment: Cash on Delivery</p>
              </div>

              <div className="rounded-2xl p-4 mb-5 flex items-start gap-3" style={{ background: "rgba(37,211,102,0.12)", border: "1px solid rgba(37,211,102,0.3)" }}>
                <MessageCircle size={16} className="text-green-300 flex-shrink-0 mt-0.5" />
                <p className="text-white/80 text-xs leading-relaxed">
                  <span className="text-white font-semibold">Prefer to pay online?</span> No problem — you can pay online right at your doorstep when the delivery arrives. Just let our rider know.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {fields.map(f => (
                  <div key={f.key} className={f.half ? "" : "col-span-2"}>
                    <label className="text-white/55 text-xs font-medium tracking-wide block mb-1.5">
                      {f.label} {f.required && <span className="text-white">*</span>}
                    </label>
                    <input
                      value={form[f.key]}
                      onChange={set(f.key)}
                      placeholder={f.placeholder}
                      className={`w-full rounded-xl px-4 py-3 text-white text-sm outline-none transition-all duration-200 placeholder-white/30 ${
                        errors[f.key] ? "ring-1 ring-red-400" : ""
                      }`}
                      style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.15)" }}
                    />
                    {errors[f.key] && <p className="text-red-300 text-xs mt-1">{errors[f.key]}</p>}
                  </div>
                ))}
                <div className="col-span-2">
                  <label className="text-white/55 text-xs font-medium tracking-wide block mb-1.5">Special Instructions</label>
                  <textarea
                    value={form.instructions}
                    onChange={set("instructions")}
                    placeholder="Any special requests, allergies, or notes..."
                    rows={3}
                    className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none resize-none placeholder-white/30"
                    style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.15)" }}
                  />
                </div>
              </div>

              <motion.button
                onClick={handleSubmit}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full flex items-center justify-center gap-3 mt-6 py-4 rounded-2xl font-bold text-base cursor-pointer"
                style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 8px 32px rgba(37,211,102,0.25)" }}
              >
                <MessageCircle size={20} />
                Place Order via WhatsApp
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
