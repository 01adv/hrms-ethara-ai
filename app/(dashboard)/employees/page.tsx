import { getEmployees } from "@/lib/api";
import { EmployeeList } from "@/components/employee-list";
import { AddEmployeeDialog } from "@/components/employees/add-employee-dialog";

export default async function EmployeesPage() {
  const { employees } = await getEmployees({ revalidate: 60 });
  return (
    <div className="max-w-7xl w-full h-full mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Employees</h1>
        <AddEmployeeDialog />
      </div>
      <EmployeeList employees={employees} />
    </div>
  );
}
