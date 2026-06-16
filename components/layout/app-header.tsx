"use client"

import { usePathname } from "next/navigation"
import {
  BellIcon,
  CommandIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UserCircleIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

const pageMeta: Record<string, { title: string; eyebrow: string }> = {
  "/": { title: "Dashboard", eyebrow: "Overview" },
  "/employees": { title: "Employees", eyebrow: "People operations" },
  "/coaching": { title: "Coaching", eyebrow: "Performance enablement" },
}

export function AppHeader() {
  const pathname = usePathname()
  const meta = pageMeta[pathname] ?? pageMeta["/"]

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b bg-background/90 px-3 backdrop-blur-xl md:px-5">
      <SidebarTrigger className="-ml-1" />
      <Separator
        orientation="vertical"
        className="hidden data-vertical:h-4 data-vertical:self-auto sm:block"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium leading-4 text-muted-foreground">
          {meta.eyebrow}
        </p>
        <h1 className="truncate text-sm font-semibold leading-5">
          {meta.title}
        </h1>
      </div>
      <div className="hidden h-9 w-full max-w-sm items-center gap-2 rounded-xl border bg-card px-3 shadow-xs md:flex">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <Input
          aria-label="Search workspace"
          placeholder="Search employees, reviews, coaching..."
          className="h-full flex-1 border-0 px-0 shadow-none focus-visible:ring-0"
        />
        <kbd className="shrink-0 self-center rounded border bg-muted px-1.5 py-0.5 text-[10px] leading-none text-muted-foreground">
          Ctrl K
        </kbd>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button size="sm" className="hidden sm:inline-flex">
            <PlusIcon />
            New
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create workspace item</DialogTitle>
            <DialogDescription>
              Start a new employee record, coaching plan, or follow-up task.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            {["Employee profile", "Coaching session", "Performance note"].map(
              (item) => (
                <Button key={item} variant="outline" className="justify-start">
                  <CommandIcon />
                  {item}
                </Button>
              )
            )}
          </div>
          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
      <Button variant="ghost" size="icon-sm" aria-label="Notifications">
        <BellIcon />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon-sm" aria-label="Open account menu">
            <UserCircleIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>Digital Minds</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <UserCircleIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon />
            Settings
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
