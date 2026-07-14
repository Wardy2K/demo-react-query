import { useQueryState } from "nuqs";

export function useProductFilters() {
  const [search, setSearch] = useQueryState("search", {
    defaultValue: "",
  });

  return { search, setSearch };
}
