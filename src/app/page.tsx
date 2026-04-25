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
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Filter, search, and explore mock data.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {mock.stats.map((s) => (
          <Card key={s.label}>
            <CardHeader className="pb-2">
              <CardDescription>{s.label}</CardDescription>
              <CardTitle className="text-2xl">{s.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                variant={s.delta.startsWith("+") ? "default" : "destructive"}
              >
                {s.delta}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Try the dropdowns and inputs.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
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
          <div className="space-y-2">
            <Label>Search</Label>
            <Input
              placeholder="Search anything…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="md:col-span-3 space-y-2">
            <Label>Notes</Label>
            <Input
              placeholder="Add a quick note"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actions</CardTitle>
          <CardDescription>Click the buttons to open popups.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
            <DialogTrigger render={<Button>View Filters</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Current Selection</DialogTitle>
                <DialogDescription>
                  These are the filters you have applied.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 text-sm">
                <div>Region: <strong>{region || "—"}</strong></div>
                <div>Department: <strong>{department || "—"}</strong></div>
                <div>Search: <strong>{search || "—"}</strong></div>
                <div>Notes: <strong>{notes || "—"}</strong></div>
              </div>
              <DialogFooter>
                <Button onClick={() => setDetailsOpen(false)}>Close</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <DialogTrigger render={<Button variant="destructive">Reset</Button>} />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Reset filters?</DialogTitle>
                <DialogDescription>
                  This will clear all selections.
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

          <Button
            variant="secondary"
            onClick={() => setLastAction("Filters applied")}
          >
            Apply
          </Button>
        </CardContent>
        {lastAction && (
          <>
            <Separator />
            <CardContent className="pt-4 text-sm text-muted-foreground">
              Last action: <span className="font-medium">{lastAction}</span>
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}
