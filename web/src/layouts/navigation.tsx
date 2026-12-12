import type { ReactNode } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BedIcon from "@mui/icons-material/Bed";
import MeetingRoomIcon from "@mui/icons-material/MeetingRoom";
import HotelIcon from "@mui/icons-material/Hotel";
import PeopleIcon from "@mui/icons-material/People";
import { Permissions } from "../features/users/permissions";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import EventNoteIcon from "@mui/icons-material/EventNote";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";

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
    label: "Typy pokoi",
    path: "/room-types",
    icon: <BedIcon />,
    permission: Permissions.HotelsView,
  },
  {
    label: "Pokoje",
    path: "/rooms",
    icon: <MeetingRoomIcon />,
    permission: Permissions.HotelsView,
  },
  {
    label: "Użytkownicy",
    path: "/users",
    icon: <PeopleIcon />,
    permission: Permissions.UsersManage,
  },
  {
    label: "Rezerwacje",
    path: "/stays",
    icon: <EventNoteIcon />,
    permission: Permissions.StaysManage,
  },
  {
    label: "Goście",
    path: "/guests",
    icon: <PeopleAltIcon />,
    permission: Permissions.GuestsManage,
  },
  {
    label: "Sprzątanie",
    path: "/housekeeping",
    icon: <CleaningServicesIcon />,
    permission: Permissions.HousekeepingManage,
  },
];
