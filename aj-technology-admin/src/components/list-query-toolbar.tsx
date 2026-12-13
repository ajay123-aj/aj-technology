"use client";

import type { ListSortOrder } from "@/lib/constants/list-query";

const searchFieldClass =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

const sortFieldClass =
  "w-full min-w-[10rem] rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 sm:w-auto sm:min-w-[8rem]";

type SortOption = { value: string; label: string };

type ListQueryToolbarProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  sortBy: string;
  onSortByChange: (value: string) => void;
  sortOptions: SortOption[];
  sortOrder: ListSortOrder;
  onSortOrderChange: (value: ListSortOrder) => void;
};

export function ListQueryToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search…",
  sortBy,
  onSortByChange,
  sortOptions,
  sortOrder,
  onSortOrderChange,
}: ListQueryToolbarProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
      <div className="min-w-0 w-full sm:max-w-xl sm:flex-1 lg:max-w-2xl">
        <label htmlFor="list-search" className="sr-only">
          Search
        </label>
        <input
          id="list-search"
          type="search"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          autoComplete="off"
          className={searchFieldClass}
        />
      </div>
      <div className="flex w-full flex-row flex-wrap items-end justify-end gap-3 sm:w-auto sm:shrink-0">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="list-sort-by"
            className="text-xs font-medium text-zinc-500"
          >
            Sort by
          </label>
          <select
            id="list-sort-by"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            className={sortFieldClass}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label
            htmlFor="list-sort-order"
            className="text-xs font-medium text-zinc-500"
          >
            Order
          </label>
          <select
            id="list-sort-order"
            value={sortOrder}
            onChange={(e) =>
              onSortOrderChange(e.target.value as ListSortOrder)
            }
            className={sortFieldClass}
          >
            <option value="desc">Newest first (desc)</option>
            <option value="asc">Oldest first (asc)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
