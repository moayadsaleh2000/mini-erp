import "./Dashboard.css";
import DashboardChart from "./DashboardChart";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [products, setProducts] = useState([]);
  const [invoices, setInvoice] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/invoices")
      .then((res) => res.json())
      .then((data) => {
        console.log(invoices);
        if (Array.isArray(data)) setInvoice(data);
      })
      .catch((err) => console.error("Error fetching invoices:", err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:3000/employees")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setEmployees(data);
      })
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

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
  const total = invoices.length;
  const totalRevenue = invoices.reduce((sum, invoice) => {
    return sum + (invoice.total || 0);
  }, 0);

  return (
    <div className="Dashboard">
      <div className="header">
        <div className="company-name">
          <h3>NovaTech</h3>
        </div>
        <div className="profile">
          <a href="#" className="a1">
            <i className="bi bi-person fs-5 me-2"></i>
            Profile
          </a>
          <a href="#" className="a2">
            Logout
          </a>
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
          <p>Reports</p>
          <p>Users</p>
        </div>

        <div className="body">
          {/* 📊 Dashboard Cards */}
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
              <span>{total}</span>
            </div>

            <div className="reve">
              <h4>
                <i className="bi bi-cash-stack"> </i>Revenue
              </h4>
              <span>{totalRevenue}</span>
            </div>
          </div>

          {/* 📈 Chart */}
          <div className="table">
            <DashboardChart />
          </div>
        </div>
      </div>
    </div>
  );
}
