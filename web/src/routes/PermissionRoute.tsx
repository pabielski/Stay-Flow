import { Outlet } from "react-router";
import { useAuth } from "../features/auth/hooks/useAuth";
import { ForbiddenPage } from "../pages/ForbiddenPage";

type PermissionRouteProps = {
  permission: string;
};

export function PermissionRoute({ permission }: PermissionRouteProps) {
  const { hasPermission } = useAuth();

  if (!hasPermission(permission)) {
    return <ForbiddenPage />;
  }

  return <Outlet />;
}
