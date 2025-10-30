import { useEffect } from 'react';
import { apiConnector } from '@libs/services';
import { useAuthStore } from '@libs/store';
import { ADMIN, GNC_PCE } from './utils/constants';

export const RoleInitializer = ({ children }: { children: React.ReactNode }) => {
  const setRoles = useAuthStore((state) => state.setRoles);
  const setIsAdmin = useAuthStore((state) => state.setIsAdminRole);
  const setPermissions = useAuthStore((state) => state.setRolePermissions);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const BASE_URL = process.env.VITE_APPSEC_URL || "";

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await apiConnector(
          "GET",
          `${BASE_URL}/api/user/me`
        );
        // console.log("RBAC",data);
        
        const roles = data?.role || [];
        setRoles(roles);

        const gncPcePermissionsData = roles.find(
          (role: any) => role.name?.toLowerCase().includes(GNC_PCE) // Adjust for other roles if needed
        );
        const isPceAdmin = roles.some(
          (role: any) => role.name?.toLowerCase().includes(GNC_PCE) && role.name?.toLowerCase().includes(ADMIN) // Adjust for other roles if needed
        );
        const permissions = {
          read: false,
          create: false,
          update: false,
          delete: false,
        };

        if (gncPcePermissionsData?.permissions?.length) {
          gncPcePermissionsData.permissions.forEach((perm: any) => {
            const permName = perm.name?.toLowerCase() || '';

            if (permName.includes('read')) {
              permissions.read = true;
            } else if (permName.includes('create')) {
              permissions.create = true;
            } else if (permName.includes('update')) {
              permissions.update = true;
            } else if (permName.includes('delete')) {
              permissions.delete = true;
            }
          });
        }
        setAccessToken(data.accessToken);
        setPermissions(permissions);
        setIsAdmin(isPceAdmin);

      } catch (err) {
        console.error("RoleInitializer fetch failed", err);
      }
    };

    fetchUser();
  }, []);

  return <>{children}</>;
};
