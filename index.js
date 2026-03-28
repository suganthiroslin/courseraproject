const express = require('express');
const books = require('./booksdb');
const jwt = require('jsonwebtoken');

const app = express();
const SECRET = "mysecretkey";

// To read JSON & form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Temporary user storage
let users = [];

// ---------------- TASK 1 ----------------
app.get('/books', (req, res) => {
  res.json(books);
});

// ---------------- TASK 2 ----------------
app.get('/books/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];

  if (book) {
    res.json(book);
  } else {
    res.json({ message: "Book not found" });
  }
});

// ---------------- TASK 3 ----------------
app.get('/books/author/:author', (req, res) => {
  const result = Object.values(books).filter(
    book => book.author === req.params.author
  );
  res.json(result);
});

// ---------------- TASK 4 ----------------
app.get('/books/title/:title', (req, res) => {
  const result = Object.values(books).filter(
    book => book.title === req.params.title
  );
  res.json(result);
});

// ---------------- TASK 5 ----------------
app.get('/books/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];

  if (book) {
    res.json(book.reviews);
  } else {
    res.json({ message: "Book not found" });
  }
});

// ---------------- TASK 6: REGISTER ----------------
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.send("Username and password required");
  }

  const userExists = users.find(u => u.username === username);

  if (userExists) {
    return res.send("User already exists");
  }

  users.push({ username, password });

  res.send("User registered successfully");
});

// ---------------- TASK 7: LOGIN ----------------
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.send("Invalid username or password");
  }

  // create token
  const token = jwt.sign({ username }, SECRET);

  res.send(`Login successful! Token: ${token}`);
});

// ---------------- REGISTER PAGE ----------------
app.get('/register-page', (req, res) => {
  res.send(`
    <h2>Register User</h2>
    <form method="POST" action="/register">
      Username: <input type="text" name="username" /><br><br>
      Password: <input type="password" name="password" /><br><br>
      <button type="submit">Register</button>
    </form>
  `);
});

// ---------------- LOGIN PAGE ----------------
app.get('/login-page', (req, res) => {
  res.send(`
    <h2>Login User</h2>
    <form method="POST" action="/login">
      Username: <input type="text" name="username" /><br><br>
      Password: <input type="password" name="password" /><br><br>
      <button type="submit">Login</button>
    </form>
  `);
});
// ---------------- TASK 8: ADD / MODIFY REVIEW ----------------
app.post('/books/review/:isbn', (req, res) => {
  const { token, review } = req.body;
  const isbn = req.params.isbn;

  try {
    // verify token
    const data = jwt.verify(token, SECRET);
    const username = data.username;

    if (!books[isbn]) {
      return res.send("Book not found");
    }

    // add/update review
    books[isbn].reviews[username] = review;

    res.send("Review added successfully");
  } catch {
    res.send("Invalid Token");
  }
});

// ---------------- REVIEW PAGE ----------------
app.get('/review-page', (req, res) => {
  res.send(`
    <h2>Add Review</h2>
    <form method="POST" action="/books/review/1">
      Token: <input type="text" name="token" /><br><br>
      Review: <input type="text" name="review" /><br><br>
      <button type="submit">Submit Review</button>
    </form>
  `);
});

// ---------------- TASK 9: DELETE REVIEW ----------------
app.delete('/books/review/:isbn', (req, res) => {
  const { token } = req.body; // get token from POST body
  const isbn = req.params.isbn;

  try {
    const data = jwt.verify(token, SECRET);
    const username = data.username;

    if (!books[isbn]) {
      return res.send("Book not found");
    }

    // check if user has a review
    if (books[isbn].reviews[username]) {
      delete books[isbn].reviews[username];
      res.send("Review deleted successfully");
    } else {
      res.send("No review found for this user");
    }

  } catch {
    res.send("Invalid Token");
  }
});

// ---------------- DELETE REVIEW PAGE ----------------
app.get('/delete-review-page', (req, res) => {
  res.send(`
    <h2>Delete Review</h2>
    <form method="POST" action="/books/review-delete/1">
      Token: <input type="text" name="token" /><br><br>
      <button type="submit">Delete Review</button>
    </form>
  `);
});

// To handle browser POST and call DELETE route
app.post('/books/review-delete/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const token = req.body.token;

  // mimic DELETE request
  const book = books[isbn];
  try {
    const data = jwt.verify(token, SECRET);
    const username = data.username;

    if (!book) return res.send("Book not found");

    if (book.reviews[username]) {
      delete book.reviews[username];
      res.send("Review deleted successfully");
    } else {
      res.send("No review found for this user");
    }

  } catch {
    res.send("Invalid Token");
  }
});

// ---------------- SERVER ----------------
app.listen(3000, () => {
  console.log("Server running on port 3000");
});