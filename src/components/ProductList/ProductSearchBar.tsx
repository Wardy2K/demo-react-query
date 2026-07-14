import { debounce } from "lodash";
import { useProductFilters } from "./hooks/useProductFilters";

export function ProductSearchBar() {
  const { search, setSearch } = useProductFilters();

  const handleChange = debounce((e) => {
    setSearch(e.target.value || null);
  }, 300);

  return <input defaultValue={search} onChange={handleChange} />;
}
