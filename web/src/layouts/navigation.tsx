import type { ReactNode } from "react";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import CleaningServicesOutlinedIcon from "@mui/icons-material/CleaningServicesOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import HotelOutlinedIcon from "@mui/icons-material/HotelOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import { Permissions } from "../features/users/permissions";

export type NavigationItem = {
  label: string;
  path: string;
  icon: ReactNode;
  permission?: string;
};

export type NavigationSection = {
  // null = items shown at the top, without a section header.
  title: string | null;
  items: NavigationItem[];
};

export const navigationSections: NavigationSection[] = [
  {
    title: null,
    items: [{ label: "Pulpit", path: "/", icon: <DashboardOutlinedIcon /> }],
  },
  {
    title: "Recepcja",
    items: [
      {
        label: "Rezerwacje",
        path: "/stays",
        icon: <EventNoteOutlinedIcon />,
        permission: Permissions.StaysManage,
      },
      {
        label: "Goście",
        path: "/guests",
        icon: <PeopleAltOutlinedIcon />,
        permission: Permissions.GuestsManage,
      },
      {
        label: "Sprzątanie",
        path: "/housekeeping",
        icon: <CleaningServicesOutlinedIcon />,
        permission: Permissions.HousekeepingManage,
      },
    ],
  },
  {
    title: "Hotel",
    items: [
      { label: "Hotele", path: "/hotels", icon: <HotelOutlinedIcon /> },
      {
        label: "Typy pokoi",
        path: "/room-types",
        icon: <BedOutlinedIcon />,
        permission: Permissions.HotelsView,
      },
      {
        label: "Pokoje",
        path: "/rooms",
        icon: <MeetingRoomOutlinedIcon />,
        permission: Permissions.HotelsView,
      },
    ],
  },
  {
    title: "Administracja",
    items: [
      {
        label: "Użytkownicy",
        path: "/users",
        icon: <PeopleOutlinedIcon />,
        permission: Permissions.UsersManage,
      },
    ],
  },
];
