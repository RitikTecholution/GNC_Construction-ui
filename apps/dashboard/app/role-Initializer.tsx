import { useEffect } from 'react';
import { apiConnector } from '@libs/services';
import { useAuthStore } from '@libs/store';
import { GNC_PCE, ADMIN, DASHBOARD } from '.../../../apps/construction/app/utils/constants';

export const RoleInitializer = ({ children }: { children: React.ReactNode }) => {
  const setRoles = useAuthStore((state) => state.setRoles);
  const setIsAdmin = useAuthStore((state) => state.setIsAdminRole);
  const setPermissions = useAuthStore((state) => state.setRolePermissions);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  const BASE_URL = process.env.VITE_APPSEC_URL || "";

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/user/me`, {
          method: "GET",
          credentials: "include",
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache",
            "Pragma": "no-cache",
          }
        });

        const data = await res.json();
        // console.log("RBAC dashboard", data);
        const roles = data?.role || [];
        setRoles(roles);

        //  Identify Dashboard-related roles for now if the API is success then giving admin access
        const isDashboardAdmin = roles.some(
          (role: any) => role.name === "Dashboard Admin || Dashboard Manager || Dashboard User || Dashboard Read-Only User"
        );

        const permissions = {
          read: false,
          create: false,
          update: false,
          delete: false,
        };

        //  Role-based permission logic
        // if (isDashboardAdmin) {
        //   console.log("isadminnnnn1234")
        //   permissions.read = true;
        //   permissions.create = true;
        //   permissions.update = true;
        //   permissions.delete = true;
        // } 
        
        setAccessToken(data.accessToken);
        setPermissions(permissions);
        if (data && data?.role) {
          setIsAdmin(true);
        }

      } catch (err) {
        console.error("RoleInitializer fetch failed", err);
      }
    };

    fetchUser();
  }, []);

  return <>{children}</>;
};
