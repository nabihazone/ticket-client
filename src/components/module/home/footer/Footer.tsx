import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-black text-white py-12">
      <div className="max-w-7xl mx-auto ">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Section */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-4">E-Ticket</h3>
            <p className="text-gray-400 max-w-md mx-auto md:mx-0">
              E-Ticket is a digital platform to make your daily commuting
              better.
            </p>
          </div>

          {/* Right Section */}
          <div className="flex flex-col items-center md:items-end">
            <p className="text-sm mb-3">Download our app</p>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              className="h-12 cursor-pointer hover:opacity-80 transition-opacity"
            />
          </div>
        </div>
         
        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400 text-center md:text-left">
            @all rights reserved, E-Ticket services limited.2024
          </p>

          <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
            <Link
              href="/terms"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Terms & condition
            </Link>

            <Link
              href="/return-policy"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Return & refund policy
            </Link>

            <Link
              href="/privacy"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Privacy policy
            </Link>
          </div>
        </div>


        <div className="w-full  relative h-14 mt-8 md:mr-20 mr-10">
          {/* Centered Text */}

          {/* Image */}
          <Image
            src="/assets/payment_image.png"
            alt="Payment"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </footer>
  );
}


