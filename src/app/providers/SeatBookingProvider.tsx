"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { BookingState, PassengerInfo } from "@/types/booking";

interface SeatBookingContextType {
  booking: BookingState;

  bookedSeatsCount: number;

  setSeats: (seats: string[]) => void;

  setBookedSeatsCount: (count: number) => void;

  setPassenger: (passenger: PassengerInfo) => void;

  setBusName: (busName: string) => void;

  clearBooking: () => void;
}

const SeatBookingContext = createContext<
  SeatBookingContextType | undefined
>(undefined);

const initialState: BookingState = {
  userId: 1,
  busName: "Greenline Paribahan",
  selectedSeats: [],
  total: 0,
  passenger: {
    name: "",
    phone: "",
    email: "",
    address: "",
  },
};

export function SeatBookingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [booking, setBooking] = useState<BookingState>(initialState);
  const [bookedSeatsCount, setBookedSeatsCount] = useState(0);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    queueMicrotask(() => {
      if (!isMounted) {
        return;
      }

      const stored = localStorage.getItem("booking");

      if (stored) {
        try {
          setBooking(JSON.parse(stored));
        } catch {
          localStorage.removeItem("booking");
        }
      }

      setStorageReady(true);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!storageReady) {
      return;
    }

    if (booking.selectedSeats.length === 0) {
      localStorage.removeItem("booking");
      return;
    }

    localStorage.setItem("booking", JSON.stringify(booking));
  }, [booking, storageReady]);

  const setSeats = useCallback((seats: string[]) => {
    setBooking((prev) => ({
      ...prev,
      selectedSeats: seats,
      total: seats.length * 550,
    }));
  }, []);

  const setPassenger = useCallback((passenger: PassengerInfo) => {
    setBooking((prev) => ({
      ...prev,
      passenger,
    }));
  }, []);

  const setBusName = useCallback((busName: string) => {
    setBooking((prev) => ({
      ...prev,
      busName,
    }));
  }, []);

  const clearBooking = useCallback(() => {
    localStorage.removeItem("booking");
    setBooking(initialState);
  }, []);

  return (
    <SeatBookingContext.Provider
      value={{
        booking,
        bookedSeatsCount,
        setSeats,
        setBookedSeatsCount,
        setPassenger,
        setBusName,
        clearBooking,
      }}
    >
      {children}
    </SeatBookingContext.Provider>
  );
}

export const useSeatBooking = () => {
  const context = useContext(SeatBookingContext);

  if (!context) {
    throw new Error(
      "useSeatBooking must be used inside SeatBookingProvider"
    );
  }

  return context;
};
