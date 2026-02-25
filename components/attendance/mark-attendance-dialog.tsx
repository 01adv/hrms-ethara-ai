"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { markAttendance } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlusIcon } from "lucide-react";
import type { Attendance } from "@/lib/types";

interface MarkAttendanceDialogProps {
  employeeId: string;
  todayMarked?: boolean;
  /** Custom trigger (e.g. icon button). When provided, replaces the default trigger. */
  trigger?: React.ReactNode;
}

function formatToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatTodayDisplay(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function MarkAttendanceDialog({
  employeeId,
  todayMarked = false,
  trigger,
}: MarkAttendanceDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Attendance["status"]>("Present");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await markAttendance({
        employee_id: employeeId,
        date: formatToday(),
        status,
      });
      setOpen(false);
      setStatus("Present");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to mark attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button size="sm" disabled={todayMarked}>
            <PlusIcon className="size-4" />
            Mark attendance
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="space-y-1.5 pb-4">
          <DialogTitle>Mark attendance</DialogTitle>
          <DialogDescription>
            Mark attendance for today. You can only record attendance for the
            current day.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="date" className="text-sm font-medium">
              Date
            </Label>
            <Input
              id="date"
              type="text"
              value={formatTodayDisplay()}
              disabled
              readOnly
              className="bg-muted/50 cursor-not-allowed"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status" className="text-sm font-medium">
              Status
            </Label>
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
          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Mark attendance"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
