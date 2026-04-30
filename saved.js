const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

let tasks = [
{ id: 1, title: "Study" },
{ id: 2, title: "Gym" },
{ id: 3, title: "Code" }
];

app.post("/users", (req, res) => {
  console.log(req.body);
  const {name, age, email, isAdmin} = req.body;
  if(!name) {
    res.status(400).json({error: "Name is required."});
    return;
  }

  if(typeof name !== "string") {
    res.status(400).json({error: "Name must be written in the correct format."});
    return;
  }

  if(!age) {
    res.status(400).json({error: "Age is required"});
    return;
  }

  if(typeof age !== "number") {
    res.status(400).json({error: "Age must be written in the correct format."});
    return;
  }

  if(age < 18) {
    res.status(400).json({error: "You must be at least 18 years old."});
    return;
  }
  if(!email) {
    res.status(400).json({error: "Email adress is required."});
    return;
  }
  // TODO: Come back later to add a regex.
  if(typeof email !== "string") {
    res.status(400).json({error: "Please enter a correct email."});
    return;
  }

  res.send(`Hello ${name}, you are ${age}, your email is ${email} and you are ${isAdmin ? "an admin" : "not an admin"}`);
});

app.post("/tasks", (req, res) => {
  const { title, description, timeposted, author, urgency } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required." });
  }
  if (typeof title !== "string") {
    return res.status(400).json({ error: "Title must be a string." });
  }

  if (!urgency) {
    return res.status(400).json({ error: "Urgency is required." });
  }
  if (typeof urgency !== "string") {
    return res.status(400).json({ error: "Urgency must be a string." });
  }

  if (!description) {
    return res.status(400).json({ error: "Description is required." });
  }
  if (typeof description !== "string") {
    return res.status(400).json({ error: "Description must be a string." });
  }

  if (!timeposted) {
    return res.status(400).json({ error: "Timeposted is required." });
  }
  if (typeof timeposted !== "string") {
    return res.status(400).json({ error: "Timeposted must be a string." });
  }

  if (!author) {
    return res.status(400).json({ error: "Author is required." });
  }
  if (typeof author !== "string") {
    return res.status(400).json({ error: "Author must be a string." });
  }

  return res.status(201).json({
    title,
    description,
    timeposted,
    author,
    urgency
  });
});

app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;
  const title = req.body.title;
  const description = req.body.description;
  const timeposted = req.body.timeposted;
  const author = req.body.author;
  const urgency = req.body.urgency;

  
  if (!title) {
    return res.status(400).json({ error: "Title is required." });
  }
  if (typeof title !== "string") {
    return res.status(400).json({ error: "Title must be a string." });
  }

  if (!urgency) {
    return res.status(400).json({ error: "Urgency is required." });
  }
  if (typeof urgency !== "string") {
    return res.status(400).json({ error: "Urgency must be a string." });
  }

  if (!description) {
    return res.status(400).json({ error: "Description is required." });
  }
  if (typeof description !== "string") {
    return res.status(400).json({ error: "Description must be a string." });
  }

  if (!timeposted) {
    return res.status(400).json({ error: "Timeposted is required." });
  }
  if (typeof timeposted !== "string") {
    return res.status(400).json({ error: "Timeposted must be a string." });
  }

  if (!author) {
    return res.status(400).json({ error: "Author is required." });
  }
  if (typeof author !== "string") {
    return res.status(400).json({ error: "Author must be a string." });
  }

  console.log(`Updating task with id ${id}`);
  console.log(`Task updated in the db: ${title}, ${description}, ${timeposted}, ${author}, ${urgency}`);
  res.status(200).json({message: `Task with id ${id} updated in the db: ${title}, ${description}, ${timeposted}, ${author}, ${urgency}`});
});

app.delete("/tasks/:id", (req, res) => {
const id = req.params.id;
const taskIndex = tasks.findIndex(t => t.id == id);

if (taskIndex === -1) {
return res.status(404).send("Task not found");
}

tasks.splice(taskIndex, 1);
res.status(200).send("Task successfully deleted");
});

app.get("/about", (req, res) => {
  console.log("About page accessed");

  res.send("This is the about page.");
});

app.get("/hello/:name", (req, res) => {
  res.send(`Hello, ${req.params.name}!`);
});

app.get("/search", (req, res) => {
  console.log(req.query.q);  
  res.send(`You searched for: ${req.query.q}`);
});

app.get("/filter", (req, res) => {
  res.send(`Category: ${req.query.category} Sort: ${req.query.sort}`);
});

app.get("/products/:id", (req, res) => {
  console.log(req.params)
  res.send(`You are looking for the product with id: ${req.params.id}`);
});

app.put("/products/:id", (req, res) => {
  const productId = req.params.id;
  const title = req.body.title;
  const price = req.body.productPrice;
  const description = req.body.productDescription;

  if(typeof title !== "string"){
    res.status(400).json({error: "Title must be a string."});
    return;
  }

  if(typeof price !== "number"){
    res.status(400).json({error: "Price must be a number."});
    return;
  }

  if(typeof description !== "string"){
    res.status(400).json({error: "Description must be a string."});
    return;
  }



  console.log(`Updating product with id ${productId}`);
  console.log(`Product updated in the db: ${title}, ${price}, ${description}`);
  res.send(`Product updated in the db: ${title}, ${price}, ${description}`);
});

app.get("/", (req, res) => {
  res.send("Hello, from my server!");
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`
);
});
