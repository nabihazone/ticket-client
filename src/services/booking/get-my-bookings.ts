import { serverFetch } from "@/lib/server-fetch";

export type MyBooking = {
  bookingId: number;
  userId: number;
  busName: string;
  seatNumbers: string[];
  subtotal: number;
  totalAmount: number;
  transactionId: string;
  bookingStatus: string;
  bookingDate: string;
  payment: {
    paymentId: number;
    transactionId: string;
    amount: number;
    paymentStatus: string;
    paymentDate: string;
  };
};

type MyBookingsResponse = {
  success: boolean;
  message?: string;
  data?: MyBooking[];
};

export const getMyBookings = async (): Promise<MyBooking[]> => {
  const response = await serverFetch.get("/api/v1/booking/my-bookings", {
    cache: "no-store",
  });

  const result = (await response.json()) as MyBookingsResponse;

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Could not load your bookings.");
  }

  return result.data || [];
};
