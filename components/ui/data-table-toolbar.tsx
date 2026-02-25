"use client";

import { Input } from "@/components/ui/input";
import type { Table } from "@tanstack/react-table";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchPlaceholder?: string;
}

export function DataTableToolbar<TData>({
  table,
  searchPlaceholder = "Search...",
}: DataTableToolbarProps<TData>) {
  const value = (table.getState().globalFilter as string) ?? "";

  return (
    <div className="relative mb-4">
      <Input
        placeholder={searchPlaceholder}
        value={value}
        onChange={(e) => table.setGlobalFilter(e.target.value)}
        className="h-9 pl-9 max-w-sm"
      />
    </div>
  );
}
