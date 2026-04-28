"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, BriefcaseBusiness, FileText, Gauge, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Dashboard", icon: Gauge },
  { href: "/applications", label: "Applications", icon: BriefcaseBusiness },
  { href: "/tickets", label: "Tickets", icon: FileText },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-fit items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
            T
          </span>
          <span className="text-sm font-semibold tracking-normal">TestUI Ops</span>
        </Link>
        <div className="flex flex-1 items-center gap-1 overflow-x-auto px-1">
          {links.map((l) => {
            const Icon = l.icon;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  pathname === l.href
                    ? "bg-primary/10 text-primary ring-1 ring-primary/20"
                    : ""
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {l.label}
              </Link>
            );
          })}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="outline" size="sm" aria-label="Search">
            <Search className="size-4" />
            <span>Search</span>
          </Button>
          <Button variant="outline" size="icon-sm" aria-label="Notifications">
            <Bell className="size-4" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
