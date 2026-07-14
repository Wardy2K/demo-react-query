import { ProductList } from "./components/ProductList/ProductList";
import { ProductSearchBar } from "./components/ProductList/ProductSearchBar";

function App() {
  return (
    <main>
      <ProductSearchBar />
      <ProductList />
    </main>
  );
}

export default App;
