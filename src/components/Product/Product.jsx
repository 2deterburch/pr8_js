import { useState } from "react";
import "./Product.css";

function Product({ title, price, img }) {
  const [count, setCount] = useState(0);

  return (
    <article className="product">
      <img src={img} alt={title} />

      <div className="product-content">
        <h2>{title}</h2>
        <p>Ціна: {price} грн</p>
        <p>Куплено: {count}</p>

        <button onClick={() => setCount(count + 1)}>
          Купити
        </button>
      </div>
    </article>
  );
}

export default Product;