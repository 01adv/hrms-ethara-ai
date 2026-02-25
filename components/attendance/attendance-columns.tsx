"use client";

import { ColumnDef } from "@tanstack/react-table";
import type { Attendance } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export const attendanceColumns: ColumnDef<Attendance>[] = [
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      const date = row.getValue("date") as string;
      return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as Attendance["status"];
      return (
        <Badge
          variant={status === "Present" ? "default" : "secondary"}
        >
          {status}
        </Badge>
      );
    },
  },
];
