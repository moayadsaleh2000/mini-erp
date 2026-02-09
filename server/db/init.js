const db = require("./database");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS Products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL DEFAULT 0,
      quantity INTEGER DEFAULT 0
    )
  `);

  db.get("SELECT COUNT(*) as count FROM Products", (err, row) => {
    if (err) throw err;
    if (row.count === 0) {
      db.run(`
        INSERT INTO Products (name, price, quantity)
        VALUES 
          ('Laptop', 1200, 10),
          ('Mouse', 15, 2),
          ('Keyboard', 30, 0)
      `);
      console.log("✅ Products added");
    } else {
      console.log("ℹ️ Products already exist, skipping insertion");
    }
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS Employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      status TEXT,
      position TEXT,
      total REAL DEFAULT 0
    )
  `);

  db.get("SELECT COUNT(*) as count FROM Employees", (err, row) => {
    if (err) throw err;
    if (row.count === 0) {
      db.run(`
        INSERT INTO Employees (name, email, status, position, total)
        VALUES 
          ('moayad', 'moayad@gamil.com', 'active', 'mm', 0),
          ('Moayad', 'moayad@test.com', 'active', 'Manager', 1000)
      `);
      console.log("✅ Employees added");
    } else {
      console.log("ℹ️ Employees already exist, skipping insertion");
    }
  });

  db.run(`
  CREATE TABLE IF NOT EXISTS Invoices(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client TEXT NOT NULL,
    amount REAL NOT NULL,
    status TEXT CHECK(status IN ('paid','pending')) DEFAULT 'pending',
    date TEXT DEFAULT CURRENT_DATE
  )
`);

  db.get("SELECT COUNT(*) as count FROM Invoices", (err, row) => {
    if (err) throw err;

    if (row.count === 0) {
      db.run(`
      INSERT INTO Invoices (client, amount, status, date)
      VALUES 
        ('John Doe', 500, 'paid', '2026-02-01'),
        ('Jane Smith', 750, 'pending', '2026-02-03'),
        ('Mike Johnson', 300, 'paid', '2026-02-04')
    `);

      console.log("✅ Invoices added");
    } else {
      console.log("ℹ️ Invoices already exist, skipping insertion");
    }
  });
});
