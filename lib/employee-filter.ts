import type { FilterFn } from "@tanstack/react-table";
import type { Employee } from "./types";

/** Global filter that searches across employee fields */
export const employeeGlobalFilterFn: FilterFn<Employee> = (
  row,
  _columnId,
  filterValue
) => {
  const search = String(filterValue ?? "").toLowerCase().trim();
  if (!search) return true;

  const emp = row.original;
  const fields = [
    emp.full_name,
    emp.email,
    emp.department,
    emp.employee_id,
  ].filter(Boolean);

  return fields.some((v) => String(v).toLowerCase().includes(search));
};
