import "./product.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // 🔹 Dashboard Summary
  const totalProducts = products.length;
  const lowStock = products.filter(
    (p) => p.quantity > 0 && p.quantity < 5,
  ).length;
  const outOfStock = products.filter((p) => p.quantity === 0).length;

  const handleShowProductForm = (product = null) => {
    setEditingId(product ? product.id : null);

    Swal.fire({
      title: product ? "Edit Product" : "Add Product",
      html: `
        <input id="swal-name" class="swal2-input" placeholder="Product Name" value="${product ? product.name : ""}">
        <input id="swal-price" type="number" class="swal2-input" placeholder="Price" value="${product ? product.price : ""}">
        <input id="swal-quantity" type="number" class="swal2-input" placeholder="Quantity" value="${product ? product.quantity : ""}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: product ? "Update" : "Add",
      preConfirm: () => {
        const name = document.getElementById("swal-name").value;
        const price = document.getElementById("swal-price").value;
        const quantity = document.getElementById("swal-quantity").value;

        if (!name || !price || !quantity) {
          Swal.showValidationMessage("Please fill all fields");
          return false;
        }
        return {
          name,
          price: parseFloat(price),
          quantity: parseInt(quantity),
        };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const { name, price, quantity } = result.value;

        if (editingId) {
          // 🔹 تعديل المنتج
          fetch(`http://localhost:3000/products/${editingId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, price, quantity }),
          })
            .then((res) => res.json())
            .then((updatedProduct) => {
              setProducts(
                products.map((p) => (p.id === editingId ? updatedProduct : p)),
              );
              setEditingId(null);
            })
            .catch((err) => console.error(err));
        } else {
          // 🔹 إضافة منتج جديد
          fetch("http://localhost:3000/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, price, quantity }),
          })
            .then((res) => res.json())
            .then((newProduct) => setProducts([...products, newProduct]))
            .catch((err) => console.error(err));
        }
      }
    });
  };

  // 🔹 حذف منتج
  const handleDeleteProduct = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this product?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/products/${id}`, { method: "DELETE" })
          .then(() => {
            setProducts(products.filter((p) => p.id !== id));
          })
          .catch((err) => console.error(err));
      }
    });
  };

  return (
    <div className="Product">
      <div className="header">
        <h4>Products</h4>
      </div>

      <div className="container">
        <div className="page">
          <Link className="link-da" to="/">
            Dashboard
          </Link>
          <Link className="link-em" to="/employees">
            Employees
          </Link>
          <Link className="link-pr" to="/product">
            Products
          </Link>
          <Link className="link-in" to="/invoices">
            Invoices
          </Link>
          <p>Reports</p>
          <p>Users</p>
        </div>

        <div className="body">
          {/* 📊 Dashboard Summary */}
          <div className="data">
            <div className="total">
              <h4>
                <i className="bi bi-box-seam"> </i>Total Products
              </h4>
              <h5>
                <span>{totalProducts}</span> Products
              </h5>
            </div>
            <div className="low">
              <h4>
                <i className="bi bi-exclamation-triangle"> </i>Low Stock
              </h4>
              <h5>
                <span>{lowStock}</span> Low Stock
              </h5>
            </div>
            <div className="out-of">
              <h4>
                <i className="bi bi-x-circle"> </i>Out of Stock
              </h4>
              <h5>
                <span>{outOfStock}</span> Out of Stock
              </h5>
            </div>
          </div>

          {/* 🔍 Search + Add Product */}
          <div className="search">
            <input type="text" placeholder="Search product..." />
            <button onClick={() => handleShowProductForm()}>Add Product</button>
          </div>

          {/* 📋 الجدول */}
          <div className="table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>${product.price}</td>
                    <td>{product.quantity}</td>
                    <td>
                      <span
                        className={`stock ${
                          product.quantity === 0
                            ? "out"
                            : product.quantity < 5
                              ? "low"
                              : "in"
                        }`}
                      >
                        {product.quantity === 0
                          ? "Out of Stock"
                          : product.quantity < 5
                            ? "Low Stock"
                            : "In Stock"}
                      </span>
                    </td>
                    <td>
                      <i
                        className="bi bi-pencil-square edit"
                        onClick={() => handleShowProductForm(product)}
                      ></i>
                      <i
                        className="bi bi-trash delete"
                        onClick={() => handleDeleteProduct(product.id)}
                      ></i>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
