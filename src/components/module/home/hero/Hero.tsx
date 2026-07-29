'use client';
import { motion } from 'framer-motion'
export function HeroSection() {
  const scrollToSeatBooking = () => {
    document
      .getElementById("seat-booking-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="w-full py-2 md:py-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="relative rounded-3xl overflow-hidden h-[460px] sm:h-[420px] md:h-[700px]"
        >
          <img
            src="https://cdn.magicpatterns.com/uploads/kn5fVz5gkutNFw19t5qKdQ/banner.png"
            alt="P Paribahan bus traveling on a desert highway"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 "></div>

          <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-12">
            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
                duration: 0.6,
              }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 max-w-3xl leading-tight"
            >
              End-to-End Travel with{' '}<br/>
              <span className="text-green-500 block sm:inline">
                P Paribahan
              </span>
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
                duration: 0.6,
              }}
              className="text-white/90 text-sm md:text-base mb-8 max-w-xl"
            >
              Yes, you can run unit tests and view the results directly within
              the app. The integrated testing features allow for a streamlined.
            </motion.p>

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.6,
                duration: 0.6,
              }}
            >
              <button
                type="button"
                onClick={scrollToSeatBooking}
                className="inline-block bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors cursor-pointer"
              >
                Buy Tickets
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
