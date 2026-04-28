"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Eraser,
  Headphones,
  MessageSquarePlus,
  Search,
  TicketCheck,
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
import { Textarea } from "@/components/ui/textarea";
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
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import mock from "@/data/mock.json";

type Ticket = {
  id: string;
  subject: string;
  priority: string;
  department: string;
  status: string;
  description?: string;
};

function priorityClass(priority: string) {
  if (priority === "Urgent") return "bg-red-50 text-red-700";
  if (priority === "High") return "bg-amber-50 text-amber-700";
  if (priority === "Medium") return "bg-cyan-50 text-cyan-700";
  return "bg-emerald-50 text-emerald-700";
}

export default function TicketsPage() {
  const [items, setItems] = useState<Ticket[]>(mock.tickets as Ticket[]);
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Ticket | null>(null);

  const visible = items.filter((ticket) => {
    const matchesPriority = filter === "all" || ticket.priority === filter;
    const searchable =
      `${ticket.id} ${ticket.subject} ${ticket.department} ${ticket.status}`.toLowerCase();
    return matchesPriority && searchable.includes(query.toLowerCase());
  });

  const totals = useMemo(() => {
    const urgent = items.filter((item) => item.priority === "Urgent").length;
    const closed = items.filter((item) => item.status === "Closed").length;
    return { urgent, closed };
  }, [items]);

  const clearForm = () => {
    setSubject("");
    setPriority("");
    setDepartment("");
    setDescription("");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !priority || !department) return;
    const next: Ticket = {
      id: `TKT-${100 + items.length + 1}`,
      subject,
      priority,
      department,
      description,
      status: "Open",
    };
    setItems([next, ...items]);
    clearForm();
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge variant="outline" className="mb-2 bg-background">
            <Headphones className="size-3" aria-hidden="true" />
            Service desk
          </Badge>
          <h1 className="text-2xl font-semibold tracking-normal sm:text-3xl">
            Tickets
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Triage requests, review impact, and keep support work moving.
          </p>
        </div>
        <Button variant="outline" onClick={() => setFilter("all")}>
          <TicketCheck className="size-4" />
          Show all
        </Button>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <Card size="sm" className="bg-background/95">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardDescription>Total tickets</CardDescription>
              <CardTitle className="text-2xl">{items.length}</CardTitle>
            </div>
            <TicketCheck className="size-5 text-primary" aria-hidden="true" />
          </CardHeader>
        </Card>
        <Card size="sm" className="bg-background/95">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardDescription>Urgent</CardDescription>
              <CardTitle className="text-2xl">{totals.urgent}</CardTitle>
            </div>
            <AlertTriangle className="size-5 text-destructive" aria-hidden="true" />
          </CardHeader>
        </Card>
        <Card size="sm" className="bg-background/95">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardDescription>Closed</CardDescription>
              <CardTitle className="text-2xl">{totals.closed}</CardTitle>
            </div>
            <CheckCircle2 className="size-5 text-emerald-600" aria-hidden="true" />
          </CardHeader>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.35fr]">
        <Card className="bg-background/95">
          <CardHeader className="border-b">
            <CardTitle>Create Ticket</CardTitle>
            <CardDescription>Log the minimum details required for triage.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="grid gap-4">
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief summary"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select value={priority} onValueChange={(v) => setPriority(v ?? "")}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      {mock.priorities.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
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
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue"
                  rows={4}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="submit">
                  <MessageSquarePlus className="size-4" />
                  Open ticket
                </Button>
                <Button type="button" variant="outline" onClick={clearForm}>
                  <Eraser className="size-4" />
                  Clear
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-background/95">
          <CardHeader className="border-b">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <CardTitle>Ticket Queue</CardTitle>
                <CardDescription>{visible.length} requests visible</CardDescription>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative sm:w-64">
                  <Search className="pointer-events-none absolute left-2.5 top-2 size-4 text-muted-foreground" />
                  <Input
                    className="pl-8"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search tickets"
                  />
                </div>
                <div className="sm:w-44">
                  <Select value={filter} onValueChange={(v) => setFilter(v ?? "all")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All priorities</SelectItem>
                      {mock.priorities.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {visible.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelected(t)}
                className="grid w-full gap-3 rounded-lg border bg-card p-3 text-left transition-colors hover:bg-muted/50 sm:grid-cols-[88px_1fr_auto] sm:items-center"
              >
                <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                <span className="min-w-0">
                  <span className="block truncate font-medium">{t.subject}</span>
                  <span className="text-xs text-muted-foreground">{t.department}</span>
                </span>
                <span className="flex flex-wrap gap-2 sm:justify-end">
                  <Badge variant="secondary" className={priorityClass(t.priority)}>
                    {t.priority}
                  </Badge>
                  <Badge variant={t.status === "Closed" ? "outline" : "secondary"}>
                    {t.status}
                  </Badge>
                </span>
              </button>
            ))}
            {visible.length === 0 && (
              <div className="flex flex-col items-center gap-2 py-10 text-sm text-muted-foreground">
                <TicketCheck className="size-5" aria-hidden="true" />
                No tickets match the current filters.
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selected?.subject}</DialogTitle>
            <DialogDescription>Ticket {selected?.id}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 rounded-lg border bg-muted/40 p-3 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Priority</span>
              <strong>{selected?.priority}</strong>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Department</span>
              <strong>{selected?.department}</strong>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">Status</span>
              <strong>{selected?.status}</strong>
            </div>
            {selected?.description && (
              <div className="border-t pt-3">
                <div className="text-muted-foreground">Description</div>
                <p className="mt-1">{selected.description}</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => setSelected(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
