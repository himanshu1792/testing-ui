"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Banknote,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileText,
  Filter,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import mock from "@/data/mock.json";

const metricIcons = [Users, FileText, BriefcaseBusiness, Banknote];

const workflow = [
  { label: "Submitted", value: 128, color: "bg-primary" },
  { label: "In review", value: 84, color: "bg-cyan-500" },
  { label: "Approved", value: 63, color: "bg-emerald-500" },
  { label: "Escalated", value: 17, color: "bg-amber-500" },
];

export default function DashboardPage() {
  const [region, setRegion] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <Badge variant="outline" className="bg-background">
            <Activity className="size-3" aria-hidden="true" />
            Live workspace
          </Badge>
          <div>
            <h1 className="text-2xl font-semibold tracking-normal text-foreground sm:text-3xl">
              Operations Dashboard
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Monitor application flow, support load, and active work queues.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" onClick={() => setLastAction("Report exported")}>
            <ArrowUpRight className="size-4" />
            Export
          </Button>
          <Button onClick={() => setLastAction("Workspace synced")}>
            <RefreshCw className="size-4" />
            Sync now
          </Button>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {mock.stats.map((s, index) => {
          const Icon = metricIcons[index] ?? Activity;
          const positive = s.delta.startsWith("+");
          return (
            <Card key={s.label} size="sm" className="bg-background/95">
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div>
                  <CardDescription>{s.label}</CardDescription>
                  <CardTitle className="mt-1 text-2xl font-semibold">
                    {s.value}
                  </CardTitle>
                </div>
                <span className="flex size-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <Badge
                  variant={positive ? "secondary" : "destructive"}
                  className={positive ? "bg-emerald-50 text-emerald-700" : ""}
                >
                  {s.delta}
                </Badge>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
        <Card className="bg-background/95">
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                <SlidersHorizontal className="size-4" aria-hidden="true" />
              </span>
              <div>
                <CardTitle>Work Filters</CardTitle>
                <CardDescription>Refine the operational view.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Region</Label>
                <Select value={region} onValueChange={(v) => setRegion(v ?? "")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    {mock.regions.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select
                  value={department}
                  onValueChange={(v) => setDepartment(v ?? "")}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {mock.departments.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Search</Label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-2 size-4 text-muted-foreground" />
                  <Input
                    className="pl-8"
                    placeholder="Search queues"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2 md:col-span-3">
                <Label>Notes</Label>
                <Input
                  placeholder="Add an internal note"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
          <Separator />
          <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-4">
            <div className="text-sm text-muted-foreground">
              {lastAction ? (
                <span>
                  Last action: <span className="font-medium text-foreground">{lastAction}</span>
                </span>
              ) : (
                <span>No workspace actions yet</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                <DialogTrigger render={<Button variant="outline" />} >
                  <Filter className="size-4" />
                  View filters
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Current Selection</DialogTitle>
                    <DialogDescription>
                      Active criteria for this workspace.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-3 rounded-lg border bg-muted/40 p-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Region</span>
                      <strong>{region || "-"}</strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Department</span>
                      <strong>{department || "-"}</strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Search</span>
                      <strong>{search || "-"}</strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Notes</span>
                      <strong>{notes || "-"}</strong>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={() => setDetailsOpen(false)}>Close</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                <DialogTrigger render={<Button variant="destructive" />}>
                  Reset
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Reset filters?</DialogTitle>
                    <DialogDescription>
                      This will clear every current selection.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setConfirmOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        setRegion("");
                        setDepartment("");
                        setSearch("");
                        setNotes("");
                        setLastAction("Filters reset");
                        setConfirmOpen(false);
                      }}
                    >
                      Reset
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Button onClick={() => setLastAction("Filters applied")}>
                Apply
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background/95">
          <CardHeader className="border-b">
            <CardTitle>Pipeline Health</CardTitle>
            <CardDescription>Current distribution across work stages.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {workflow.map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-muted-foreground">{item.value}</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className={`${item.color} h-2 rounded-full`}
                    style={{ width: `${Math.min(item.value, 140) / 1.4}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-background/95">
          <CardHeader className="border-b">
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Highest value submissions in review.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mock.applications.map((application) => (
              <div
                key={application.id}
                className="flex items-center justify-between gap-3 rounded-lg border bg-card p-3"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium">{application.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {application.id} - {application.type}
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="secondary">{application.status}</Badge>
                  <div className="mt-1 text-xs text-muted-foreground">
                    ${application.amount.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-background/95">
          <CardHeader className="border-b">
            <CardTitle>Support Signals</CardTitle>
            <CardDescription>Open ticket posture by urgency.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mock.tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between gap-3 rounded-lg border bg-card p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    {ticket.status === "Closed" ? (
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                    ) : (
                      <Clock3 className="size-4" aria-hidden="true" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-medium">{ticket.subject}</div>
                    <div className="text-xs text-muted-foreground">
                      {ticket.id} - {ticket.department}
                    </div>
                  </div>
                </div>
                <Badge
                  variant={ticket.priority === "Urgent" ? "destructive" : "secondary"}
                >
                  {ticket.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
