import {
  BadgeCheck,
  Bus,
  CalendarDays,
  CircleDollarSign,
  CreditCard,
  MapPin,
  ReceiptText,
  TicketCheck,
} from "lucide-react";
import Link from "next/link";

import { StatusBadge } from "@/components/module/dashboard/StatusBadge";
import {
  formatDateTime,
  formatMoney,
} from "@/components/module/dashboard/dashboard-formatters";
import {
  type MyBooking,
  getMyBookings,
} from "@/services/booking/get-my-bookings";

const MyBookings = async () => {
  let bookings: MyBooking[] = [];
  let errorMessage = "";

  try {
    bookings = await getMyBookings();
  } catch (error) {
    errorMessage =
      error instanceof Error ? error.message : "Could not load your bookings.";
  }

  const totalSpent = bookings.reduce(
    (total, booking) => total + Number(booking.totalAmount || 0),
    0,
  );
  const paidBookings = bookings.filter(
    (booking) => booking.payment.paymentStatus === "PAID",
  ).length;
  const confirmedBookings = bookings.filter(
    (booking) => booking.bookingStatus === "CONFIRMED",
  ).length;

  return (
    <main className="bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-md bg-green-50 px-3 py-1 text-sm font-medium text-green-700 ring-1 ring-green-100">
              <TicketCheck className="size-4" />
              My trips
            </p>
            <h1 className="text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
              My Bookings
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Track your confirmed tickets, seat numbers, payment details, and
              transaction history in one clean place.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex h-11 w-fit items-center justify-center rounded-lg bg-green-500 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-600"
          >
            Book another ticket
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Total Bookings</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {bookings.length}
                </p>
              </div>
              <div className="flex size-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <ReceiptText className="size-5" />
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Confirmed Trips</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {confirmedBookings}
                </p>
              </div>
              <div className="flex size-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
                <BadgeCheck className="size-5" />
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Total Paid</p>
                <p className="mt-2 text-2xl font-semibold text-slate-950">
                  {formatMoney(totalSpent)}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {paidBookings} paid booking{paidBookings === 1 ? "" : "s"}
                </p>
              </div>
              <div className="flex size-11 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
                <CircleDollarSign className="size-5" />
              </div>
            </div>
          </div>
        </div>

        {errorMessage ? (
          <div className="mt-6 rounded-lg border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
            {errorMessage}
          </div>
        ) : null}

        {!errorMessage && bookings.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-green-50 text-green-700">
              <Bus className="size-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-950">
              No bookings yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
              Your purchased tickets will appear here as soon as a booking is
              completed.
            </p>
          </div>
        ) : null}

        <div className="mt-8 space-y-5">
          {bookings.map((booking) => (
            <article
              key={booking.bookingId}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
            >
              <div className="grid gap-0 lg:grid-cols-[1fr_320px]">
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex size-10 items-center justify-center rounded-lg bg-green-50 text-green-700">
                          <Bus className="size-5" />
                        </span>
                        <div>
                          <h2 className="text-xl font-semibold text-slate-950">
                            {booking.busName}
                          </h2>
                          <p className="text-sm text-slate-500">
                            Booking #{booking.bookingId}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge status={booking.bookingStatus} />
                      <StatusBadge status={booking.payment.paymentStatus} />
                    </div>
                  </div>

                  <div className="my-6 border-t border-dashed border-slate-200" />

                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="flex items-center gap-2 text-xs font-medium uppercase text-slate-500">
                        <CalendarDays className="size-4" />
                        Booking Date
                      </p>
                      <p className="mt-2 text-sm font-semibold text-slate-950">
                        {formatDateTime(booking.bookingDate)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="flex items-center gap-2 text-xs font-medium uppercase text-slate-500">
                        <MapPin className="size-4" />
                        Seat Numbers
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {booking.seatNumbers.map((seat) => (
                          <span
                            key={seat}
                            className="inline-flex h-7 min-w-8 items-center justify-center rounded-md bg-white px-2 text-xs font-semibold text-slate-800 ring-1 ring-slate-200"
                          >
                            {seat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="flex items-center gap-2 text-xs font-medium uppercase text-slate-500">
                        <CreditCard className="size-4" />
                        Payment Date
                      </p>
                      <p className="mt-2 text-sm font-semibold text-slate-950">
                        {formatDateTime(booking.payment.paymentDate)}
                      </p>
                    </div>
                  </div>
                </div>

                <aside className="border-t border-slate-200 bg-slate-950 p-5 text-white lg:border-l lg:border-t-0 sm:p-6">
                  <p className="text-sm text-white/60">Ticket Total</p>
                  <p className="mt-2 text-3xl font-bold">
                    {formatMoney(booking.totalAmount)}
                  </p>

                  <div className="mt-6 space-y-3 text-sm">
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                      <span className="text-white/60">Subtotal</span>
                      <span className="font-medium">
                        {formatMoney(booking.subtotal)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                      <span className="text-white/60">Payment amount</span>
                      <span className="font-medium">
                        {formatMoney(booking.payment.amount)}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/60">Transaction ID</span>
                      <p className="mt-1 break-all font-mono text-xs text-white">
                        {booking.transactionId}
                      </p>
                    </div>
                  </div>
                </aside>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default MyBookings;
