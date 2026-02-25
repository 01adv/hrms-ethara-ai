export interface Employee {
  id: string;
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
  created_at: string;
  today_status?: "present" | "absent" | null;
}

export interface Attendance {
  id: string;
  employee_id: string;
  date: string;
  status: "Present" | "Absent";
  created_at: string;
}

export interface EmployeesResponse {
  employees: Employee[];
}

export interface AttendanceResponse {
  attendance: Attendance[];
}

export interface CreateEmployeeInput {
  employee_id: string;
  full_name: string;
  email: string;
  department: string;
}

export interface MarkAttendanceInput {
  employee_id: string;
  date: string;
  status: "Present" | "Absent";
}

export interface ApiError {
  detail: string;
}

export interface Stats {
  total_employees: number;
  today_present: number;
  today_absent: number;
  today_not_marked: number;
  total_present_days: number;
}
