import { BookingsTable } from "@/components/module/dashboard/BookingsTable";
import { getAdminBookings } from "@/services/booking/get-admin-bookings";

const BookingsPage = async () => {
  const bookings = await getAdminBookings();

  return <BookingsTable bookings={bookings} />;
};

export default BookingsPage;
