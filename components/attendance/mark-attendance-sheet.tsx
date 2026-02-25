"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { markAttendance } from "@/lib/api";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PlusIcon } from "lucide-react";
import type { Attendance } from "@/lib/types";

interface MarkAttendanceSheetProps {
  employeeId: string;
  todayMarked?: boolean;
}

function formatToday(): string {
  return new Date().toISOString().slice(0, 10);
}

export function MarkAttendanceSheet({
  employeeId,
  todayMarked = false,
}: MarkAttendanceSheetProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(formatToday());
  const [status, setStatus] = useState<Attendance["status"]>("Present");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await markAttendance({
        employee_id: employeeId,
        date,
        status,
      });
      setOpen(false);
      setDate(formatToday());
      setStatus("Present");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to mark attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button size="sm" disabled={todayMarked}>
          <PlusIcon className="size-4" />
          Mark attendance
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Mark attendance</SheetTitle>
          <SheetDescription>
            Add attendance record for a specific date.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as Attendance["status"])}
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Present">Present</SelectItem>
                <SelectItem value="Absent">Absent</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Saving..." : "Mark attendance"}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
