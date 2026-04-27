import Product from "./components/Product/Product.jsx";
import { products } from "./products.js";
import "./App.css";

function App() {
  const shopName = "My Shop";

  return (
    <>
      <header className="header">
        <h1>{shopName}</h1>
        <p>Практична робота №8: компоненти, пропси та useState</p>
      </header>

      <main className="products">
        {products.map((product) => (
          <Product key={product.id} {...product} />
        ))}
      </main>
    </>
  );
}

export default App;