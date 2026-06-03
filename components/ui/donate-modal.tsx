"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, CreditCard, Send, Sparkles, CheckCircle2 } from "lucide-react";

export function DonateModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState<string>("50");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-donate-modal", handleOpen);
    return () => window.removeEventListener("open-donate-modal", handleOpen);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setIsSuccess(false);
      setIsSubmitting(false);
      setName("");
      setEmail("");
      setCustomAmount("");
      setAmount("50");
    }, 300);
  };

  const selectAmount = (val: string) => {
    setAmount(val);
    setCustomAmount("");
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const finalAmount = customAmount || amount;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#163327]/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg overflow-hidden rounded-[2rem] bg-[#FAF7F2] border border-[#163327]/10 p-6 md:p-8 shadow-2xl z-10"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-xl text-gray-400 hover:text-[#163327] hover:bg-[#163327]/5 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-[#163327]/5 flex items-center justify-center text-[#163327]">
                    <Heart size={20} className="fill-current animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#163327] uppercase tracking-tight">
                      Support a Student
                    </h3>
                    <p className="text-[10px] font-black text-[#B56C4D] uppercase tracking-wider">
                      Empower the Gurage Zone
                    </p>
                  </div>
                </div>

                {/* Amount Tiers */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    Select Donation Amount (USD)
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {["15", "30", "50", "100"].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => selectAmount(val)}
                        className={`py-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                          amount === val
                            ? "bg-[#163327] border-[#163327] text-[#FAF7F2] shadow-md scale-[1.02]"
                            : "bg-white border-[#163327]/10 text-gray-600 hover:border-[#163327]/30"
                        }`}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div className="relative mt-1">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-gray-400">
                      $
                    </span>
                    <input
                      type="number"
                      placeholder="Enter custom amount"
                      value={customAmount}
                      onChange={handleCustomChange}
                      className="w-full bg-white border border-[#163327]/10 rounded-xl py-3 pl-8 pr-4 text-xs font-light focus:outline-none focus:border-[#163327] text-[#1A1A1A]"
                      min="1"
                    />
                  </div>
                </div>

                {/* Form Fields */}
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    Your Information
                  </span>
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-[#163327]/10 rounded-xl py-3 px-4 text-xs font-light focus:outline-none focus:border-[#163327] text-[#1A1A1A]"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-[#163327]/10 rounded-xl py-3 px-4 text-xs font-light focus:outline-none focus:border-[#163327] text-[#1A1A1A]"
                  />
                </div>

                {/* Payment Methods */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    Select Payment Method
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "card", label: "Credit Card" },
                      { id: "paypal", label: "PayPal" },
                      { id: "crypto", label: "Crypto" },
                    ].map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`py-2.5 rounded-xl text-[10px] font-black transition-all border uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer ${
                          paymentMethod === method.id
                            ? "bg-[#163327]/5 border-[#163327] text-[#163327]"
                            : "bg-white border-[#163327]/10 text-gray-400"
                        }`}
                      >
                        <CreditCard size={12} />
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#163327] text-[#FAF7F2] font-bold uppercase text-xs tracking-widest transition-all duration-300 hover:bg-[#163327]/90 shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-[#FAF7F2] border-t-transparent rounded-full animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Send size={13} />
                      <span>Donate ${finalAmount || "0"} Now</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-10 gap-5"
              >
                <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center animate-bounce">
                  <CheckCircle2 size={36} className="stroke-[2.5]" />
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-[#163327] uppercase tracking-tight flex items-center justify-center gap-1.5">
                    Thank You, {name}! <Sparkles size={18} className="text-[#CFA151]" />
                  </h3>
                  <p className="text-[10px] font-black text-[#B56C4D] uppercase tracking-wider mt-1">
                    Your contribution of ${finalAmount} makes a difference
                  </p>
                </div>

                <p className="text-xs sm:text-sm font-light text-gray-500 leading-relaxed max-w-sm">
                  We have sent details and updates to <strong className="text-[#163327]">{email}</strong>. Every dollar built towards school construction helps empower a student's learning future.
                </p>

                <button
                  onClick={handleClose}
                  className="px-8 py-3 bg-[#163327] hover:bg-[#163327]/90 rounded-full text-xs font-bold uppercase tracking-wider text-[#FAF7F2] transition-all cursor-pointer mt-4 shadow-md"
                >
                  Close Window
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
