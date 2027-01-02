import { createBrowserRouter } from "react-router";
import { PanelLayout } from "../layouts/PanelLayout";
import { DashboardPage } from "../pages/DashboardPage";
import { HotelsPage } from "../pages/HotelsPage";
import { LoginPage } from "../pages/LoginPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { RoomTypesPage } from "../pages/RoomTypesPage";
import { UsersPage } from "../pages/UsersPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { PermissionRoute } from "./PermissionRoute";
import { Permissions } from "../features/users/permissions";
import { RoomsPage } from "../pages/RoomsPage";
import { GuestsPage } from "../pages/GuestsPage";
import { StaysPage } from "../pages/StaysPage";
import { HousekeepingTasksPage } from "../pages/HousekeepingTasksPage";
import { ChecklistTemplatesPage } from "../pages/ChecklistTemplatesPage";
import { ChecklistTemplateEditPage } from "../pages/ChecklistTemplateEditPage";
import { ContentPagesPage } from "../pages/ContentPagesPage";
import { ContentPageEditPage } from "../pages/ContentPageEditPage";
import { StayDetailsPage } from "../pages/StayDetailsPage";
import { PortalLayout } from "../layouts/PortalLayout";
import { GuestPortalPage } from "../pages/GuestPortalPage";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  {
    element: <PortalLayout />,
    children: [{ path: "/portal/:token", element: <GuestPortalPage /> }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <PanelLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: "hotels", element: <HotelsPage /> },
          { path: "rooms", element: <RoomsPage /> },
          {
            element: <PermissionRoute permission={Permissions.HotelsView} />,
            children: [{ path: "room-types", element: <RoomTypesPage /> }],
          },
          {
            element: <PermissionRoute permission={Permissions.UsersManage} />,
            children: [{ path: "users", element: <UsersPage /> }],
          },
          {
            element: <PermissionRoute permission={Permissions.GuestsManage} />,
            children: [{ path: "guests", element: <GuestsPage /> }],
          },
          {
            element: <PermissionRoute permission={Permissions.StaysManage} />,
            children: [
              { path: "stays", element: <StaysPage /> },
              { path: "stays/:id", element: <StayDetailsPage /> },
            ],
          },
          {
            element: <PermissionRoute permission={Permissions.ContentManage} />,
            children: [
              { path: "content", element: <ContentPagesPage /> },
              { path: "content/:pageType", element: <ContentPageEditPage /> },
            ],
          },
          {
            element: (
              <PermissionRoute permission={Permissions.HousekeepingManage} />
            ),
            children: [
              { path: "housekeeping", element: <HousekeepingTasksPage /> },
              {
                path: "housekeeping/templates",
                element: <ChecklistTemplatesPage />,
              },
              {
                path: "housekeeping/templates/new",
                element: <ChecklistTemplateEditPage />,
              },
              {
                path: "housekeeping/templates/:id",
                element: <ChecklistTemplateEditPage />,
              },
            ],
          },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
