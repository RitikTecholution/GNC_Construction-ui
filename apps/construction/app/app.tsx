// App.tsx
import { Outlet } from "react-router-dom";
import { RoleInitializer } from "./role-Initializer";

export default function App() {

  return (
    <div>
      <RoleInitializer>
      <Outlet />
      </RoleInitializer>
    </div>
  );
}
