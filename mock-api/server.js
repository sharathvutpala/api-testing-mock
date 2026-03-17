const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// --- In-memory data store ---
let users = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "developer", createdAt: "2026-01-15T10:30:00Z" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "tester", createdAt: "2026-02-20T14:00:00Z" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "designer", createdAt: "2026-03-01T09:15:00Z" }
];

let products = [
  { id: 1, name: "Laptop", category: "electronics", price: 999.99, stock: 50, createdAt: "2026-01-10T08:00:00Z" },
  { id: 2, name: "Headphones", category: "electronics", price: 79.99, stock: 200, createdAt: "2026-01-12T10:00:00Z" },
  { id: 3, name: "Notebook", category: "stationery", price: 4.99, stock: 500, createdAt: "2026-02-01T12:00:00Z" },
  { id: 4, name: "Backpack", category: "accessories", price: 49.99, stock: 100, createdAt: "2026-02-15T09:00:00Z" },
  { id: 5, name: "Mouse", category: "electronics", price: 29.99, stock: 300, createdAt: "2026-03-01T11:00:00Z" }
];

let orders = [
  { id: 1, userId: 1, products: [{ productId: 1, quantity: 1 }], total: 999.99, status: "delivered", createdAt: "2026-03-10T16:00:00Z" },
  { id: 2, userId: 2, products: [{ productId: 2, quantity: 2 }, { productId: 5, quantity: 1 }], total: 189.97, status: "shipped", createdAt: "2026-03-12T10:00:00Z" }
];

let nextId = { users: 4, products: 6, orders: 3 };

// --- Helper ---
function validate(fields, body) {
  const missing = fields.filter(f => !body[f] && body[f] !== 0);
  return missing.length ? missing : null;
}

// ==================== USERS API ====================

// GET /api/users
app.get('/api/users', (req, res) => {
  let result = [...users];
  if (req.query.role) result = result.filter(u => u.role === req.query.role);
  if (req.query.name) result = result.filter(u => u.name.toLowerCase().includes(req.query.name.toLowerCase()));
  if (req.query.sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
  if (req.query.limit) result = result.slice(0, parseInt(req.query.limit));
  res.json(result);
});

// GET /api/users/:id
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

// POST /api/users
app.post('/api/users', (req, res) => {
  const missing = validate(['name', 'email'], req.body);
  if (missing) return res.status(400).json({ error: "Validation failed", details: missing.map(f => `${f} is required`) });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(req.body.email)) return res.status(400).json({ error: "Validation failed", details: ["Email must be a valid email address"] });

  if (users.find(u => u.email === req.body.email)) return res.status(409).json({ error: "A user with this email already exists" });

  const user = { id: nextId.users++, name: req.body.name, email: req.body.email, role: req.body.role || "member", createdAt: new Date().toISOString() };
  users.push(user);
  res.status(201).json(user);
});

// PUT /api/users/:id
app.put('/api/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "User not found" });

  const missing = validate(['name', 'email'], req.body);
  if (missing) return res.status(400).json({ error: "Validation failed", details: missing.map(f => `${f} is required`) });

  users[idx] = { ...users[idx], name: req.body.name, email: req.body.email, role: req.body.role || users[idx].role };
  res.json(users[idx]);
});

// PATCH /api/users/:id
app.patch('/api/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "User not found" });

  if (req.body.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(req.body.email)) return res.status(400).json({ error: "Validation failed", details: ["Email must be a valid email address"] });
  }

  users[idx] = { ...users[idx], ...req.body, id: users[idx].id, createdAt: users[idx].createdAt };
  res.json(users[idx]);
});

// DELETE /api/users/:id
app.delete('/api/users/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "User not found" });
  users.splice(idx, 1);
  res.status(204).send();
});

// ==================== PRODUCTS API ====================

// GET /api/products
app.get('/api/products', (req, res) => {
  let result = [...products];
  if (req.query.category) result = result.filter(p => p.category === req.query.category);
  if (req.query.minPrice) result = result.filter(p => p.price >= parseFloat(req.query.minPrice));
  if (req.query.maxPrice) result = result.filter(p => p.price <= parseFloat(req.query.maxPrice));
  if (req.query.name) result = result.filter(p => p.name.toLowerCase().includes(req.query.name.toLowerCase()));
  if (req.query.inStock === 'true') result = result.filter(p => p.stock > 0);
  if (req.query.sort === 'price') result.sort((a, b) => a.price - b.price);
  if (req.query.sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
  if (req.query.sort === '-price') result.sort((a, b) => b.price - a.price);
  if (req.query.limit) result = result.slice(0, parseInt(req.query.limit));
  res.json(result);
});

// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// POST /api/products
app.post('/api/products', (req, res) => {
  const missing = validate(['name', 'category', 'price'], req.body);
  if (missing) return res.status(400).json({ error: "Validation failed", details: missing.map(f => `${f} is required`) });

  if (typeof req.body.price !== 'number' || req.body.price < 0) return res.status(400).json({ error: "Validation failed", details: ["Price must be a positive number"] });

  const product = { id: nextId.products++, name: req.body.name, category: req.body.category, price: req.body.price, stock: req.body.stock || 0, createdAt: new Date().toISOString() };
  products.push(product);
  res.status(201).json(product);
});

// PUT /api/products/:id
app.put('/api/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Product not found" });

  const missing = validate(['name', 'category', 'price'], req.body);
  if (missing) return res.status(400).json({ error: "Validation failed", details: missing.map(f => `${f} is required`) });

  products[idx] = { ...products[idx], name: req.body.name, category: req.body.category, price: req.body.price, stock: req.body.stock ?? products[idx].stock };
  res.json(products[idx]);
});

