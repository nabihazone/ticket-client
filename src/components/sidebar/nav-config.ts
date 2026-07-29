import {
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Users,
  Settings,
  Search,
  User,
} from "lucide-react";

export type UserRole = "ADMIN" | "CUSTOMER" | "COMMON";

export type NavItem = {
  id: string;
  label: string;
  icon: any;
  roles: UserRole[];
  path?: string;
};

export const NAV_MAIN: NavItem[] = [
  {
    id: "home",
    label: "Overview",
    icon: LayoutDashboard,
    roles: ["ADMIN",],
    path: "/dashboard",
  },
  {
    id: "bookings",
    label: "Bookings",
    icon: ShoppingCart,
    roles: ["ADMIN"],
    path: "/dashboard/bookings"
  },
  {
    id: "admin-create",
    label: "Admin-create",
    icon: User,
    roles: ["ADMIN"],
    path : "/dashboard/create-admin"
  },
  
  {
    id: "users",
    label: "Users",
    icon: Users,
    roles: ["ADMIN"],
    path: "/dashboard/users"
  }
];

export const NAV_SECONDARY: NavItem[] = [
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    roles: ["ADMIN", "COMMON"],
  },
  // {
  //   id: "help",
  //   label: "Help",
  //   icon: HelpCircle,
  //   roles: ["ADMIN", "SHOP_MANAGER", "COMMON"],
  // },
  {
    id: "search",
    label: "Search",
    icon: Search,
    roles: ["ADMIN", "COMMON"],
  },
];
