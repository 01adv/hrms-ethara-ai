import { notFound } from "next/navigation";
import { getAttendance } from "@/lib/api";
import { AttendanceList } from "@/components/attendance/attendance-list";
import { AttendancePageHeader } from "@/components/attendance/attendance-page-header";

interface EmployeeAttendancePageProps {
  params: Promise<{ id: string }>;
}

export default async function EmployeeAttendancePage({
  params,
}: EmployeeAttendancePageProps) {
  const { id: employeeId } = await params;

  let attendanceData;
  try {
    attendanceData = await getAttendance(employeeId, { revalidate: 60 });
  } catch {
    notFound();
  }

  const { attendance } = attendanceData;

  return (
    <div className="max-w-7xl w-full mx-auto px-4 py-8">
      <AttendancePageHeader
        employeeId={employeeId}
        attendance={attendance}
      />
      <AttendanceList attendance={attendance} />
    </div>
  );
}
