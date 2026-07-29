import { serverFetch } from "@/lib/server-fetch";

export type RecentBooking = {
  id: number;
  name: string;
  email: string;
  bus_name: string;
  total_amount: string;
  booking_status: string;
  payment_status: string;
  created_at: string;
};

export type BookingDashboard = {
  totalUsers: number;
  totalBookings: number;
  pendingBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  todayBookings: number;
  totalRevenue: number;
  todayRevenue: number;
  recentBookings: RecentBooking[];
};

type BookingDashboardResponse = {
  success: boolean;
  message?: string;
  data?: BookingDashboard;
};

const emptyDashboard: BookingDashboard = {
  totalUsers: 0,
  totalBookings: 0,
  pendingBookings: 0,
  completedBookings: 0,
  cancelledBookings: 0,
  todayBookings: 0,
  totalRevenue: 0,
  todayRevenue: 0,
  recentBookings: [],
};

export const getBookingDashboard = async (): Promise<BookingDashboard> => {
  const response = await serverFetch.get("/api/v1/booking/dashboard", {
    cache: "no-store",
  });

  const result = (await response.json()) as BookingDashboardResponse;

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Could not load dashboard statistics.");
  }

  return result.data || emptyDashboard;
};
