"use client";

import { usePathname } from "next/navigation";
import { BotIcon, StarIcon, VideoIcon } from "lucide-react";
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
    icon: VideoIcon,
    label: "Prompt Registry",
    href: "/registry",
  },
  {
    icon: BotIcon,
    label: "Experimentation",
    href: "/experimentation",
  },
  {
    icon: BotIcon,
    label: "Datasets",
    href: "/datasets",
  },
];

const secondSection = [
  {
    icon: StarIcon,
    label: "Upgrade",
    href: "/upgrade",
  },
];

export const DashboardSidebar = () => {
  const pathname = usePathname();

  return (
    <Sidebar className="bg-card p-0">
      <SidebarHeader className="p-0">
        <Link href={"/"} className="flex items-center gap-2 p-2">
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
                      "h-14 p-4 hover:bg-linear-to-r/oklch border border-transparent hover:border-border/10 from-card from-5% via-30% via-card/50 to-card transition-colors duration-200",
                      pathname === item.href &&
                        "bg-linear-to-r/oklch border-border/10"
                    )}
                    isActive={pathname === item.href}
                    asChild
                  >
                    <Link href={item.href}>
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

        <SidebarSeparator />

        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {secondSection.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    className={cn(
                      "h-14 p-4 hover:bg-linear-to-r/oklch border border-transparent hover:border-border/10 from-card from-5% via-30% via-card/50 to-card transition-colors duration-200",
                      pathname === item.href &&
                        "bg-linear-to-r/oklch border-border/10"
                    )}
                    isActive={pathname === item.href}
                    asChild
                  >
                    <Link href={item.href}>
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

      <SidebarSeparator />

      <SidebarFooter>
        <DashboardUserButton />
      </SidebarFooter>
    </Sidebar>
  );
};
