"use client";

import { Fragment, useEffect, useState } from "react";
import { ArmchairIcon, CircleDotIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { useSeatBooking } from "@/app/providers/SeatBookingProvider";
import { getBookedSeats } from "@/services/booking/get-booked-seats";

const PRICE_PER_SEAT = 550;
const MAX_SELECTED_SEATS = 4;
const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
const columns = [1, 2, 3, 4];

export function SeatBookingSection() {
  const { booking, setSeats, setBookedSeatsCount, setPassenger } =
    useSeatBooking();
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);
  const [loadingBookedSeats, setLoadingBookedSeats] = useState(true);
  const [bookedSeatError, setBookedSeatError] = useState("");
  const [coupon, setCoupon] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const navigate = useRouter();

  useEffect(() => {
    let isMounted = true;

    const loadBookedSeats = async () => {
      setLoadingBookedSeats(true);
      setBookedSeatError("");

      try {
        const seats = await getBookedSeats(booking.busName);

        if (isMounted) {
          setBookedSeats(seats);
          setBookedSeatsCount(seats.length);
        }
      } catch (error) {
        if (isMounted) {
          setBookedSeats([]);
          setBookedSeatsCount(0);
          setBookedSeatError(
            error instanceof Error
              ? error.message
              : "Could not load booked seats.",
          );
        }
      } finally {
        if (isMounted) {
          setLoadingBookedSeats(false);
        }
      }
    };

    loadBookedSeats();

    return () => {
      isMounted = false;
    };
  }, [booking.busName, setBookedSeatsCount]);

  useEffect(() => {
    const availableSelectedSeats = booking.selectedSeats.filter(
      (seat) => !bookedSeats.includes(seat),
    );

    if (availableSelectedSeats.length !== booking.selectedSeats.length) {
      setSeats(availableSelectedSeats);
    }
  }, [bookedSeats, booking.selectedSeats, setSeats]);

  const toggleSeat = (seat: string) => {
    if (bookedSeats.includes(seat)) {
      return;
    }

    const isSelected = booking.selectedSeats.includes(seat);

    if (!isSelected && booking.selectedSeats.length >= MAX_SELECTED_SEATS) {
      Swal.fire({
        icon: "error",
        title: "LIMIT EXCEEDED",
        text: `Only ${MAX_SELECTED_SEATS} seats can be booked by one user.`,
        confirmButtonText: "Got it",
        customClass: {
          confirmButton:
            "bg-green-500 text-white px-12 py-2 rounded cursor-pointer",
        },
        buttonsStyling: false,
      });
      return;
    }

    const updated = isSelected
      ? booking.selectedSeats.filter((selectedSeat) => selectedSeat !== seat)
      : [...booking.selectedSeats, seat];

    setSeats(updated);
  };

  const total = booking.total;

  const getSeatClasses = (seat: string) => {
    if (bookedSeats.includes(seat)) {
      return "bg-green-500 text-white cursor-not-allowed";
    }

    if (booking.selectedSeats.includes(seat)) {
      return "bg-green-500 text-white cursor-pointer hover:bg-green-600";
    }

    return "bg-gray-100 text-gray-400 cursor-pointer hover:bg-green-50";
  };

  const handleNext = () => {
    if (booking.selectedSeats.length === 0) {
      return;
    }

    if (!form.name.trim() || !form.phone.trim()) {
      return;
    }

    setPassenger({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: "",
    });

    navigate.push("/summary");
  };

  return (
    <section id="seat-booking-section" className="w-full scroll-mt-24">
      <div className="max-w-7xl mx-auto my-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
          <div className="flex-1 lg:pr-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Select Your Seat
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-dashed border-gray-300">
              <div className="flex items-center gap-2 text-gray-400">
                <ArmchairIcon className="w-5 h-5" />
                <span className="text-sm">Available</span>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <ArmchairIcon className="w-5 h-5" fill="currentColor" />
                <span className="text-sm font-medium">Booked</span>
              </div>
            </div>

            {bookedSeatError && (
              <p className="mb-4 rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {bookedSeatError}
              </p>
            )}

            <div className="flex justify-end mb-6 md:mr-6">
              <div className="w-20 h-14 bg-gray-100 rounded-lg flex items-center justify-center">
                <CircleDotIcon className="w-6 h-6 text-gray-500" />
              </div>
            </div>

            <div
              className="grid gap-y-6 overflow-x-auto pb-2"
              style={{
                gridTemplateColumns: "30px 110px 110px 60px 110px 110px",
                columnGap: "16px",
              }}
            >
              {rows.map((row) => (
                <Fragment key={row}>
                  <div className="flex items-center justify-center text-sm font-medium text-gray-500">
                    {row}
                  </div>

                  {columns.map((col) => {
                    const seatId = `${row}${col}`;
                    const isBooked = bookedSeats.includes(seatId);

                    return (
                      <Fragment key={seatId}>
                        <motion.button
                          whileHover={!isBooked ? { scale: 1.04 } : {}}
                          whileTap={!isBooked ? { scale: 0.96 } : {}}
                          onClick={() => toggleSeat(seatId)}
                          disabled={isBooked || loadingBookedSeats}
                          aria-label={
                            isBooked
                              ? `${seatId} is already booked`
                              : `Select seat ${seatId}`
                          }
                          className={`w-[90px] h-[56px] rounded-xl text-sm font-medium transition-colors ${getSeatClasses(
                            seatId,
                          )}`}
                        >
                          {seatId}
                        </motion.button>

                        {col === 2 && <div />}
                      </Fragment>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex justify-center">
            <span className="block w-px border-l border-dashed border-gray-300 h-full" />
          </div>

          <div className="flex-1 lg:pl-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Select Your Seat
            </h2>
            <div className="pb-4 mb-6 border-b border-dashed border-gray-300" />

            <div className="bg-gray-50 rounded-2xl p-5 mb-6">
              <div className="flex items-center justify-between text-sm font-semibold text-gray-900 mb-3">
                <span className="flex items-center gap-2">
                  Seat
                  <span className="w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
                    {booking.selectedSeats.length}
                  </span>
                </span>
                <span>Class</span>
                <span>Price</span>
              </div>

              <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
                {booking.selectedSeats.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-2">
                    No seats selected
                  </p>
                ) : (
                  booking.selectedSeats.map((seat) => (
                    <div
                      key={seat}
                      className="flex items-center justify-between text-sm text-gray-600"
                    >
                      <span>{seat}</span>
                      <span>Economy</span>
                      <span>{PRICE_PER_SEAT}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between text-sm font-semibold text-gray-900 py-3 border-t border-gray-200">
                <span>Total Price</span>
                <span>BDT {total}</span>
              </div>

              <div className="flex gap-2 my-3">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Have any coupon?"
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button className="bg-green-500 text-white px-5 rounded-lg font-medium hover:bg-green-600 transition-colors">
                  Apply
                </button>
              </div>

              <div className="flex items-center justify-between text-sm font-semibold text-gray-900 pt-3 border-t border-gray-200">
                <span>Grand Total</span>
                <span>BDT {total}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Passenger Name*
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone Number*
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email ID (optional)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your email id"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <button
                onClick={handleNext}
                disabled={
                  loadingBookedSeats ||
                  booking.selectedSeats.length === 0 ||
                  !form.name.trim() ||
                  !form.phone.trim()
                }
                className="w-full bg-green-500 text-white py-3.5 rounded-lg font-semibold hover:bg-green-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next
              </button>

              <div className="flex items-center justify-center gap-8 pt-1">
                <a
                  href="#"
                  className="text-sm text-gray-600 underline hover:text-green-600"
                >
                  Terms and Conditions
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-600 underline hover:text-green-600"
                >
                  Cancellation Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
