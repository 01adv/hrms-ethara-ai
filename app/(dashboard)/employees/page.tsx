import { getEmployees } from "@/lib/api";
import { EmployeeList } from "@/components/employee-list";

export default async function EmployeesPage() {
  const { employees } = await getEmployees({ revalidate: 60 });
  return (
    <div className=" max-w-7xl w-full h-full mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Employees</h1>
      <EmployeeList employees={employees} />
    </div>
  );
}
