import { useState } from "react";

export type SortOrder = "asc" | "desc";

function isEmpty(value: unknown): boolean {
  return value === null || value === undefined || value === "";
}

function compareValues(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") {
    return a - b;
  }
  if (typeof a === "boolean" && typeof b === "boolean") {
    return Number(a) - Number(b);
  }

  return String(a).localeCompare(String(b), "pl", { numeric: true });
}

export function useTableSort<T>(
  rows: T[],
  initialOrderBy: keyof T | null = null,
) {
  const [orderBy, setOrderBy] = useState<keyof T | null>(initialOrderBy);
  const [order, setOrder] = useState<SortOrder>("asc");

  const requestSort = (column: keyof T) => {
    if (orderBy === column) {
      setOrder(order === "asc" ? "desc" : "asc");
      return;
    }
    setOrderBy(column);
    setOrder("asc");
  };

  if (orderBy === null) {
    return { sortedRows: rows, orderBy, order, requestSort };
  }

  const sortedRows = [...rows].sort((rowA, rowB) => {
    const a = rowA[orderBy];
    const b = rowB[orderBy];

    if (isEmpty(a) && isEmpty(b)) {
      return 0;
    }
    if (isEmpty(a)) {
      return 1;
    }
    if (isEmpty(b)) {
      return -1;
    }

    const result = compareValues(a, b);
    return order === "asc" ? result : -result;
  });

  return { sortedRows, orderBy, order, requestSort };
}
