const express = require('express');
const sqlite3 = require("sqlite3");
const app = express();
const PORT = 3000;
app.use(express.json());

const db = new sqlite3.Database("./tasks.db");
const userDb = new sqlite3.Database("./users.db");

db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE)
  `)

db.run(`
  CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price REAL NOT NULL)
  `)

userDb.run(`
  CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  isAdmin BOOLEAN DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE)
  `)

app.get("/", (req, res) => {
  res.send("Hello, from my server!");
});

app.get("/users", (req, res) => {
  userDb.all("SELECT * FROM users", (error, rows) => {
    if (rows.length === 0) {
      res.status(200).json({"message": "No users found"});
      return;
    }
    res.json(rows);
  });
});

app.post("/users", (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  console.log(name, email);

  if(!name){
    res.status(400).json({"error": "Name is required"});
    return;
  }

  if(!email){
    res.status(400).json({"error": "Email is required"});
    return;
  }

app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM users WHERE id = ?";
  userDb.get(sql, [id], (error, rows) => {
    if (error) {
      return res.status(500).json({ error: "DB error" });
    }
    if (!rows) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(rows);
  });
});

  userDb.run("INSERT INTO users (name, email) VALUES (?, ?)", [name, email]);

  res.status(201).json({"message": "User created successfully"});
});

app.get("/tasks", (req, res) => {
  const tasks = db.all("SELECT * FROM tasks", (error, rows) => {
    res.json(rows);
  });
})

app.get("/products", (req, res) => {
  const products = db.all("SELECT * FROM products", (error, rows) => {
    res.json(rows);
  });
})

app.post("/tasks", (req, res) => {
  const title = req.body.title;
  const completed = req.body.completed;

  db.run("INSERT INTO tasks (title, completed) VALUES (?, ?)", [title, completed]);

  res.status(201).send("Success");
});

app.post("/products", (req, res) => {
  const name = req.body.name;
  const price = req.body.price;

  db.run("INSERT INTO products (name, price) VALUES (?, ?)", [name, price]);

  res.status(201).send("Success");
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
