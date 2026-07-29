

import { NavItem } from "@/components/sidebar/nav-config";
import { UserRole } from "@/types/role";



export const filterNavByRole = (items: NavItem[], role: UserRole) => 
    items.filter((item : any) => item.roles.includes(role));