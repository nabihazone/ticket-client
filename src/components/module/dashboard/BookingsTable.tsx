import { CreditCard, ReceiptText, TicketCheck } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminBooking } from "@/services/booking/get-admin-bookings";
import { formatDateTime, formatMoney } from "./dashboard-formatters";
import { StatusBadge } from "./StatusBadge";

export const BookingsTable = ({ bookings }: { bookings: AdminBooking[] }) => {
  const totalRevenue = bookings.reduce(
    (total, booking) => total + Number(booking.totalAmount || 0),
    0,
  );
  const paidBookings = bookings.filter(
    (booking) => booking.payment.paymentStatus === "PAID",
  ).length;

  return (
    <main className="space-y-6 px-4 lg:px-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
          Bookings
        </h1>
        <p className="text-sm text-muted-foreground">
          All customer ticket purchases and payment statuses.
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-lg">
          <CardContent className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">All Bookings</p>
              <p className="mt-2 text-2xl font-semibold">{bookings.length}</p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <TicketCheck className="size-5" />
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-lg">
          <CardContent className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Paid Bookings</p>
              <p className="mt-2 text-2xl font-semibold">{paidBookings}</p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
              <CreditCard className="size-5" />
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-lg">
          <CardContent className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Revenue</p>
              <p className="mt-2 text-2xl font-semibold">
                {formatMoney(totalRevenue)}
              </p>
            </div>
            <div className="flex size-11 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
              <ReceiptText className="size-5" />
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-lg">
        <CardHeader className="border-b">
          <CardTitle>Booking List</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Booking</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Seats</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Payment</th>
                  <th className="px-4 py-3 font-medium">Transaction</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {bookings.map((booking) => (
                  <tr key={booking.bookingId} className="hover:bg-slate-50/70">
                    <td className="px-4 py-4">
                      <div className="font-medium text-slate-950">
                        #{booking.bookingId}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {booking.busName}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-medium text-slate-950">
                        {booking.customer.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {booking.customer.email}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {booking.seatNumbers.map((seat) => (
                          <span
                            key={seat}
                            className="inline-flex h-7 items-center rounded-md bg-slate-100 px-2 text-xs font-medium text-slate-700"
                          >
                            {seat}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4 font-medium">
                      {formatMoney(booking.totalAmount)}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={booking.bookingStatus} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={booking.payment.paymentStatus} />
                    </td>
                    <td className="max-w-[190px] truncate px-4 py-4 text-xs text-slate-600">
                      {booking.transactionId}
                    </td>
                    <td className="px-4 py-4 text-slate-600">
                      {formatDateTime(booking.bookingDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bookings.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted-foreground">
              No bookings found.
            </div>
          ) : null}
        </CardContent>
      </Card>
    </main>
  );
};
