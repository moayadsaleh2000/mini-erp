import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./Dashboard/Dashboard.jsx";
import Employees from "./Employees/Employees.jsx";
import Product from "./Products/Product.jsx";
import Invoices from "./Invoices/Invoices.jsx";
import Login from "./Login/Login.jsx";
import Signup from "./Signup/Signup.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true",
  );

  // Optional: لتحديث الحالة إذا localStorage تغير من مكان آخر
  useEffect(() => {
    const handleStorageChange = () => {
      setIsLoggedIn(localStorage.getItem("loggedIn") === "true");
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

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
        element={
          isLoggedIn ? (
            <Navigate to="/" />
          ) : (
            <Login setIsLoggedIn={setIsLoggedIn} />
          )
        }
      />
      <Route
        path="/signup"
        element={isLoggedIn ? <Navigate to="/" /> : <Signup />}
      />
    </Routes>
  );
}

export default App;
