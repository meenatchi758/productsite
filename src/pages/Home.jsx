import React from "react";
import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 999, description: "A high performance laptop" },
  { id: 2, name: "Smartphone", price: 499, description: "A powerful smartphone" },
  { id: 3, name: "Headphones", price: 199, description: "Noise-cancelling headphones" },
];

const Home = () => {
  return (
    <div className="container">
      <h2>Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/product/${p.id}`}>
              {p.name} - ${p.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
