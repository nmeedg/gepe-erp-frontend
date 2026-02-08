import { addToast } from "@heroui/react";
import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  LogOutIcon,
  MoreHorizontal,
  Settings2,
  SettingsIcon,
  Sparkles,
} from "lucide-react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";

export function NavUser() {
  const [cookies, setCookie, removeCookie] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const handleLogout = () => {
    removeCookie("access_token", { path: "/" });
    navigate("/auth/login");
    addToast({
      color: "primary",
      title: "Deconnexion reussie",
    });
  };
  
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton className="text-sidebar-foreground/70">
            <SettingsIcon />
            <span>Parametres</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton
            onClick={handleLogout}
            variant="outline"
            className="text-destructive hover:cursor-pointer"
          >
            <LogOutIcon />
            <span>Deconnexion</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
