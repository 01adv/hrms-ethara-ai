"use client";

import { DataTable } from "@/components/ui/data-table";
import { employeeColumns } from "@/components/employees/columns";
import type { Employee } from "@/lib/types";

interface EmployeeListProps {
  employees: Employee[];
}

export function EmployeeList({ employees }: EmployeeListProps) {
  return (
    <div className="w-full h-full bg-pink-200">

    <DataTable columns={employeeColumns} data={employees} />
    </div>
  );
}
