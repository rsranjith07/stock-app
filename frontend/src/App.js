import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", price: "" });

  const fetchProducts = async () => {
    const res = await axios.get("/api/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {
    await axios.post("/api/products", form);
    fetchProducts();
  };
const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "5px",
  border: "none",
  outline: "none",
  background: "#1e293b",
  color: "white"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold"
};

  return (
  <div style={{
    background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    minHeight: "100vh",
    color: "white",
    padding: "30px",
    fontFamily: "Arial"
  }}>
    <h1 style={{ textAlign: "center", color: "#38bdf8" }}>
      🚀 Stock Management App
    </h1>

    <div style={{
      background: "#020617",
      padding: "20px",
      borderRadius: "10px",
      maxWidth: "500px",
      margin: "auto",
      boxShadow: "0px 0px 20px rgba(0,0,0,0.5)"
    }}>
      
      <input
        placeholder="Product Name"
        style={inputStyle}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Quantity"
        style={inputStyle}
        onChange={e => setForm({ ...form, quantity: e.target.value })}
      />

      <input
        placeholder="Price"
        style={inputStyle}
        onChange={e => setForm({ ...form, price: e.target.value })}
      />

      <button onClick={addProduct} style={buttonStyle}>
        Add Product
      </button>
    </div>

    <h2 style={{ textAlign: "center", marginTop: "30px" }}>📦 Products</h2>

    <ul style={{ listStyle: "none", padding: 0 }}>
      {products.map(p => (
        <li key={p._id} style={{
          background: "#020617",
          margin: "10px auto",
          padding: "15px",
          borderRadius: "8px",
          maxWidth: "500px",
          borderLeft: "5px solid #3b82f6"
        }}>
          {p.name} - {p.quantity} - ₹{p.price}
        </li>
      ))}
    </ul>
  </div>
);
}

export default App;
