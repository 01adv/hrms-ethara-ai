"use client";

import { useRouter } from "next/navigation";
import { deleteEmployee } from "@/lib/api";
import type { Employee } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface EmployeeListProps {
  employees: Employee[];
}

export function EmployeeList({ employees }: EmployeeListProps) {
  const router = useRouter();

  const handleDelete = async (employeeId: string) => {
    try {
      await deleteEmployee(employeeId);
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  if (employees.length === 0) {
    return <p className="text-muted-foreground">No employees yet.</p>;
  }

  return (
    <ul className="divide-y divide-border">
      {employees.map((emp) => (
        <li
          key={emp.id}
          className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
        >
          <div>
            <p className="font-medium">{emp.full_name}</p>
            <p className="text-sm text-muted-foreground">
              {emp.employee_id} · {emp.department} · {emp.email}
            </p>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(emp.employee_id)}
          >
            Delete
          </Button>
        </li>
      ))}
    </ul>
  );
}
