// src/App.jsx
import "./App.css";
import Dashboard from "./Dashboard/Dashboard.jsx";
import Employees from "./Employees/Employees.jsx";
import Product from "./Products/Product.jsx";
import Invoices from "./Invoices/Invoices.jsx";
import Login from "./Login/Login.jsx";
import Signup from "./Signup/Signup.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import { Routes, Route, Navigate } from "react-router-dom";

function App() {
  const isLoggedIn = localStorage.getItem("loggedIn") === "true";

  return (
    <Routes>
      <Route
        path="/"
        element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
      />

      <Route
        path="/employees"
        element={isLoggedIn ? <Employees /> : <Navigate to="/login" />}
      />
      <Route
        path="/product"
        element={isLoggedIn ? <Product /> : <Navigate to="/login" />}
      />
      <Route
        path="/invoices"
        element={isLoggedIn ? <Invoices /> : <Navigate to="/login" />}
      />

      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/" /> : <Login />}
      />

      <Route
        path="/signup"
        element={isLoggedIn ? <Navigate to="/" /> : <Signup />}
      />
    </Routes>
  );
}

export default App;
