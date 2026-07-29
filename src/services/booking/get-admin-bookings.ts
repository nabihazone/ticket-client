import { serverFetch } from "@/lib/server-fetch";

export type AdminBooking = {
  bookingId: number;
  busName: string;
  seatNumbers: string[];
  subtotal: number;
  totalAmount: number;
  transactionId: string;
  bookingStatus: string;
  bookingDate: string;
  customer: {
    id: number;
    name: string;
    email: string;
  };
  payment: {
    amount: number;
    paymentStatus: string;
  };
};

type AdminBookingsResponse = {
  success: boolean;
  message?: string;
  data?: AdminBooking[];
};

export const getAdminBookings = async (): Promise<AdminBooking[]> => {
  const response = await serverFetch.get("/api/v1/booking/all-bookings", {
    cache: "no-store",
  });

  const result = (await response.json()) as AdminBookingsResponse;

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Could not load bookings.");
  }

  return result.data || [];
};
