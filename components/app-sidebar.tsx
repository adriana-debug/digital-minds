"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  ClipboardListIcon,
  HomeIcon,
  LayoutDashboardIcon,
  UsersIcon,
  UserCircleIcon,
  SettingsIcon,
  BellIcon,
  ChevronUpIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboardIcon },
  { href: "/employees", label: "Employees", icon: UsersIcon },
  { href: "/coaching", label: "Coaching", icon: ClipboardListIcon },
]



/** Metric pill used in the sidebar footer health card */
function HealthBar({ value }: { value: number }) {
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-sidebar-primary transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar {...props}>
      {/* ── Brand header ── */}
      <SidebarHeader className="p-3 pb-2">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-sidebar-accent"
          aria-label="Digital Minds home"
        >
          {/* Logo mark badge */}
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl overflow-hidden">
            <img
              src="/cropped-dm-favicon.png"
              alt="Digital Minds logo"
              className="size-7 object-contain"
            />
          </span>
          <span className="grid min-w-0">
            <span className="truncate text-sm font-bold text-sidebar-foreground">
              Digital Minds
            </span>
            <span className="truncate text-[11px] font-medium text-sidebar-foreground/50 tracking-wide uppercase">
              Information Hub
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarSeparator className="mx-3" />

      {/* ── Navigation ── */}
      <SidebarContent className="mt-1">
        <SidebarGroup className="px-2 py-1">
          <SidebarGroupLabel className="mb-1 text-sidebar-foreground/40 tracking-widest text-[10px] uppercase">
            Main menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.label}
                      isActive={isActive}
                      className={cn(
                        "h-9 rounded-xl text-sidebar-foreground/70 transition-all",
                        isActive &&
                          "border-l-2 border-sidebar-primary bg-sidebar-accent !text-sidebar-foreground pl-[calc(0.5rem-2px)] font-semibold"
                      )}
                    >
                      <Link href={item.href}>
                        <item.icon
                          className={cn(
                            "size-4",
                            isActive && "text-sidebar-primary"
                          )}
                        />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* ── Footer ── */}
      <SidebarFooter className="p-3 pt-2 space-y-2">
        {/* Workspace health card */}
        <div className="rounded-xl border border-sidebar-border bg-sidebar-accent p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-sidebar-foreground">Workspace health</p>
            <span className="text-[10px] font-bold text-sidebar-primary">96%</span>
          </div>
          <HealthBar value={96} />
          <p className="mt-1.5 text-[11px] text-sidebar-foreground/50">
            All systems operational
          </p>
        </div>

        {/* User account row */}
        <div className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-sidebar-accent cursor-pointer">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground text-xs font-bold">
            DM
          </span>
          <span className="grid min-w-0 flex-1">
            <span className="truncate text-sm font-medium text-sidebar-foreground">Admin User</span>
            <span className="truncate text-[11px] text-sidebar-foreground/50">admin@digitalminds.io</span>
          </span>
          <ChevronUpIcon className="size-3.5 shrink-0 text-sidebar-foreground/40" />
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
