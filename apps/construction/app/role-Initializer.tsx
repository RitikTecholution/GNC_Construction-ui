import { useEffect } from "react";
import { useAuthStore } from "@libs/store";

export const RoleInitializer = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const setRoles = useAuthStore((state) => state.setRoles);
  const setIsAdmin = useAuthStore((state) => state.setIsAdminRole);
  const setPermissions = useAuthStore((state) => state.setRolePermissions);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);
  const BASE_URL = process.env.VITE_APPSEC_URL || "";

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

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

        if (!res.ok) {
          console.error("Failed to fetch /me:", res.status);
          return;
        }

        const data = await res.json();
        const roles = data?.role || [];
        setRoles(roles);

        const isPceAdmin = roles.some((role: any) => role.name === "Admin");
        const isPceProjectManager = roles.some(
          (role: any) => role.name === "Project Manager"
        );
        const isPceProjectUser = roles.some(
          (role: any) => role.name === "Read-Only User"
        );

        const permissions = {
          read: false,
          create: false,
          update: false,
          delete: false,
        };

        if (isPceAdmin) {
          Object.assign(permissions, {
            read: true,
            create: true,
            update: true,
            delete: true,
          });
        } else if (isPceProjectManager) {
          Object.assign(permissions, {
            read: true,
            create: true,
            update: true,
            delete: false,
          });
        } else if (isPceProjectUser) {
          Object.assign(permissions, {
            read: true,
            create: false,
            update: false,
            delete: false,
          });
        }

        setPermissions(permissions);
        setIsAdmin(isPceAdmin);

        if (data.accessToken) {
          setAccessToken(data.accessToken);
          sessionStorage.setItem("pce_token", data.accessToken);
        }
      } catch (err) {
        console.error("RoleInitializer fetch failed", err);
      }
    };

    // Call immediately on mount
    fetchUser();

    // Using set-interval to Re-run the function every 2 minutes
    // eslint-disable-next-line prefer-const
    intervalId = setInterval(fetchUser, 2 * 60 * 1000);

    // Cleanup
    return () => clearInterval(intervalId);
  }, []);

  return <>{children}</>;
};
