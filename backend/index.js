/**
 * Backend Basics for Juniors — Complete Express.js Starter
 *
 * How to run:
 *   node index.js
 *
 * Think of Express as the "Kitchen Manager" in a restaurant:
 * - Client (Browser / Postman / Mobile App) = Customer placing an order
 * - Request (req)  = The order slip coming IN from the customer
 * - Response (res) = The plated food (JSON data) going OUT to the customer
 * - Middleware     = Security & prep checks before the chef cooks the order
 */

import express from "express";

// 1. Create the Express app (our server)
const app = express();
const PORT = 3000;

// ============================================================================
// 2. IN-MEMORY "DATABASE" (Pretend this is a real database like MongoDB/SQL)
// ============================================================================
// Real apps store data in a database so it survives server restarts.
// Here we use a plain JavaScript array so you can test everything right away.
let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
];
let nextId = 3;

// ============================================================================
// 3. GLOBAL MIDDLEWARE (Runs on EVERY incoming request, top to bottom)
// ============================================================================

// Built-in middleware: reads incoming JSON payloads and puts them in `req.body`.
// Without this line, `req.body` will be `undefined` on POST and PUT requests!
app.use(express.json());

// Custom Logger Middleware: prints every request method, URL, and timestamp.
// Notice `next()`: it tells Express "I am done, pass the request to the next step."
// If you forget `next()` (and don't send a response), the client will hang forever!
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
});

// ============================================================================
// 4. ROUTE-SPECIFIC MIDDLEWARE (Optional guard for protected routes)
// ============================================================================

// Think of this like "Traffic Police" checking your ID before letting you pass.
// To pass this check, send header:  x-api-key: secret123
function requireApiKey(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey) {
    // 401 Unauthorized = "Who are you? You didn't show an ID/key."
    return res.status(401).json({ error: "Missing x-api-key header" });
  }

  if (apiKey !== "secret123") {
    // 403 Forbidden = "I see your key, but you are not allowed in."
    return res.status(403).json({ error: "Invalid API key" });
  }

  next(); // Key is valid -> continue to the route handler!
}

// ============================================================================
// 5. ROUTES (GET, POST, PUT, DELETE)
// ============================================================================

// --- HOME / HEALTH CHECK ---
// Always send a response (`res.send` or `res.json`), otherwise the browser spins forever.
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Backend Basics API!",
    endpoints: [
      "GET    /api/books",
      "GET    /api/books/:id",
      "POST   /api/books",
      "PUT    /api/books/:id",
      "DELETE /api/books/:id (requires x-api-key: secret123)",
    ],
  });
});

// --- GET ALL BOOKS (Read) ---
// Supports optional query filtering, e.g. GET /api/books?author=Hunt
app.get("/api/books", (req, res) => {
  const { author } = req.query;

  if (author) {
    const filtered = books.filter((b) =>
      b.author.toLowerCase().includes(String(author).toLowerCase())
    );
    return res.status(200).json(filtered);
  }

  res.status(200).json(books);
});

// --- GET ONE BOOK BY ID (Read) ---
// `:id` is a route parameter. For `/api/books/1`, `req.params.id` is `"1"`.
app.get("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    // 404 Not Found = The requested item does not exist
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  res.status(200).json(book);
});

// --- CREATE A NEW BOOK (Create) ---
// Expects JSON body: { "title": "...", "author": "..." }
app.post("/api/books", (req, res) => {
  const { title, author } = req.body;

  // Input validation: never trust client data blindly!
  if (!title || !author) {
    // 400 Bad Request = The client sent missing or invalid data
    return res.status(400).json({
      error: "Both 'title' and 'author' are required.",
    });
  }

  const newBook = {
    id: nextId++,
    title: String(title).trim(),
    author: String(author).trim(),
  };

  books.push(newBook);

  // 201 Created = A new resource was successfully created
  res.status(201).json(newBook);
});

// --- UPDATE AN EXISTING BOOK (Update) ---
// Expects JSON body: { "title": "...", "author": "..." }
app.put("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  const { title, author } = req.body;
  if (!title && !author) {
    return res.status(400).json({
      error: "Provide at least 'title' or 'author' to update.",
    });
  }

  if (title) book.title = String(title).trim();
  if (author) book.author = String(author).trim();

  res.status(200).json(book);
});

// --- DELETE A BOOK (Delete) ---
// Notice we pass `requireApiKey` BEFORE the handler to protect this route!
app.delete("/api/books/:id", requireApiKey, (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  const [deletedBook] = books.splice(index, 1);
  res.status(200).json({
    message: "Book deleted successfully",
    deleted: deletedBook,
  });
});

// ============================================================================
// 6. FALLBACK 404 & ERROR-HANDLING MIDDLEWARE (Always place at the bottom!)
// ============================================================================

// Runs only if NO route above matched the request URL
app.use((req, res) => {
  res.status(404).json({
    error: `Route ${req.method} ${req.originalUrl} does not exist.`,
  });
});

// Global Error Handler: Express recognizes 4 parameters (err, req, res, next)
// as an error handler. Runs if any route throws an unexpected error.
app.use((err, req, res, next) => {
  console.error("Unexpected Server Error:", err.message);
  // 500 Internal Server Error = Something broke on the server side
  res.status(500).json({
    error: "Something went wrong on the server.",
  });
});

// ============================================================================
// 7. START THE SERVER (Listen for incoming connections)
// ============================================================================
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
