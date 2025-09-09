import React from "react";
import { useParams, Link } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop", price: 999, description: "A high performance laptop" },
  { id: 2, name: "Smartphone", price: 499, description: "A powerful smartphone" },
  { id: 3, name: "Headphones", price: 199, description: "Noise-cancelling headphones" },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container">
        <h2>Product not found</h2>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>{product.name}</h2>
      <p><strong>Price:</strong> ${product.price}</p>
      <p>{product.description}</p>
      <Link to="/">⬅ Back to Products</Link>
    </div>
  );
};

export default ProductDetail;
