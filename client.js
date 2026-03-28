// client.js
const axios = require('axios'); // <-- only once at the top

// ---------------- TASK 10 ----------------
// Get all books using async/await
async function getAllBooks() {
  try {
    const response = await axios.get('http://localhost:3000/books');
    console.log("===== TASK 10: ALL BOOKS =====");
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching all books:", error.message);
  }
}

// ---------------- TASK 11 ----------------
// Get book by ISBN using Promises
function getBookByISBN(isbn) {
  axios.get(`http://localhost:3000/books/isbn/${isbn}`)
    .then(response => {
      console.log(`\n===== TASK 11: BOOK WITH ISBN ${isbn} =====`);
      console.log(response.data);
    })
    .catch(error => {
      console.error("Error fetching book by ISBN:", error.message);
    });
}

// ---------------- TASK 12 ----------------
// Get books by Author using Promises
function getBooksByAuthor(author) {
  axios.get(`http://localhost:3000/books/author/${author}`)
    .then(response => {
      console.log(`\n===== TASK 12: BOOKS BY AUTHOR "${author}" =====`);
      console.log(response.data);
    })
    .catch(error => {
      console.error("Error fetching books by author:", error.message);
    });
}

// ---------------- TASK 13 ----------------
// Get books by Title using Promises
function getBooksByTitle(title) {
  axios.get(`http://localhost:3000/books/title/${title}`)
    .then(response => {
      console.log(`\n===== TASK 13: BOOKS WITH TITLE "${title}" =====`);
      console.log(response.data);
    })
    .catch(error => {
      console.error("Error fetching books by title:", error.message);
    });
}

// ---------------- CALL FUNCTIONS ----------------
getAllBooks();
getBookByISBN(1);          // change 1 to any ISBN in your booksdb
getBooksByAuthor("John");   // change to an author in your booksdb
getBooksByTitle("Node Basics"); // change to a title in your booksdb