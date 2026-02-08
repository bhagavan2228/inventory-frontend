import React, { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  stockIn,
  stockOut
} from "../api/productApi";
import { getCategories } from "../api/categoryApi";
import "./Product.css";

function Product() {

  // 🔹 DATA STATE
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // 🔹 FORM STATE
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // 🔹 UI STATE
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // 🔹 LOADING STATES
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [addingProduct, setAddingProduct] = useState(false);
  const [updatingStockId, setUpdatingStockId] = useState(null);

  // 🔹 LOAD DATA
  useEffect(() => {
    loadCategories();
    loadProducts();
  }, []);

  const loadCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  const loadProducts = async () => {
    setLoadingProducts(true);
    const res = await getProducts();
    setProducts(res.data);
    setLoadingProducts(false);
  };

  // 🔹 ADD PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setAddingProduct(true);

    try {
      await addProduct({
        name,
        price,
        quantity,
        category: { id: selectedCategory }
      });

      setErrors({});
      setMessage("Product added successfully");
      setMessageType("success");
      setTimeout(() => setMessage(""), 3000);

      loadProducts();
      setName("");
      setPrice("");
      setQuantity("");
      setSelectedCategory("");

    } catch (err) {
      setErrors(err.response?.data || {});
      setMessage("Failed to add product");
      setMessageType("error");
      setTimeout(() => setMessage(""), 3000);
    }

    setAddingProduct(false);
  };

  // 🔹 STOCK IN
  const handleStockIn = async (id) => {
    setUpdatingStockId(id);
    await stockIn(id);
    loadProducts();

    setMessage("Stock added");
    setMessageType("success");
    setTimeout(() => setMessage(""), 2000);

    setUpdatingStockId(null);
  };

  // 🔹 STOCK OUT
  const handleStockOut = async (id) => {
    setUpdatingStockId(id);

    try {
      await stockOut(id);
      loadProducts();

      setMessage("Stock removed");
      setMessageType("success");
      setTimeout(() => setMessage(""), 2000);

    } catch {
      setMessage("Insufficient stock!");
      setMessageType("error");
      setTimeout(() => setMessage(""), 3000);
    }

    setUpdatingStockId(null);
  };

  // 🔹 FILTER
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !filterCategory || p.category?.name === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <h2>Product Management</h2>

      {/* MESSAGE */}
      {message && (
        <p className={messageType === "error" ? "error" : "success"}>
          {message}
        </p>
      )}

      {/* SEARCH + FILTER */}
      <div className="section">
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* ADD PRODUCT */}
      <div className="section">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ borderColor: errors.category ? "red" : "" }}
          disabled={addingProduct}
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        {errors.category && <p className="error">{errors.category}</p>}

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={addingProduct}
          style={{ borderColor: errors.name ? "red" : "" }}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          disabled={addingProduct}
          style={{ borderColor: errors.price ? "red" : "" }}
        />
        {errors.price && <p className="error">{errors.price}</p>}

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          disabled={addingProduct}
          style={{ borderColor: errors.quantity ? "red" : "" }}
        />
        {errors.quantity && <p className="error">{errors.quantity}</p>}

        <br />

        <button onClick={handleSubmit} disabled={addingProduct}>
          {addingProduct ? "Adding..." : "Add Product"}
        </button>
      </div>

      {/* PRODUCT TABLE */}
      {loadingProducts ? (
        <p>Loading products...</p>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(p => (
              <tr key={p.id} className={p.quantity <= 5 ? "low-stock" : ""}>
                <td>{p.name}</td>
                <td>{p.category?.name}</td>
                <td>₹{p.price}</td>
                <td>{p.quantity}</td>
                <td>
                  <button
                    onClick={() => handleStockIn(p.id)}
                    disabled={updatingStockId === p.id}
                  >
                    {updatingStockId === p.id ? "Updating..." : "+ Stock"}
                  </button>

                  <button
                    onClick={() => handleStockOut(p.id)}
                    disabled={updatingStockId === p.id}
                    style={{ marginLeft: "5px" }}
                  >
                    {updatingStockId === p.id ? "Updating..." : "- Stock"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Product;
