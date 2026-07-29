const API_URL = process.env.NEXT_PUBLIC_API_URL;

const toSeatList = (value: unknown): string[] => {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }

        if (item && typeof item === "object") {
          const record = item as Record<string, unknown>;
          const seat =
            record.seatNumber ||
            record.seat_number ||
            record.seat ||
            record.number;

          return typeof seat === "string" ? seat : "";
        }

        return "";
      })
      .filter(Boolean);
  }

  if (typeof value === "object") {
    const record = value as Record<string, unknown>;
    const nestedValues = [
      record.bookedSeats,
      record.seats,
      record.selectedSeats,
      record.data,
    ];

    for (const nestedValue of nestedValues) {
      const seats = toSeatList(nestedValue);

      if (seats.length > 0) {
        return seats;
      }
    }
  }

  return [];
};

export const getBookedSeats = async (busName: string): Promise<string[]> => {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const params = new URLSearchParams({ busName });
  const response = await fetch(
    `${API_URL}/api/v1/booking/booked-seats?${params.toString()}`,
    {
      credentials: "include",
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Could not load booked seats.");
  }

  const data = await response.json();
  return Array.from(new Set(toSeatList(data)));
};
