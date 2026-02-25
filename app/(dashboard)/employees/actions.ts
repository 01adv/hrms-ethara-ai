"use server";

import { revalidatePath } from "next/cache";
import { getEmployees, createEmployee } from "@/lib/api";
import type { CreateEmployeeInput, Employee } from "@/lib/types";

function getNextEmployeeId(employees: Employee[]): string {
  const maxNum = employees.reduce((max, e) => {
    const match = e.employee_id.match(/^EMP(\d+)$/i);
    return match ? Math.max(max, parseInt(match[1], 10)) : max;
  }, 0);
  return `EMP${String(maxNum + 1).padStart(3, "0")}`;
}

export async function getNextEmployeeIdAction(): Promise<string> {
  const { employees } = await getEmployees();
  return getNextEmployeeId(employees);
}

export type CreateEmployeeState = {
  error?: string;
  success?: boolean;
};

export async function createEmployeeAction(
  _prevState: CreateEmployeeState,
  formData: FormData
): Promise<CreateEmployeeState> {
  const full_name = formData.get("full_name") as string;
  const email = formData.get("email") as string;
  const department = formData.get("department") as string;

  if (!full_name?.trim()) {
    return { error: "Full name is required" };
  }
  if (!email?.trim()) {
    return { error: "Email is required" };
  }
  if (!department?.trim()) {
    return { error: "Department is required" };
  }

  try {
    const { employees } = await getEmployees();
    const employee_id = getNextEmployeeId(employees);

    const input: CreateEmployeeInput = {
      employee_id,
      full_name: full_name.trim(),
      email: email.trim(),
      department: department.trim(),
    };

    await createEmployee(input);
    revalidatePath("/employees");
    return { success: true };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Failed to create employee",
    };
  }
}
