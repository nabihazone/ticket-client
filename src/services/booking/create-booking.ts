"use server";

import { serverFetch } from "@/lib/server-fetch";
import { BookingState } from "@/types/booking";

type CreateOrderPayload = Pick<
  BookingState,
  "busName" | "selectedSeats" | "passenger" | "total"
>;

const cleanErrorMessage = (responseText: string, status: number) => {
  if (!responseText.trim()) {
    return `Failed to start payment. Server returned ${status}.`;
  }

  const text = responseText
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

  const errorMatch = text.match(/Error:\s*([^<]+?)(?:\s+at\s+|$)/);

  return (
    errorMatch?.[1]?.trim() ||
    text ||
    `Failed to start payment. Server returned ${status}.`
  );
};

export const createOrder = async (payload: CreateOrderPayload) => {
  try {
    const totalAmount = payload.total || payload.selectedSeats.length * 550;
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const bookingPayload = {
      busName: payload.busName,
      seats: payload.selectedSeats,
      selectedSeats: payload.selectedSeats,
      total: totalAmount,
      amount: totalAmount,
      totalAmount,
      passenger: payload.passenger,
      name: payload.passenger.name,
      phone: payload.passenger.phone,
      email: payload.passenger.email,
      address: payload.passenger.address,
      successUrl: `${appUrl}/payment/success`,
      failUrl: `${appUrl}/summary?payment=failed`,
      cancelUrl: `${appUrl}/summary?payment=cancelled`,
    };

    const res = await serverFetch.post("/api/v1/booking/create-booking", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingPayload),
    });

    const responseText = await res.text();
    let data = null;

    try {
      data = responseText ? JSON.parse(responseText) : null;
    } catch {
      data = null;
    }

    if (!res.ok) {
      return {
        success: false,
        message:
          data?.message ||
          data?.error ||
          cleanErrorMessage(responseText, res.status),
      };
    }

    return data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
