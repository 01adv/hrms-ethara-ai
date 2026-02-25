import { getEmployees } from "@/lib/api";
import { EmployeeList } from "@/components/employee-list";
import { Button } from "@/components/ui/button";

export default async function EmployeesPage() {
  const { employees } = await getEmployees({ revalidate: 60 });
  return (
    <div className=" max-w-7xl w-full h-full mx-auto px-4 py-8">
      <div className="flex items-center justify-between">
      <h1 className="text-2xl font-semibold mb-6">Employees</h1>
      <Button>Add Employee</Button>
      </div>
      <EmployeeList employees={employees} />
    </div>
  );
}
