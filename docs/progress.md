# Progress

## Done

- Login: ASP.NET Core Identity, JWT, permission-based policies, login screen
- Users: list and create (web)
- Hotels: CRUD (web), hotel list (mobile)
- Room types: CRUD with price per night (backend + web)
- Rooms: CRUD with room type filter (backend + web)
- Hotel scoping: users without `hotels.all` see and manage only their own hotel

## Deferred

- Roles module: list, create, edit role permissions (requirement 11, needed for 5.0)
- Replace `ROLE_NAMES` in the web app with `GET /api/roles`
- Translate ASP.NET Core Identity password error messages to Polish
- Users: edit and deactivate
- Rooms: `GET /api/rooms/{id}` for the room details screen in mobile
- Rooms: editing a room whose room type was deactivated is blocked (require an active type only when the type changes)
- Rooms: block deactivation of a room with an active or upcoming stay (after stays exist)
- Web: put `/rooms` under `PermissionRoute` (HotelsView), like `/room-types`
- Web: `useRoomTypes` should not query with `hotelId = 0` (add `enabled`)
- Web: run `prettier --write src` in a separate commit
- Web: 401 on login redirects instead of showing the error (`http.ts`)
