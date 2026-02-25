"use client";

import { DataTable } from "@/components/ui/data-table";
import { employeeColumns } from "@/components/employees/columns";
import { employeeGlobalFilterFn } from "@/lib/employee-filter";
import type { Employee } from "@/lib/types";

interface EmployeeListProps {
  employees: Employee[];
}

export function EmployeeList({ employees }: EmployeeListProps) {
  return (
    <DataTable
      columns={employeeColumns}
      data={employees}
      searchPlaceholder="Search employees..."
      globalFilterFn={employeeGlobalFilterFn}
      enablePagination
      pageSize={10}
    />
  );
}
