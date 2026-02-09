const express = require("express");
const router = express.Router();
const db = require("./db/database");

router.get("/", (req, res) => {
  db.all("SELECT * FROM Invoices ORDER BY id ASC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { client, amount, status, date } = req.body;
  const query = `INSERT INTO Invoices (client, amount, status, date) VALUES (?, ?, ?, ?)`;
  db.run(query, [client, amount, status, date], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, client, amount, status, date });
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { client, amount, status, date } = req.body;
  const query = `UPDATE Invoices SET client=?, amount=?, status=?, date=? WHERE id=?`;
  db.run(query, [client, amount, status, date, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM Invoices WHERE id=?`, [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted" });
  });
});

module.exports = router;
