import "./App.css";
import Dashboard from "./Dashboard/Dashboard.jsx";
import Employees from "./Employees/Employees.jsx";
import Product from "./Products/Product.jsx";
import Invoices from "./Invoices/Invoices.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/product" element={<Product />} />
      <Route path="/invoices" element={<Invoices />} />
    </Routes>
  );
}

export default App;
