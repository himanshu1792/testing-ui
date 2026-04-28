"use client";

import { useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  CircleDollarSign,
  ClipboardCheck,
  Eraser,
  Plus,
  Search,
  Send,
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import mock from "@/data/mock.json";

type Application = {
  id: string;
  name: string;
  type: string;
  status: string;
  amount: number;
  notes?: string;
};

const TYPES = ["Loan", "Credit Card", "Mortgage", "Insurance"];

function statusClass(status: string) {
  if (status === "Approved") return "bg-emerald-50 text-emerald-700";
  if (status === "Rejected") return "bg-red-50 text-red-700";
  if (status === "In Review") return "bg-amber-50 text-amber-700";
  return "bg-primary/10 text-primary";
}

export default function ApplicationsPage() {
  const [items, setItems] = useState<Application[]>(
    mock.applications as Application[]
  );
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const totals = useMemo(() => {
    const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);
    const approved = items.filter((item) => item.status === "Approved").length;
    return { totalAmount, approved };
  }, [items]);

  const filteredItems = items.filter((item) => {
    const value = `${item.id} ${item.name} ${item.type} ${item.status}`.toLowerCase();
    return value.includes(query.toLowerCase());
  });

  const resetForm = () => {
    setName("");
    setType("");
    setStatus("");
    setAmount("");
    setNotes("");
    setError(null);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !type || !status || !amount) {
      setError("All fields except notes are required.");
      return;
    }
    const next: Application = {
      id: `APP-${String(items.length + 1).padStart(3, "0")}`,
      name,
      type,
      status,
      amount: Number(amount),
      notes,
    };
    setItems([next, ...items]);
    resetForm();
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge variant="outline" className="mb-2 bg-background">
            <BriefcaseBusiness className="size-3" aria-hidden="true" />
            Intake management
          </Badge>
          <h1 className="text-2xl font-semibold tracking-normal sm:text-3xl">
            Applications
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create, review, and track customer applications in one workspace.
          </p>
        </div>
        <Button onClick={() => setQuery("")} variant="outline">
          <Search className="size-4" />
          Clear search
        </Button>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <Card size="sm" className="bg-background/95">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardDescription>Total applications</CardDescription>
              <CardTitle className="text-2xl">{items.length}</CardTitle>
            </div>
            <ClipboardCheck className="size-5 text-primary" aria-hidden="true" />
          </CardHeader>
        </Card>
        <Card size="sm" className="bg-background/95">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardDescription>Approved</CardDescription>
              <CardTitle className="text-2xl">{totals.approved}</CardTitle>
            </div>
            <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">
              Active
            </Badge>
          </CardHeader>
        </Card>
        <Card size="sm" className="bg-background/95">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div>
              <CardDescription>Requested value</CardDescription>
              <CardTitle className="text-2xl">
                ${totals.totalAmount.toLocaleString()}
              </CardTitle>
            </div>
            <CircleDollarSign className="size-5 text-primary" aria-hidden="true" />
          </CardHeader>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.35fr]">
        <Card className="bg-background/95">
          <CardHeader className="border-b">
            <CardTitle>New Application</CardTitle>
            <CardDescription>Capture the details required for review.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="grid gap-4">
              <div className="space-y-2">
                <Label>Applicant Name</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select value={type} onValueChange={(v) => setType(v ?? "")}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={status} onValueChange={(v) => setStatus(v ?? "")}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {mock.statuses.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Amount (USD)</Label>
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="10000"
                />
              </div>
              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional details"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <div className="flex flex-wrap gap-2">
                <Button type="submit">
                  <Plus className="size-4" />
                  Submit
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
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
                <CardTitle>Application Queue</CardTitle>
                <CardDescription>{filteredItems.length} records visible</CardDescription>
              </div>
              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-2.5 top-2 size-4 text-muted-foreground" />
                <Input
                  className="pl-8"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search applications"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredItems.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {a.id}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{a.name}</div>
                      {a.notes && (
                        <div className="max-w-48 truncate text-xs text-muted-foreground">
                          {a.notes}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>{a.type}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={statusClass(a.status)}>
                        {a.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ${a.amount.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredItems.length === 0 && (
              <div className="flex flex-col items-center gap-2 py-10 text-sm text-muted-foreground">
                <Send className="size-5" aria-hidden="true" />
                No applications match your search.
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
