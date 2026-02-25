"use client";

import { ColumnDef } from "@tanstack/react-table";
import type { Employee } from "@/lib/types";
import { EmployeeActions } from "./employee-actions";
import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

function SortableHeader({
  label,
  column,
}: {
  label: string;
  column: { getIsSorted: () => false | "asc" | "desc"; toggleSorting: (desc?: boolean) => void };
}) {
  const sorted = column.getIsSorted();
  const SortIcon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown;

  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8 cursor-pointer hover:bg-muted/50"
      onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    >
      {label}
      <SortIcon className="ml-2 size-4 shrink-0" />
    </Button>
  );
}

export const employeeColumns: ColumnDef<Employee>[] = [
  {
    accessorKey: "employee_id",
    header: ({ column }) => (
      <SortableHeader label="ID" column={column} />
    ),
  },
  {
    accessorKey: "full_name",
    header: ({ column }) => (
      <SortableHeader label="Name" column={column} />
    ),
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <SortableHeader label="Email" column={column} />
    ),
  },
  {
    accessorKey: "department",
    header: ({ column }) => (
      <SortableHeader label="Department" column={column} />
    ),
  },
  {
    id: "actions",
    enableSorting: false,
    cell: ({ row }) => (
      <EmployeeActions employeeId={row.original.employee_id} />
    ),
  },
];
