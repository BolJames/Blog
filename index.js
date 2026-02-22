import express from "express";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// Temporary storage (no database)
let posts = [];
let postId = 1;

// Home – View all posts
app.get("/", (req, res) => {
  res.render("index", { posts });
});

// Create post page
app.get("/new", (req, res) => {
  res.render("new");
});

// Create post logic
app.post("/new", (req, res) => {
  const { title, content } = req.body;

  posts.push({
    id: postId++,
    title,
    content,
  });

  res.redirect("/");
});

// Edit post page
app.get("/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  res.render("edit", { post });
});

// Update post logic
app.post("/edit/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  post.title = req.body.title;
  post.content = req.body.content;

  res.redirect("/");
});

// Delete post
app.post("/delete/:id", (req, res) => {
  const id = Number(req.params.id);
  posts = posts.filter((p) => p.id !== id);

  res.redirect("/");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
