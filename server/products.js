const express = require("express");
const router = express.Router();
const db = require("./db/database");

router.get("/", (req, res) => {
  db.all("SELECT * FROM Products", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

//  لإضافة منتج جديد
router.post("/", (req, res) => {
  const { name, price, quantity } = req.body;
  db.run(
    "INSERT INTO Products (name, price, quantity) VALUES (?, ?, ?)",
    [name, price, quantity],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      // this.lastID → id المنتج الجديد
      db.get(
        "SELECT * FROM Products WHERE id = ?",
        [this.lastID],
        (err, row) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json(row);
        },
      );
    },
  );
});

// 🟢 PUT لتعديل منتج
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, quantity } = req.body;
  db.run(
    "UPDATE Products SET name = ?, price = ?, quantity = ? WHERE id = ?",
    [name, price, quantity, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get("SELECT * FROM Products WHERE id = ?", [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row);
      });
    },
  );
});

// 🟢 DELETE لحذف منتج
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM Products WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Product deleted successfully" });
  });
});

module.exports = router;
