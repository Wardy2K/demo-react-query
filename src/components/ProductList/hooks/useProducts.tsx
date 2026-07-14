import { useQuery } from "@tanstack/react-query";
import { useProductFilters } from "./useProductFilters";
import type { ProductQuery } from "../../../types";

export function useProducts() {
  const { search } = useProductFilters();

  const req = useQuery({
    queryKey: ["products", search],
    queryFn: (): Promise<ProductQuery> =>
      fetch(`https://dummyjson.com/products/search?q=${search}`).then((r) =>
        r.json(),
      ),
  });

  return req;
}
