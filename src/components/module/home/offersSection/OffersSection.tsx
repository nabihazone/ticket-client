'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export function OffersSection() {
  const offers = [
    {
      discount: '15% OFF',
      description: 'on your next purchase',
      validity: 'use by January 2024',
      codeLabel: 'NEW15',
      bg: 'bg-[#FFBF0F]',
    },
    {
      discount: '20% OFF',
      description: 'on your next purchase',
      validity: 'use by January 2024',
      codeLabel: 'Couple 20',
      bg: 'bg-[#F78C9C]',
    },
  ];

  return (
    <section className="w-full py-12">
      <div className="max-w-7xl mx-auto ">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Best offers for you
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`${offer.bg} rounded-3xl relative flex items-stretch overflow-hidden w-full h-[200px] sm:h-[220px]`}
            >
              {/* Left: discount details */}
              <div className="flex-1 min-w-0 p-5 sm:p-8 flex flex-col justify-center">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-3 truncate">
                  {offer.discount}
                </h3>
                <p className="text-gray-900 font-medium mb-1 md:text-xl text-sm sm:text-base">
                  {offer.description}
                </p>
                <p className="text-xs sm:text-sm  text-gray-500">
                  {offer.validity}
                </p>
              </div>

              {/* Ticket notch divider */}
              <div className="relative w-0 flex-shrink-0 self-stretch">
                {/* top notch cutout */}
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-50" />
                
                {/* bottom notch cutout */}
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 translate-y-1/2 w-6 h-6 rounded-full bg-gray-50" />
              </div>
                <Image alt="Notch" src="/assets/info-devider.png" width={48} height={220} />

              {/* Right: coupon code */}
              <div className="flex-1 min-w-0 p-5 sm:p-8 flex flex-col items-center justify-center text-center">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-1 truncate max-w-full">
                  {offer.codeLabel}
                </p>
                <p className="text-xs sm:text-sm md:text-lg text-gray-500">Coupon Code</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button className="px-8 py-3 bg-white border border-green-400 text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors shadow-sm">
            See All Offers
          </button>
        </div>
      </div>
    </section>
  );
}