"use client";

import * as React from "react";
import { AnvilIcon, Banknote, UsersRound } from "lucide-react";

import { NavMain } from "~/components/nav-main";
import { NavUser } from "~/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarRail,
} from "~/components/ui/sidebar";

// This is sample data.
const data = {
  navMain: [
    {
      title: "Financier",
      url: "#",
      icon: <Banknote />,
      isActive: true,
      items: [
        {
          title: "Comptes",
          url: "/comptes",
        },
        {
          title: "Recettes",
          url: "/recettes",
        },
        {
          title: "Depenses",
          url: "/depenses",
        },
      ],
    },

    {
      title: "Materiels",
      url: "#",
      icon: <AnvilIcon />,
      items: [
        {
          title: "Bien mobilier",
          url: "#",
        },
        {
          title: "Bien immobilier",
          url: "#",
        },

        {
          title: "Document",
          url: "#",
        },
        {
          title: "Oeuvre d'art",
          url: "#",
        },
      ],
    },
    {
      title: "Immateriels",
      url: "#",
      icon: <UsersRound />,
      items: [
        {
          title: "Ressources humaines",
          url: "#",
        },
        {
          title: "Savoirs et Connaissances",
          url: "#",
        },
        {
          title: "Evenements",
          url: "#",
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" collapsible="icon" {...props}>
      <SidebarHeader className="flex flex-row gap-2 p-4 items-center">
        <SidebarMenuButton size={"lg"} tooltip={"MyChurch"}>
          <img src="/logo-icon.svg" className="size-6" />
          <span className="text-lg font-bold text-primary">MyChurch</span>
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
