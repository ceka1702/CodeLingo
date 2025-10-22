
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { LayoutDashboard, Trophy, Code, ChevronRight, User } from "lucide-react";
import { languages } from "@/lib/data";
import { Icons } from "./icons";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2" aria-label="Página Inicial do CodeLingo">
            <Code className="size-7 text-accent" />
            <span className="text-xl font-bold">CodeLingo</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === "/dashboard"}>
              <Link href="/dashboard">
                <LayoutDashboard />
                Painel
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === "/leaderboard"}>
              <Link href="/leaderboard">
                <Trophy />
                Placar de Líderes
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname === "/settings"}>
              <Link href="/settings">
                <User />
                Perfil
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarGroup>
          <Collapsible defaultOpen={true}>
            <CollapsibleTrigger className="w-full">
              <SidebarGroupLabel className="w-full justify-between">
                Meus Cursos
                <ChevronRight className="h-4 w-4 transition-transform duration-200 [&[data-state=open]]:rotate-90" />
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenu>
                {languages.map((lang) => {
                  const LanguageIcon = Icons[lang.id as keyof typeof Icons];
                  return (
                    <SidebarMenuItem key={lang.id}>
                      <SidebarMenuButton
                        asChild
                        isActive={pathname.startsWith(`/learn/${lang.id}`)}
                      >
                        <Link href={`/learn/${lang.id}`}>
                          <LanguageIcon className="h-4 w-4" />
                          {lang.name}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

