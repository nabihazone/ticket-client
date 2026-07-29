import {
  BadgeCheck,
  CalendarCheck,
  Clock3,
  CreditCard,
  TicketCheck,
  Users,
  XCircle,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookingDashboard } from "@/services/booking/get-booking-dashboard";
import { formatDateTime, formatMoney } from "./dashboard-formatters";
import { StatusBadge } from "./StatusBadge";

const stats = (dashboard: BookingDashboard) => [
  {
    label: "Total Users",
    value: dashboard.totalUsers,
    icon: Users,
    tone: "bg-sky-50 text-sky-700",
  },
  {
    label: "Total Bookings",
    value: dashboard.totalBookings,
    icon: TicketCheck,
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "Today Bookings",
    value: dashboard.todayBookings,
    icon: CalendarCheck,
    tone: "bg-violet-50 text-violet-700",
  },
  {
    label: "Total Revenue",
    value: formatMoney(dashboard.totalRevenue),
    icon: CreditCard,
    tone: "bg-orange-50 text-orange-700",
  },
  {
    label: "Today Revenue",
    value: formatMoney(dashboard.todayRevenue),
    icon: BadgeCheck,
    tone: "bg-teal-50 text-teal-700",
  },
  {
    label: "Pending",
    value: dashboard.pendingBookings,
    icon: Clock3,
    tone: "bg-amber-50 text-amber-700",
  },
  {
    label: "Completed",
    value: dashboard.completedBookings,
    icon: BadgeCheck,
    tone: "bg-lime-50 text-lime-700",
  },
  {
    label: "Cancelled",
    value: dashboard.cancelledBookings,
    icon: XCircle,
    tone: "bg-rose-50 text-rose-700",
  },
];

export const DashboardOverview = ({
  dashboard,
}: {
  dashboard: BookingDashboard;
}) => {
  return (
    <main className="space-y-6 px-4 lg:px-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-normal text-slate-950">
          Dashboard Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Live booking activity, revenue, and recent customer payments.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats(dashboard).map((item) => (
          <Card key={item.label} className="rounded-lg">
            <CardContent className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-2 truncate text-2xl font-semibold text-slate-950">
                  {item.value}
                </p>
              </div>
              <div
                className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${item.tone}`}
              >
                <item.icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="rounded-lg">
        <CardHeader className="border-b">
          <CardTitle>Recent Bookings</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Bus</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Booking</th>
                  <th className="px-4 py-3 font-medium">Payment</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {dashboard.recentBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-4">
                      <div className="font-medium text-slate-950">
                        {booking.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {booking.email}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-slate-700">
                      {booking.bus_name}
                    </td>
                    <td className="px-4 py-4 font-medium">
                      {formatMoney(booking.total_amount)}
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={booking.booking_status} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={booking.payment_status} />
                    </td>
                    <td className="px-4 py-4 text-slate-600">
                      {formatDateTime(booking.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {dashboard.recentBookings.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted-foreground">
              No recent bookings found.
            </div>
          ) : null}
        </CardContent>
      </Card>
    </main>
  );
};
