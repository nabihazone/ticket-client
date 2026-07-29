export interface PassengerInfo {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export interface BookingState {
  userId: number;
  busName: string;
  selectedSeats: string[];
  total: number;
  passenger: PassengerInfo;
}