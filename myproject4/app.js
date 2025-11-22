const express = require("express");
const mysql = require("mysql2");
const app = express();

// Set EJS as templating engine
app.set("view engine", "ejs");

// MySQL connection
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "YOUR_PASSWORD",
  database: "testdb"
});

connection.connect((err) => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }
  console.log("Connected to MySQL!");
});

// Route to fetch and display posts
app.get("/", (req, res) => {
  const query = `
    SELECT posts.id, posts.title, posts.content, posts.created_at, users.username AS author
    FROM posts
    JOIN users ON posts.author_id = users.id
    ORDER BY posts.created_at DESC
  `;

  connection.query(query, (err, results) => {
    if (err) {
      return res.send("Error fetching posts");
    }
    res.render("index", { posts: results });
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
