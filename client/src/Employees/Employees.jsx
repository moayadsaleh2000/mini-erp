import "./Employees.css";
import { Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import Swal from "sweetalert2";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:3000/employees");
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setEmployees(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (err) {
      console.error("❌ Error fetching employees:", err);
      setEmployees([]);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleAddEmployee = () => {
    Swal.fire({
      title: "إضافة موظف جديد",
      html: `
        <input id="add-name" class="swal2-input" placeholder="الاسم">
        <input id="add-email" class="swal2-input" placeholder="البريد الإلكتروني">
        <input id="add-position" class="swal2-input" placeholder="المسمى الوظيفي">
        <select id="add-status" class="swal2-input">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      `,
      showCancelButton: true,
      confirmButtonText: "حفظ",
      cancelButtonText: "إلغاء",
      preConfirm: () => {
        const name = document.getElementById("add-name").value;
        const email = document.getElementById("add-email").value;
        const position = document.getElementById("add-position").value;
        const status = document.getElementById("add-status").value;
        if (!name || !email) {
          Swal.showValidationMessage("الرجاء تعبئة الاسم والإيميل");
        }
        return { name, email, position, status };
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        await fetch("http://localhost:3000/employees", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(result.value),
        });
        fetchEmployees();
        Swal.fire("تم الإضافة!", "تم إضافة الموظف بنجاح.", "success");
      }
    });
  };

  const handleEdit = (emp) => {
    Swal.fire({
      title: "تعديل بيانات الموظف",
      html: `
        <input id="edit-name" class="swal2-input" value="${emp.name}" placeholder="الاسم">
        <input id="edit-email" class="swal2-input" value="${emp.email}" placeholder="الإيميل">
        <input id="edit-position" class="swal2-input" value="${emp.position}" placeholder="الوظيفة">
        <select id="edit-status" class="swal2-input">
          <option value="active" ${emp.status === "active" ? "selected" : ""}>Active</option>
          <option value="inactive" ${emp.status === "inactive" ? "selected" : ""}>Inactive</option>
        </select>
      `,
      showCancelButton: true,
      confirmButtonText: "تحديث",
      cancelButtonText: "إلغاء",
      preConfirm: () => {
        return {
          name: document.getElementById("edit-name").value,
          email: document.getElementById("edit-email").value,
          position: document.getElementById("edit-position").value,
          status: document.getElementById("edit-status").value,
        };
      },
    }).then(async (result) => {
      if (result.isConfirmed) {
        await fetch(`http://localhost:3000/employees/${emp.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(result.value),
        });
        fetchEmployees();
        Swal.fire("تم!", "تم تحديث البيانات بنجاح.", "success");
      }
    });
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "هل أنت متأكد؟",
      text: "لا يمكنك التراجع عن هذه الخطوة!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "نعم، احذف",
      cancelButtonText: "إلغاء",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await fetch(`http://localhost:3000/employees/${id}`, {
          method: "DELETE",
        });
        fetchEmployees();
        Swal.fire("محذوف!", "تم حذف الموظف.", "success");
      }
    });
  };

  const totalEmployees = employees?.length || 0;
  const activeEmployees =
    employees?.filter((emp) => emp.status === "active").length || 0;
  const inactiveEmployees = totalEmployees - activeEmployees;

  return (
    <div className="Employees">
      <div className="header">
        <h4>Employees Management</h4>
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

        <div className="container-right">
          <div className="data">
            <div className="total">
              <h4>
                <i className="bi bi-people-fill"></i> Total
              </h4>
              <span>{totalEmployees}</span>
            </div>
            <div className="active">
              <h4>
                <i className="bi bi-person-check"></i> Active
              </h4>
              <span>{activeEmployees}</span>
            </div>
            <div className="inactive">
              <h4>
                <i className="bi bi-person-x"></i> Inactive
              </h4>
              <span>{inactiveEmployees}</span>
            </div>
          </div>

          <div className="search">
            <input type="text" placeholder="Search employee..." />
            <button onClick={handleAddEmployee}>+ Add Employee</button>
          </div>

          <div className="table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Position</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.length > 0 ? (
                  employees.map((emp) => (
                    <tr key={emp.id}>
                      <td>{emp.name}</td>
                      <td>{emp.email}</td>
                      <td>
                        <span
                          className={
                            emp.status === "active"
                              ? "active-status"
                              : "inactive-status"
                          }
                        >
                          {emp.status.toUpperCase()}
                        </span>
                      </td>
                      <td>{emp.position}</td>
                      <td>
                        <div className="action-btn">
                          <button
                            className="edit"
                            onClick={() => handleEdit(emp)}
                          >
                            Edit
                          </button>
                          <button
                            className="delete"
                            onClick={() => handleDelete(emp.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      {loading ? "Loading..." : "No employees data available"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
