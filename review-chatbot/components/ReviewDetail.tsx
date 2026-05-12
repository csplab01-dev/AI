"use client";

import { X, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  content: string;
}

interface ReviewDetailProps {
  isOpen: boolean;
  onClose: () => void;
  reviews: Review[];
}

export default function ReviewDetail({ isOpen, onClose, reviews }: ReviewDetailProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 top-16 bg-white rounded-t-[40px] z-[101] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-8 py-6 border-b bg-white sticky top-0 z-10">
              <h2 className="text-[22px] font-extrabold text-gray-900 tracking-tight">리뷰 상세 내역</h2>
              <button
                onClick={onClose}
                className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-all"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-gray-50/30">
              {reviews.map((review, idx) => (
                <div key={`${review.id}-${idx}`} className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                        {(review.author || "익명")[0]}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-sm mb-0.5">{review.author || "익명"}</div>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-100 fill-gray-100"}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-gray-400 bg-gray-100 px-2 py-1 rounded-md">{review.date}</span>
                  </div>
                  <p className="text-[14px] text-gray-700 leading-[1.6] font-medium">
                    {review.content}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
