// src/Dashboard/Dashboard.jsx
import "./Dashboard.css";
import DashboardChart from "./DashboardChart";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [products, setProducts] = useState([]);
  const [invoices, setInvoices] = useState([]);

  // جلب الفواتير
  useEffect(() => {
    fetch("http://localhost:3000/invoices")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setInvoices(data);
      })
      .catch((err) => console.error("Error fetching invoices:", err));
  }, []);

  // جلب الموظفين
  useEffect(() => {
    fetch("http://localhost:3000/employees")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setEmployees(data);
      })
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  // جلب المنتجات
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const totalEmployees = employees.length;
  const totalProducts = products.length;
  const totalInvoices = invoices.length;

  const totalRevenue = invoices.reduce(
    (sum, invoice) => sum + Number(invoice.amount || 0),
    0,
  );

  const logout = () => {
    localStorage.removeItem("loggedIn");
    window.location.href = "/login";
  };

  return (
    <div className="Dashboard">
      <div className="header">
        <div className="company-name">
          <h3>NovaTech</h3>
        </div>
        <div className="profile">
          <span className="a1">
            <i className="bi bi-person fs-5 me-2"></i>
            Profile
          </span>
          <button className="a2" onClick={logout}>
            Logout
          </button>
        </div>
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
        </div>

        <div className="body">
          <div className="castration">
            <div className="emp">
              <h4>
                <i className="bi bi-people-fill"> </i>Employees
              </h4>
              <span>{totalEmployees}</span>
            </div>

            <div className="pro">
              <h4>
                <i className="bi bi-box-seam-fill"> </i>Products
              </h4>
              <span>{totalProducts}</span>
            </div>

            <div className="inv">
              <h4>
                <i className="bi bi-receipt-cutoff"> </i>Invoices
              </h4>
              <span>{totalInvoices}</span>
            </div>

            <div className="reve">
              <h4>
                <i className="bi bi-cash-stack"> </i>Revenue
              </h4>
              <span>${totalRevenue.toLocaleString()}</span>
            </div>
          </div>
          <div className="table">
            <DashboardChart />
          </div>
        </div>
      </div>
    </div>
  );
}
