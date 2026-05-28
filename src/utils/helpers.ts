import type { SortParam } from "@/types";
import { format } from "date-fns";

export function handleSort<T extends object>({
  items,
  sortKey,
}: {
  items: T[];
  sortKey: SortParam;
}): T[] {
  if (!items || items.length == 0) {
    return [];
  }
  if (!sortKey) {
    return items;
  }
  const order = sortKey.split(",")[1];
  const sortingKey = sortKey.split(",")[0];
  const itemKeys = Object.keys(items[0]);

  if (!itemKeys.includes(sortingKey)) {
    return items;
  }
  return [...items].sort((a, b) => {
    const aVal = a[sortingKey as keyof T];
    const bVal = b[sortingKey as keyof T];

    let result: number;

    if (typeof aVal === "string" && typeof bVal === "string") {
      result = aVal.localeCompare(bVal);
    } else {
      result = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    }
    return order === "asc" ? result : -result;
  });
}

export function formatLeaseInputValue(
  value: string | Date,
  product: {
    id: string | number;
    name: string;
    leaseType: string;
    status: string;
    securityDeposit: number;
    altImage: string;
  },
) {
  const date = new Date(value);

  if (product?.leaseType === "HOUR") {
    return format(date, "yyyy-MM-dd'T'HH:mm");
  }

  return format(date, "yyyy-MM-dd");
}
