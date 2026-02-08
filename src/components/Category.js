import React, { useEffect, useState } from "react";

function Category() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);

  // 🔹 fetch categories on page load
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const response = await fetch("http://localhost:8084/categories");
    const data = await response.json();
    setCategories(data);
  };

  const addCategory = async () => {
    if (name.trim() === "") return;

    await fetch("http://localhost:8084/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    setName("");
    fetchCategories();
  };

  const deleteCategory = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    await fetch(`http://localhost:8084/categories/${id}`, {
      method: "DELETE",
    });

    fetchCategories();
  };

  return (
    <div>
      <h2>Category Module</h2>

      <input
        type="text"
        placeholder="Enter category name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addCategory}>Add</button>

      <ul>
        {categories.map((cat) => (
          <li key={cat.id}>
            {cat.name}

            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deleteCategory(cat.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Category;
