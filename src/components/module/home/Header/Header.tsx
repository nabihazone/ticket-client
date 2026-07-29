"use client";
import { useState } from "react";
import {
  UserIcon,
  SearchIcon,
  HeartIcon,
  MenuIcon,
  XIcon,
  BusIcon,
  PlusIcon,
  MinusIcon,
  MapPinIcon,
  HeadphonesIcon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
const NAV_LINKS = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About",
    to: "/",
  },
  {
    label: "Destination",
    to: "/",
  },
  {
    label: "My Bookings",
    to: "/my-bookings",
  },
];
const DRAWER_SECTIONS = [
  {
    label: "Categories",
    items: ["AC Bus", "Non-AC Bus", "Business Class", "Sleeper Coach"],
  },
  {
    label: "Destinations",
    items: ["Dhaka", "Sylhet", "Chittagong", "Bogura"],
  },
  {
    label: "Help & Support",
    items: ["FAQ", "Refund Policy", "Contact Us"],
  },
];

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const toggleSection = (label: string) =>
    setExpanded((prev) => (prev === label ? null : label));
  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto ">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-gray-900">E-Ticket</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.to}
                className="text-gray-700 font-medium hover:text-[#1DD100] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* Bus pill - Desktop (outlined green) */}
            <Link
              href="/booking"
              className="hidden md:flex items-center space-x-2 border-2 border-green-100 bg-green-50 text-green-600 px-5 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors"
            >
              <span>Bus</span>
              <BusIcon className="w-5 h-5" />
            </Link>

            {/* User Menu - Desktop */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                aria-label="Account menu"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-green-50 hover:bg-green-50 transition-colors cursor-pointer"
              >
                <UserIcon className="w-5 h-5 text-green-600" />
              </button>
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                    }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-100"
                  >
                    <Link
                      href="/login"
                      className="block px-4 py-2 hover:bg-green-50 hover:text-green-600"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      📝 Login
                    </Link>
                    <Link
                      href="/register"
                      className="block px-4 py-2 hover:bg-green-50 hover:text-green-600"
                      onClick={() => setUserMenuOpen(false)}
                    >
                     🔑 Register
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 hover:bg-green-50 hover:text-green-600"
                    >
                      👤 My Profile
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <MenuIcon className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 md:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{
                x: "-100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "-100%",
              }}
              transition={{
                type: "tween",
                duration: 0.3,
                ease: "easeOut",
              }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white z-50 md:hidden flex flex-col shadow-2xl"
            >
              {/* Top icon row */}
              <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100">
                <span className="text-xl font-bold text-gray-900">
                  E-Ticket
                </span>
                <div className="flex items-center space-x-4">
                  <Link
                    href="/login"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Account"
                  >
                    <UserIcon className="w-5 h-5 text-gray-700" />
                  </Link>
                  <button aria-label="Search">
                    <SearchIcon className="w-5 h-5 text-gray-700" />
                  </button>
                  <button aria-label="Wishlist" className="relative">
                    <HeartIcon className="w-5 h-5 text-gray-700" />
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 text-white text-[10px] rounded-full flex items-center justify-center">
                      0
                    </span>
                  </button>
                  <button
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close menu"
                  >
                    <XIcon className="w-6 h-6 text-gray-700" />
                  </button>
                </div>
              </div>

              {/* Scrollable nav */}
              <div className="flex-1 overflow-y-auto">
                {/* Primary nav links */}
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.to}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between px-5 py-4 border-b border-gray-100 text-gray-800 font-semibold uppercase tracking-wide text-sm hover:bg-gray-50"
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Expandable sections */}
                {DRAWER_SECTIONS.map((section) => (
                  <div key={section.label} className="border-b border-gray-100">
                    <button
                      onClick={() => toggleSection(section.label)}
                      className="w-full flex items-center justify-between px-5 py-4 text-gray-800 font-semibold uppercase tracking-wide text-sm hover:bg-gray-50"
                    >
                      {section.label}
                      {expanded === section.label ? (
                        <MinusIcon className="w-4 h-4 text-green-500" />
                      ) : (
                        <PlusIcon className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                    <AnimatePresence>
                      {expanded === section.label && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          className="overflow-hidden bg-gray-50"
                        >
                          {section.items.map((item) => (
                            <Link
                              key={item}
                              href="/booking"
                              onClick={() => setDrawerOpen(false)}
                              className="block px-8 py-3 text-gray-600 text-sm hover:text-green-600"
                            >
                              {item}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}

                {/* Bus CTA */}
                <div className="p-5">
                  <Link
                    href="/booking"
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                  >
                    <span>Buy Tickets</span>
                    <BusIcon className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {/* Dark bottom block */}
              <div className="bg-gray-900 text-white">
                <Link
                  href="/"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center space-x-3 px-5 py-4 border-b border-white/10"
                >
                  <MapPinIcon className="w-5 h-5" />
                  <span className="font-semibold uppercase text-sm tracking-wide">
                    Location
                  </span>
                </Link>
                <Link
                  href="/"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center space-x-3 px-5 py-4 border-b border-white/10"
                >
                  <HeadphonesIcon className="w-5 h-5" />
                  <span className="font-semibold uppercase text-sm tracking-wide">
                    Customer Service
                  </span>
                </Link>
                <button className="w-full flex items-center justify-between px-5 py-4">
                  <span className="font-semibold uppercase text-sm tracking-wide">
                    More
                  </span>
                  <PlusIcon className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
