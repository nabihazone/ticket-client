"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircleIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useSeatBooking } from "@/app/providers/SeatBookingProvider";
import Link from "next/link";
import { BookingState } from "@/types/booking";

const subscribeToHydration = (onStoreChange: () => void) => {
  const timeoutId = window.setTimeout(onStoreChange, 0);

  return () => window.clearTimeout(timeoutId);
};

const getClientHydrationSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

const SuccessPage = () => {
  const { booking, clearBooking } = useSeatBooking();
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingState>(booking);
  const initialized = useRef(false);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getClientHydrationSnapshot,
    getServerHydrationSnapshot
  );
  const selectedSeats = hasHydrated ? confirmedBooking.selectedSeats : [];
  const totalPaid = hasHydrated ? confirmedBooking.total : 0;

  useEffect(() => {
    if (initialized.current) {
      return;
    }

    initialized.current = true;

    queueMicrotask(() => {
      const storedBooking = localStorage.getItem("booking");

      if (storedBooking) {
        try {
          setConfirmedBooking(JSON.parse(storedBooking));
        } catch {
          setConfirmedBooking(booking);
        }
      }

      clearBooking();
    });
  }, [booking, clearBooking]);

  return (
    <div className="w-full min-h-screen bg-gray-50">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.5,
          }}
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{
                scale: 0,
              }}
              animate={{
                scale: 1,
              }}
              transition={{
                delay: 0.2,
                type: "spring",
                stiffness: 200,
              }}
              className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4"
            >
              <CheckCircleIcon className="w-12 h-12 text-green-500" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Booking Successful!
            </h1>
            <p className="text-gray-600">
              Your seat has been successfully booked. Check your email for
              confirmation.
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Booking Details
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Booking ID</span>
                <span className="font-semibold text-gray-900">
                  #BK123456789
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Route</span>
                <span className="font-semibold text-gray-900">
                  Dhaka - Sylhet
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Bus</span>
                <span className="font-semibold text-gray-900">
                  Greenline Paribahan
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Seat(s)</span>
                <span className="font-semibold text-gray-900">
                  {selectedSeats.length > 0
                    ? selectedSeats.join(", ")
                    : "-"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Departure</span>
                <span className="font-semibold text-gray-900">9:00 PM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Date</span>
                <span className="font-semibold text-gray-900">
                  June 25, 2026
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">
                    Total Paid
                  </span>
                  <span className="text-2xl font-bold text-green-600">
                    BDT {totalPaid || 0}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <Link href="/">
              <button className="w-full cursor-pointer bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors">
                Continue
              </button>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default SuccessPage;
