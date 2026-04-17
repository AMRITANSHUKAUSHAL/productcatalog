import React, { useEffect, useState } from "react";
import ProductList from "./ProductList";

const App = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));

    fetch("http://localhost:8080/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data)); // ✅ FIXED
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortOrder(e.target.value);
  };

  // 🎯 Filtering + Sorting
  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((product) =>
      selectedCategory
        ? product.category?.id === Number(selectedCategory)
        : true
    )
    .sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">🛒 Product Catalog</h1>

      {/* 🔍 Filters Section */}
      <div className="row mb-4 g-3">
        {/* Search */}
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            onChange={handleSearchChange}
          />
        </div>

        {/* Category Dropdown */}
        <div className="col-md-4">
          <select className="form-select" onChange={handleCategoryChange}>
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="col-md-4">
          <select className="form-select" onChange={handleSortChange}>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* 🛍 Product List */}
      {filteredProducts.length ? (
        <ProductList products={filteredProducts} />
      ) : (
        <p className="text-center">No Product Found</p>
      )}
    </div>
  );
};

export default App;
