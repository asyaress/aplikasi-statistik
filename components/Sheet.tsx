"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            className="fixed inset-0 z-[60] bg-black/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-label="Close overlay"
          />
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-[70] flex justify-center pb-3"
            initial={{ y: 480 }}
            animate={{ y: 0 }}
            exit={{ y: 480 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            <div className="w-full max-w-[430px] px-4">
              <div className="max-h-[82vh] overflow-hidden rounded-ios bg-card shadow-ios hairline border">
                <div className="flex items-center justify-between px-4 py-3 hairline border-b">
                  <div className="font-semibold">{title}</div>
                  <button
                    onClick={onClose}
                    className="rounded-full bg-white/70 p-2 hairline border"
                    aria-label="Close"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="overflow-y-auto overscroll-contain px-4 py-4 pb-7 max-h-[calc(82vh-62px)]">
                  {children}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
