import Link from "next/link";
import { getStats } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  UserCheck,
  UserX,
  UserMinus,
  CalendarCheck,
  ChevronRightIcon,
} from "lucide-react";

export default async function DashboardPage() {
  let stats;
  try {
    stats = await getStats({ revalidate: 60 });
  } catch {
    return (
      <div className="max-w-7xl w-full mx-auto px-4 py-8">
        <p className="text-muted-foreground">Unable to load dashboard stats.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl w-full mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Overview of employees and today&apos;s attendance
        </p>
      </div>
      <div className="h-10 flex"></div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5 pt-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Employees
            </CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_employees}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Today Present
            </CardTitle>
            <UserCheck className="size-4 text-green-600 dark:text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {stats.today_present}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Today Absent
            </CardTitle>
            <UserX className="size-4 text-amber-600 dark:text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {stats.today_absent}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Today Not Marked
            </CardTitle>
            <UserMinus className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.today_not_marked}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Present Days
            </CardTitle>
            <CalendarCheck className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total_present_days}</div>
            <CardDescription className="mt-1">All time</CardDescription>
          </CardContent>
        </Card>
      </div>

        <div className="h-10 flex"></div>
      <div className="mt-8 flex gap-4">
        <Button asChild variant="outline">
          <Link href="/employees">
            View Employees
            <ChevronRightIcon className="ml-2 size-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
