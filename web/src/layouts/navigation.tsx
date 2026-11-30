import type { ReactNode } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import HotelIcon from "@mui/icons-material/Hotel";
import PeopleIcon from "@mui/icons-material/People";
import { Permissions } from "../features/users/permissions";

export type NavigationItem = {
  label: string;
  path: string;
  icon: ReactNode;
  permission?: string;
};

export const navigationItems: NavigationItem[] = [
  { label: "Pulpit", path: "/", icon: <DashboardIcon /> },
  { label: "Hotele", path: "/hotels", icon: <HotelIcon /> },
  {
    label: "Użytkownicy",
    path: "/users",
    icon: <PeopleIcon />,
    permission: Permissions.UsersManage,
  },
];
