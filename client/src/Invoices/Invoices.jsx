import "./Invoices.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const API_URL = "http://localhost:3000/invoices";

  // جلب البيانات عند التحميل
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setInvoices(data);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  const total = invoices.length;
  const paid = invoices.filter((inv) => inv.status === "paid").length;
  const pending = invoices.filter((inv) => inv.status === "pending").length;

  // --- إضافة فاتورة ---
  const handleAddInvoice = () => {
    Swal.fire({
      title: "Add New Invoice",
      html: `
        <input id="client" class="swal2-input" placeholder="Client">
        <input id="amount" class="swal2-input" placeholder="Amount" type="number">
        <select id="status" class="swal2-input">
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
        </select>
      `,
      preConfirm: () => {
        const client = document.getElementById("client").value;
        const amount = document.getElementById("amount").value;
        const status = document.getElementById("status").value;
        if (!client || !amount)
          return Swal.showValidationMessage("Please fill all fields");
        return { client, amount, status };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const date = new Date().toISOString().split("T")[0];
        fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...result.value, date }),
        })
          .then((res) => res.json())
          .then((data) => {
            setInvoices([...invoices, data]); // الإضافة في النهاية للحفاظ على الترتيب
            Swal.fire("Added!", "Success", "success");
          });
      }
    });
  };

  // --- حذف فاتورة ---
  const handleDeleteInvoice = (id) => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(() => {
          setInvoices(invoices.filter((inv) => inv.id !== id));
          Swal.fire("Deleted!", "", "success");
        });
      }
    });
  };

  // --- تعديل فاتورة ---
  const handleEditInvoice = (inv) => {
    Swal.fire({
      title: "Edit Invoice",
      html: `
        <input id="client" class="swal2-input" value="${inv.client}">
        <input id="amount" class="swal2-input" type="number" value="${inv.amount}">
        <select id="status" class="swal2-input">
          <option value="paid" ${inv.status === "paid" ? "selected" : ""}>Paid</option>
          <option value="pending" ${inv.status === "pending" ? "selected" : ""}>Pending</option>
        </select>
      `,
      preConfirm: () => ({
        client: document.getElementById("client").value,
        amount: document.getElementById("amount").value,
        status: document.getElementById("status").value,
      }),
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${API_URL}/${inv.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...result.value, date: inv.date }),
        }).then(() => {
          setInvoices(
            invoices.map((item) =>
              item.id === inv.id ? { ...item, ...result.value } : item,
            ),
          );
          Swal.fire("Updated!", "", "success");
        });
      }
    });
  };

  return (
    <div className="Invoices">
      <div className="header">
        <h4>Invoices Management</h4>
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
          <div className="data">
            <div className="total">
              <h4>Total</h4> <span>{total}</span>
            </div>
            <div className="paid">
              <h4>Paid</h4> <span>{paid}</span>
            </div>
            <div className="pending">
              <h4>Pending</h4> <span>{pending}</span>
            </div>
          </div>
          <div className="search">
            <input type="text" placeholder="Search..." />
            <button onClick={handleAddInvoice}>+ Add Invoice</button>
          </div>
          <div className="table-container">
            <table className="invoices-table">
              <thead>
                <tr>
                  <th>#</th> {/* ترقيم مسلسل */}
                  <th>Client</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv, index) => (
                  <tr key={inv.id}>
                    <td>{index + 1}</td> {/* حل مشكلة الترتيب شكلياً */}
                    <td>{inv.client}</td>
                    <td>{inv.date}</td>
                    <td>${inv.amount}</td>
                    <td className={`status ${inv.status}`}>{inv.status}</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEditInvoice(inv)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteInvoice(inv.id)}
                      >
                        Delete
                      </button>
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
