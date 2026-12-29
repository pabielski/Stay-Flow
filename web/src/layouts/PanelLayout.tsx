import { NavLink, Outlet, useNavigate } from "react-router";
import {
  Avatar,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import ApartmentIcon from "@mui/icons-material/Apartment";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { navigationSections } from "./navigation";
import { useAuth } from "../features/auth/hooks/useAuth";

const drawerWidth = 248;

function getInitials(fullName: string) {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function PanelLayout() {
  const { user, logout, hasPermission } = useAuth();
  const navigate = useNavigate();

  const visibleSections = navigationSections
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => !item.permission || hasPermission(item.permission),
      ),
    }))
    .filter((section) => section.items.length > 0);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: "background.paper",
            borderRight: 1,
            borderColor: "divider",
          },
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", px: 2.5, py: 2.5 }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <ApartmentIcon fontSize="small" />
          </Box>
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "primary.main" }}
          >
            StayFlow
          </Typography>
        </Stack>

        <Box component="nav" sx={{ flexGrow: 1, overflowY: "auto", px: 1.5 }}>
          {visibleSections.map((section) => (
            <List
              key={section.title ?? "top"}
              dense
              subheader={
                section.title ? (
                  <ListSubheader
                    disableSticky
                    sx={{
                      bgcolor: "transparent",
                      px: 1.5,
                      lineHeight: "32px",
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: 0.8,
                      textTransform: "uppercase",
                      color: "text.disabled",
                    }}
                  >
                    {section.title}
                  </ListSubheader>
                ) : undefined
              }
              sx={{ py: 0.5 }}
            >
              {section.items.map((item) => (
                <ListItemButton
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  end={item.end ?? item.path === "/"}
                  sx={{
                    borderRadius: 2,
                    mb: 0.25,
                    px: 1.5,
                    color: "text.secondary",
                    "& .MuiListItemIcon-root": {
                      minWidth: 34,
                      color: "text.secondary",
                    },
                    "& .MuiSvgIcon-root": { fontSize: 20 },
                    "&:hover": { bgcolor: "action.hover" },
                    "&.active": {
                      bgcolor: (theme) =>
                        alpha(theme.palette.primary.main, 0.08),
                      color: "primary.main",
                      "& .MuiListItemIcon-root": { color: "primary.main" },
                      "& .MuiListItemText-primary": { fontWeight: 600 },
                    },
                  }}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    slotProps={{ primary: { sx: { fontSize: 14 } } }}
                  />
                </ListItemButton>
              ))}
            </List>
          ))}
        </Box>

        <Divider />
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "center", px: 2, py: 1.5 }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              fontSize: 14,
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12),
              color: "primary.main",
            }}
          >
            {user ? getInitials(user.fullName) : ""}
          </Avatar>
          <Typography
            variant="body2"
            noWrap
            sx={{ flexGrow: 1, fontWeight: 500 }}
          >
            {user?.fullName}
          </Typography>
          <Tooltip title="Wyloguj">
            <IconButton
              size="small"
              aria-label="Wyloguj"
              onClick={handleLogout}
            >
              <LogoutOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, p: 3 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
