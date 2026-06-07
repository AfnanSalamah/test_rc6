import { useAuth } from "../context/AuthContext";
import { PERMISSIONS, ROUTE_PERMISSIONS } from "./rbacConfig";

/**
 * Returns permission helpers scoped to the logged-in HR user's role.
 *
 * Usage:
 *   const { can, canAccessRoute, hrRole } = usePermissions();
 *   if (can('MANAGE_USERS')) { ... }
 *   if (canAccessRoute('/hr/settings')) { ... }
 */
export function usePermissions() {
  const { user } = useAuth();
  const hrRole = user?.hrRole ?? "admin";

  /** Returns true if the current role has the named feature permission. */
  function can(permission) {
    const allowed = PERMISSIONS[permission];
    if (!allowed) return false;
    return allowed.includes(hrRole);
  }

  /** Returns true if the current role may visit the given path. */
  function canAccessRoute(path) {
    const matchingRoute = Object.keys(ROUTE_PERMISSIONS)
      .filter((route) => path.startsWith(route))
      .sort((a, b) => b.length - a.length)[0]; // most specific match first
    if (!matchingRoute) return true;
    return ROUTE_PERMISSIONS[matchingRoute].includes(hrRole);
  }

  /** Returns true if the current role is in the supplied list. */
  function hasRole(...roles) {
    return roles.includes(hrRole);
  }

  return { can, canAccessRoute, hasRole, hrRole };
}
