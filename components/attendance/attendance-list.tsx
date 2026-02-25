"use client";

import { DataTable } from "@/components/ui/data-table";
import { attendanceColumns } from "./attendance-columns";
import type { Attendance } from "@/lib/types";

interface AttendanceListProps {
  attendance: Attendance[];
}

export function AttendanceList({ attendance }: AttendanceListProps) {
  return (
    <DataTable
        columns={attendanceColumns}
        data={attendance}
        enablePagination={attendance.length > 10}
        pageSize={10}
      />
  );
}
