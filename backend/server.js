const express = require("express");
const cors = require("cors");
const os = require("os");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Mechanical Keyboard", price: 2490, stock: 12 },
  { id: 2, name: "Wireless Mouse", price: 890, stock: 35 },
  { id: 3, name: "USB-C Hub", price: 1290, stock: 18 },
  { id: 4, name: "Monitor Stand", price: 1590, stock: 8 },
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

app.get("/api/info", (req, res) => {
  res.json({
    hostname: os.hostname(),
    message: "Backend is running inside a container",
  });
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
  console.log(`Container hostname: ${os.hostname()}`);
});