// PATCH /api/products/:id
app.patch('/api/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Product not found" });

  if (req.body.price !== undefined && (typeof req.body.price !== 'number' || req.body.price < 0)) {
    return res.status(400).json({ error: "Validation failed", details: ["Price must be a positive number"] });
  }

  products[idx] = { ...products[idx], ...req.body, id: products[idx].id, createdAt: products[idx].createdAt };
  res.json(products[idx]);
});

// DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
  const idx = products.findIndex(p => p.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Product not found" });
  products.splice(idx, 1);
  res.status(204).send();
});

// ==================== ORDERS API ====================

// GET /api/orders
app.get('/api/orders', (req, res) => {
  let result = [...orders];
  if (req.query.userId) result = result.filter(o => o.userId === parseInt(req.query.userId));
  if (req.query.status) result = result.filter(o => o.status === req.query.status);
  res.json(result);
});

// GET /api/orders/:id
app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

// POST /api/orders
app.post('/api/orders', (req, res) => {
  const missing = validate(['userId', 'products'], req.body);
  if (missing) return res.status(400).json({ error: "Validation failed", details: missing.map(f => `${f} is required`) });

  if (!Array.isArray(req.body.products) || req.body.products.length === 0) {
    return res.status(400).json({ error: "Validation failed", details: ["Products must be a non-empty array"] });
  }

  const user = users.find(u => u.id === req.body.userId);
  if (!user) return res.status(400).json({ error: "User not found with the given userId" });

  let total = 0;
  for (const item of req.body.products) {
    const product = products.find(p => p.id === item.productId);
    if (!product) return res.status(400).json({ error: `Product with id ${item.productId} not found` });
    if (product.stock < (item.quantity || 1)) return res.status(400).json({ error: `Insufficient stock for product: ${product.name}` });
    total += product.price * (item.quantity || 1);
  }

  // Deduct stock
  for (const item of req.body.products) {
    const product = products.find(p => p.id === item.productId);
    product.stock -= (item.quantity || 1);
  }

  const order = { id: nextId.orders++, userId: req.body.userId, products: req.body.products, total: Math.round(total * 100) / 100, status: "pending", createdAt: new Date().toISOString() };
  orders.push(order);
  res.status(201).json(order);
});

// PATCH /api/orders/:id  (update status only)
app.patch('/api/orders/:id', (req, res) => {
  const idx = orders.findIndex(o => o.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Order not found" });

  const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
  if (req.body.status && !validStatuses.includes(req.body.status)) {
    return res.status(400).json({ error: "Invalid status", validStatuses });
  }

  orders[idx] = { ...orders[idx], ...req.body, id: orders[idx].id, createdAt: orders[idx].createdAt };
  res.json(orders[idx]);
});

// DELETE /api/orders/:id
app.delete('/api/orders/:id', (req, res) => {
  const idx = orders.findIndex(o => o.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Order not found" });
  if (orders[idx].status === 'delivered') return res.status(400).json({ error: "Cannot delete a delivered order" });
  orders.splice(idx, 1);
  res.status(204).send();
});

// ==================== RESET ENDPOINT ====================
app.post('/api/reset', (req, res) => {
  users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "developer", createdAt: "2026-01-15T10:30:00Z" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", role: "tester", createdAt: "2026-02-20T14:00:00Z" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "designer", createdAt: "2026-03-01T09:15:00Z" }
  ];
  products = [
    { id: 1, name: "Laptop", category: "electronics", price: 999.99, stock: 50, createdAt: "2026-01-10T08:00:00Z" },
    { id: 2, name: "Headphones", category: "electronics", price: 79.99, stock: 200, createdAt: "2026-01-12T10:00:00Z" },
    { id: 3, name: "Notebook", category: "stationery", price: 4.99, stock: 500, createdAt: "2026-02-01T12:00:00Z" },
    { id: 4, name: "Backpack", category: "accessories", price: 49.99, stock: 100, createdAt: "2026-02-15T09:00:00Z" },
    { id: 5, name: "Mouse", category: "electronics", price: 29.99, stock: 300, createdAt: "2026-03-01T11:00:00Z" }
  ];
  orders = [
    { id: 1, userId: 1, products: [{ productId: 1, quantity: 1 }], total: 999.99, status: "delivered", createdAt: "2026-03-10T16:00:00Z" },
    { id: 2, userId: 2, products: [{ productId: 2, quantity: 2 }, { productId: 5, quantity: 1 }], total: 189.97, status: "shipped", createdAt: "2026-03-12T10:00:00Z" }
  ];
  nextId = { users: 4, products: 6, orders: 3 };
  res.json({ message: "Data reset to initial state" });
});

// ==================== API INFO ====================
app.get('/', (req, res) => {
  res.json({
    message: "🚀 API Testing Practice Server",
    endpoints: {
      users: "GET|POST /api/users, GET|PUT|PATCH|DELETE /api/users/:id",
      products: "GET|POST /api/products, GET|PUT|PATCH|DELETE /api/products/:id",
      orders: "GET|POST /api/orders, GET|PATCH|DELETE /api/orders/:id",
      reset: "POST /api/reset — Reset all data to initial state"
    }
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 API Testing Practice Server running at http://localhost:${PORT}`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  Users:    http://localhost:${PORT}/api/users`);
  console.log(`  Products: http://localhost:${PORT}/api/products`);
  console.log(`  Orders:   http://localhost:${PORT}/api/orders`);
  console.log(`  Reset:    POST http://localhost:${PORT}/api/reset`);
  console.log(`\nHappy testing! 🧪\n`);
});
