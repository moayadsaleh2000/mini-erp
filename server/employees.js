const express = require("express");
const router = express.Router();
const db = require("./db/database");

router.get("/", (req, res) => {
  db.all("SELECT * FROM Employees", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { name, email, position, status } = req.body;
  const query = `INSERT INTO Employees (name, email, position, status) VALUES (?, ?, ?, ?)`;
  db.run(query, [name, email, position, status], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, name, email, position, status });
  });
});

router.put("/:id", (req, res) => {
  const { name, email, position, status } = req.body;
  const { id } = req.params;
  const query = `UPDATE Employees SET name = ?, email = ?, position = ?, status = ? WHERE id = ?`;

  db.run(query, [name, email, position, status, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ message: "Employee not found" });
    res.json({
      message: "Employee updated successfully",
      id,
      name,
      email,
      position,
      status,
    });
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM Employees WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Employee deleted" });
  });
});

module.exports = router;
