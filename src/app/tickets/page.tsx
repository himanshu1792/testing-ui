"use client";

import { useState } from "react";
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

export default function TicketsPage() {
  const [items, setItems] = useState<Ticket[]>(mock.tickets as Ticket[]);
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("");
  const [department, setDepartment] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Ticket | null>(null);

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
    setSubject("");
    setPriority("");
    setDepartment("");
    setDescription("");
  };

  const visible =
    filter === "all" ? items : items.filter((t) => t.priority === filter);

  const priorityColor = (p: string) =>
    p === "Urgent"
      ? "destructive"
      : p === "High"
      ? "default"
      : ("secondary" as const);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tickets</h1>
        <p className="text-muted-foreground">
          Open a new ticket and view existing ones.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Ticket</CardTitle>
          <CardDescription>Submit and it will appear below.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label>Subject</Label>
              <Input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary"
              />
            </div>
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
              <Select value={department} onValueChange={(v) => setDepartment(v ?? "")}>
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
            <div className="space-y-2 md:col-span-2">
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue…"
                rows={4}
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit">Open Ticket</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>All Tickets ({visible.length})</CardTitle>
            <CardDescription>Click a row to see details.</CardDescription>
          </div>
          <div className="w-48">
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
        </CardHeader>
        <CardContent className="space-y-2">
          {visible.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelected(t)}
              className="w-full text-left rounded-md border p-3 hover:bg-accent transition-colors flex items-center gap-3"
            >
              <span className="font-mono text-xs text-muted-foreground w-20">
                {t.id}
              </span>
              <span className="flex-1 font-medium">{t.subject}</span>
              <Badge variant={priorityColor(t.priority)}>{t.priority}</Badge>
              <Badge variant="outline">{t.department}</Badge>
              <Badge variant="secondary">{t.status}</Badge>
            </button>
          ))}
          {visible.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-6">
              No tickets match the filter.
            </p>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selected?.subject}</DialogTitle>
            <DialogDescription>Ticket {selected?.id}</DialogDescription>
          </DialogHeader>
          <div className="space-y-2 text-sm">
            <div>Priority: <strong>{selected?.priority}</strong></div>
            <div>Department: <strong>{selected?.department}</strong></div>
            <div>Status: <strong>{selected?.status}</strong></div>
            {selected?.description && (
              <div className="pt-2">
                <div className="text-muted-foreground">Description</div>
                <p>{selected.description}</p>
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
