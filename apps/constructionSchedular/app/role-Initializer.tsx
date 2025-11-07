import { useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@libs/store';

export const RoleInitializer = ({ children }: { children: React.ReactNode }) => {
  const setRoles = useAuthStore((state) => state.setRoles);
  const setIsAdmin = useAuthStore((state) => state.setIsAdminRole);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // #TODO: Replace with proper BASE_URL from env
        const { data } = await axios.get("https://dev-cw-appsec.techo.camp/api/user/me", {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        });

        const roles = data?.role || [];
        setRoles(roles);

        const hasAdminRole = roles.some(
          (role: any) => String(role.name) === 'GNC_CS Mode Admin' // Construction Schedular admin role
        );
        setIsAdmin(hasAdminRole);
      } catch (err) {
        console.error("RoleInitializer fetch failed", err);
      }
    };

    fetchUser();
  }, []);

  return <>{children}</>;
};