'use client';

import { ArmchairIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image';
import { useSeatBooking } from '@/app/providers/SeatBookingProvider';

const TOTAL_SEATS = 40;

export function BusListSection() {
  const { booking, bookedSeatsCount } = useSeatBooking();
  const seatsLeft = Math.max(
    TOTAL_SEATS - bookedSeatsCount - booking.selectedSeats.length,
    0,
  );

  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto ">
        <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-green-100">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
            E-Paribahan
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Yes, you can run unit tests and view the results directly within the
            app. The integrated testing features allow for a streamlined.
          </p>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="flex flex-col lg:flex-row gap-6 lg:gap-0"
          >
            {/* Left: bus details */}
            <div className="flex-1 lg:pr-10">
              {/* Header row */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                
                  <Image alt="Notch" src="/assets/bus-logo.png" width={67} height={48} />
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                      Greenline Paribahan
                    </h3>
                    <p className="text-sm text-gray-500">
                      Coach-009-WEB ! AC_Business
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-lg text-blue-600 font-medium whitespace-nowrap text-lg">
                  <ArmchairIcon className="w-7 h-7" />
                  {seatsLeft} Seats left
                </span>
              </div>

              {/* Gray info panel */}
              <div className="bg-[#F7F8F8] rounded-2xl p-5 md:p-6">
                <div className="flex justify-between items-center py-4 border-b border-dashed border-gray-300">
                  <span className="text-gray-500 text-lg">Route</span>
                  <span className="font-semibold text-gray-900">
                    Dhaka - Sylhet
                  </span>
                </div>
                <div className="flex justify-between items-center py-4 border-b border-dashed border-gray-300">
                  <span className="text-gray-500 text-lg">Departure Time</span>
                  <span className="font-semibold text-gray-900">9:00 PM</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
                  <div className="bg-gray-200 px-4 py-3 rounded-xl text-sm text-center text-gray-700 shadow-sm">
                    Boarding Point - Laxmipur
                  </div>
                  <div className="bg-gray-200  px-4 py-3 rounded-xl text-sm text-center text-gray-700 shadow-sm">
                    Dropping Point - Bogura
                  </div>
                  <div className="bg-gray-200  px-4 py-3 rounded-xl text-sm text-center text-gray-700 shadow-sm">
                    Est. Time - 11 Hour
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical green dashed divider */}
            
            <Image alt="Notch" src="/assets/info-devider.png" width={48} height={220} />
            {/* Right: price */}
            <div className="flex lg:flex-col items-center justify-center gap-3 lg:w-48 flex-shrink-0">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                ৳
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">550 Taka</p>
                <p className="text-gray-500">Per Seat</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
