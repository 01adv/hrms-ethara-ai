"use client";

import { ColumnDef } from "@tanstack/react-table";
import type { Employee } from "@/lib/types";
import { EmployeeActions } from "./employee-actions";

export const employeeColumns: ColumnDef<Employee>[] = [
  {
    accessorKey: "employee_id",
    header: "ID",
  },
  {
    accessorKey: "full_name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <EmployeeActions employeeId={row.original.employee_id} />
    ),
  },
];
