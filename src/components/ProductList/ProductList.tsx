import { useProducts } from "./hooks/useProducts";

export function ProductList() {
  const { data, isPending, isError } = useProducts();

  if (isPending) return <p>Loading…</p>;
  if (isError) return <p>Something went wrong</p>;

  return (
    <div>
      {data.products.map((product) => (
        <li key={product.id}>{product.title}</li>
      ))}
    </div>
  );
}
