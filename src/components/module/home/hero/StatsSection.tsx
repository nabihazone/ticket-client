'use client';
import Image from 'next/image'
import { motion } from 'framer-motion'

export function StatsSection() {
  const stats = [
    {
      icon: '/assets/people.png',
      value: '500K+',
      label: 'Registered users',
    },
    {
      icon: '/assets/stoppage.png',
      value: '1.7 lacks',
      label: 'Tickets sold',
    },
    {
      icon: '/assets/ticket-cupon.png',
      value: '80K+',
      label: 'Rental partners',
    },
  ]

  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-20 md:-mt-24 inter">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 md:-gap-2 justify-items-center md:mr-20 md:ml-20 mt-18 md:mt-0">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              className="bg-white rounded-3xl p-4 sm:p-5 md:p-6 shadow-lg border-b-4 border-green-500 flex items-center space-x-3 sm:space-x-4 w-full max-w-[308px] h-[131px] sm:h-[131px]"
            >
              <div className="rounded-xl flex items-center  justify-center flex-shrink-0">
                <Image
                  src={stat.icon}
                  alt={stat.label}
                  width={66}
                  height={66}
                  className="w-12 h-12 sm:w-14 sm:h-14 md:w-[66px] md:h-[66px]"
                />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm sm:text-base md:text-lg text-gray-600">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}