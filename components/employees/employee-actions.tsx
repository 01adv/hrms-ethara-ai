"use client";

import { useRouter } from "next/navigation";
import { deleteEmployee } from "@/lib/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontalIcon, Trash2Icon } from "lucide-react";

interface EmployeeActionsProps {
  employeeId: string;
}

export function EmployeeActions({ employeeId }: EmployeeActionsProps) {
  const router = useRouter();

  const handleDelete = async () => {
    try {
      await deleteEmployee(employeeId);
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="h-8 w-8">
          <MoreHorizontalIcon className="size-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem variant="destructive" onClick={handleDelete}>
          <Trash2Icon className="size-4" />
          Delete
        </DropdownMenuItem>
        {/* Add more actions here later (e.g. Edit, View attendance) */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
