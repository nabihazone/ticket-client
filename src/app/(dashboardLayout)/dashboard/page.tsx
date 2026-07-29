
import { DashboardOverview } from "@/components/module/dashboard/DashboardOverview";
import { getBookingDashboard } from "@/services/booking/get-booking-dashboard";

const DashboardHomePage = async () => {
  const dashboard = await getBookingDashboard();

  return <DashboardOverview dashboard={dashboard} />;
};

export default DashboardHomePage;
