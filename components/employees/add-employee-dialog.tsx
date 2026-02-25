"use client";

import { useEffect, useRef, useState } from "react";
import {
  createEmployeeAction,
  getNextEmployeeIdAction,
} from "@/app/(dashboard)/employees/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusIcon } from "lucide-react";
import { useActionState } from "react";

export function AddEmployeeDialog() {
  const [open, setOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [nextEmployeeId, setNextEmployeeId] = useState<string | null>(null);
  const prevPendingRef = useRef(false);
  const [state, formAction, isPending] = useActionState(
    createEmployeeAction,
    {} as { error?: string; success?: boolean }
  );

  useEffect(() => {
    if (open) {
      getNextEmployeeIdAction().then(setNextEmployeeId);
    } else {
      queueMicrotask(() => setNextEmployeeId(null));
    }
  }, [open]);

  useEffect(() => {
    if (prevPendingRef.current && !isPending && state?.success) {
      queueMicrotask(() => setOpen(false));
    }
    prevPendingRef.current = isPending;
  }, [isPending, state?.success]);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) setFormKey((k) => k + 1);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon className="size-4" />
          Add Employee
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="space-y-1.5 pb-4">
          <DialogTitle>Add employee</DialogTitle>
          <DialogDescription>
            Enter the employee details. Employee ID is auto-generated in
            sequence.
          </DialogDescription>
        </DialogHeader>
        <form key={formKey} action={formAction} className="space-y-5">
          {state?.error && (
            <p className="text-destructive rounded-md bg-destructive/10 px-3 py-2 text-sm">
              {state.error}
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="employee_id" className="text-sm font-medium pb-2">Employee ID</Label>
            <Input
              id="employee_id"
              type="text"
              value={nextEmployeeId ?? "Loading..."}
              disabled
              readOnly
              className="bg-muted/50 cursor-not-allowed"
            />
          </div>
          <div className="space-y-2 pt-2">
            <Label htmlFor="full_name" className="text-sm font-medium pb-2">Full name</Label>
            <Input
              id="full_name"
              name="full_name"
              type="text"
              placeholder="John Doe"
              required
            />
          </div>
          <div className="space-y-2 pt-2">
            <Label htmlFor="email" className="text-sm font-medium pb-2">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="john@example.com"
              required
            />
          </div>
          <div className="space-y-2 pt-2">
            <Label htmlFor="department" className="text-sm pb-2">Department</Label>
            <Input
              id="department"
              name="department"
              type="text"
              placeholder="Engineering"
              required
            />
          </div>
          <div className="flex justify-end pt-2 ">
            <Button type="submit" disabled={isPending}>
              {isPending ? "Adding..." : "Add employee"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
