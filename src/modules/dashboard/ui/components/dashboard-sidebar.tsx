"use client";

import { usePathname } from "next/navigation";
import { StarIcon } from "lucide-react";
import { FiDatabase } from "react-icons/fi";
import { HiOutlineRectangleStack } from "react-icons/hi2";
import { RiDashboardFill } from "react-icons/ri";
import { TbPrompt } from "react-icons/tb";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

import { DashboardUserButton } from "./dashboard-user-button";

const firstSection = [
  {
    icon: RiDashboardFill,
    label: "Home",
    href: "/",
  },
  {
    icon: HiOutlineRectangleStack,
    label: "Registry",
    href: "/registry",
  },
  {
    icon: TbPrompt,
    label: "Experimentation",
    href: "/experimentation",
  },
  {
    icon: FiDatabase,
    label: "Datasets",
    href: "/datasets",
  },
];

// const secondSection = [
//   {
//     icon: StarIcon,
//     label: "Upgrade",
//     href: "/upgrade",
//   },
// ];

export const DashboardSidebar = () => {
  const pathname = usePathname();

  return (
    <Sidebar className="p-0">
      <SidebarHeader className="p-0 h-14">
        <Link href={"/"} className="flex items-center gap-2 py-2.5 px-3">
          <Image
            src={"/logo.svg"}
            alt={"logo"}
            height={36}
            width={36}
            className="invert"
          />
          <p className="text-lg font-semibold">MINI INTELLECT</p>
        </Link>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent className="p-0">
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {firstSection.map((item) => (
                <SidebarMenuItem key={item.href} className="p-0">
                  <SidebarMenuButton
                    className={cn(
                      "h-14 p-4 hover:bg-gradient-to-tl hover:from-primary/10 hover:to-card transition-all duration-300 uppercase",
                      pathname === item.href &&
                        "bg-gradient-to-tl from-primary/10 to-card border-r-4 border-primary"
                    )}
                    asChild
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="size-5" />
                      <span className="text-sm font-medium tracking-tight">
                        {item.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        {/* <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {secondSection.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    className={cn(
                      "h-14 p-4 hover:bg-gradient-to-tl hover:from-primary/10 hover:to-card transition-all duration-300 uppercase",
                      pathname === item.href &&
                        "bg-gradient-to-tl from-primary/10 to-card border-r-4 border-primary"
                    )}
                    isActive={pathname === item.href}
                    asChild
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="size-5" />
                      <span className="text-sm font-medium tracking-tight">
                        {item.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup> */}
        <SidebarSeparator />
        <DashboardUserButton />
      </SidebarFooter>
    </Sidebar>
  );
};
