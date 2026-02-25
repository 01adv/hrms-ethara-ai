"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MarkAttendanceDialog } from "./mark-attendance-dialog";
import { ChevronLeftIcon } from "lucide-react";
import type { Attendance } from "@/lib/types";

function formatToday(): string {
  return new Date().toISOString().slice(0, 10);
}

interface AttendancePageHeaderProps {
  employeeId: string;
  attendance: Attendance[];
}

export function AttendancePageHeader({
  employeeId,
  attendance,
}: AttendancePageHeaderProps) {
  const today = formatToday();
  const todayMarked = attendance.some((a) => a.date === today);

  return (
    <div className="flex items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/employees">
            <ChevronLeftIcon className="size-4" />
            <span className="sr-only">Back to employees</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-semibold">
            Attendance — {employeeId}
          </h1>
          <p className="text-muted-foreground text-sm">
            {attendance.length} record{attendance.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>
      <MarkAttendanceDialog
        employeeId={employeeId}
        todayMarked={todayMarked}
      />
    </div>
  );
}
