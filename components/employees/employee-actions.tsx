"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { deleteEmployee } from "@/lib/api";
import { MarkAttendanceDialog } from "@/components/attendance/mark-attendance-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { CalendarDays, ClipboardCheck, Trash2 } from "lucide-react";

interface EmployeeActionsProps {
  employeeId: string;
  todayStatus?: "present" | "absent" | null;
}

export function EmployeeActions({ employeeId, todayStatus }: EmployeeActionsProps) {
  const router = useRouter();
  const isMarked = todayStatus === "present" || todayStatus === "absent";

  const handleDelete = async () => {
    try {
      await deleteEmployee(employeeId);
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div className="flex items-center gap-1">
      {!isMarked && (
        <MarkAttendanceDialog
          employeeId={employeeId}
          todayMarked={false}
          trigger={
            <Button
              variant="ghost"
              size="icon-sm"
              className="h-8 w-8"
              title="Mark attendance"
            >
              <ClipboardCheck className="size-4" />
              <span className="sr-only">Mark attendance</span>
            </Button>
          }
        />
      )}
      <Button
        variant="ghost"
        size="icon-sm"
        className="h-8 w-8"
        asChild
        title="View attendance details"
      >
        <Link href={`/employees/${employeeId}`}>
          <CalendarDays className="size-4" />
          <span className="sr-only">View attendance</span>
        </Link>
      </Button>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
            title="Delete employee"
          >
            <Trash2 className="size-4" />
            <span className="sr-only">Delete</span>
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete employee</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this employee? This action cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
