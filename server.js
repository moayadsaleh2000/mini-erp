const express = require("express");
const cors = require("cors");

const employeesRouter = require("./server/employees");
const productsRouter = require("./server/products");
const invoicesRouter = require("./server/invoices");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use("/employees", employeesRouter);
app.use("/products", productsRouter);
app.use("/invoices", invoicesRouter);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📊 Employees API: http://localhost:${PORT}/employees`);
  console.log(`📦 Products API: http://localhost:${PORT}/products`);
  console.log(`🧾 Invoices API: http://localhost:${PORT}/invoices`);
});
