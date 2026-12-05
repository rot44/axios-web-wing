# Functions, Async/Await & Fetch in JavaScript: Complete Guide

Functions are the building blocks of JavaScript. They let you package reusable logic, pass behavior around as values, and handle asynchronous operations like network requests with `Promises`, `async`/`await`, and the `fetch` API.

---

## 1. Function Basics: Parameters, Arguments & Return

* **Parameters** are placeholders defined in the function signature.
* **Arguments** are the actual values passed when calling the function.
* **`return`** sends a value back to the caller and immediately exits the function (without `return`, a function returns `undefined`).

```js
// Default parameter (role = "Member") and rest parameter (...skills)
function createUser(name, role = "Member", ...skills) {
  return {
    name,
    role,
    skills,
  };
}

console.log(createUser("Aarav"));
// { name: "Aarav", role: "Member", skills: [] }

console.log(createUser("Maya", "Admin", "JS", "Node"));
// { name: "Maya", role: "Admin", skills: ["JS", "Node"] }
```

---

## 2. Different Kinds of Functions in JavaScript

JavaScript supports several ways to write and use functions, each with distinct behavior.

### 🔹 1. Function Declaration
Defined with the `function` keyword at the top level of a scope. **Hoisted completely**, so it can be called before its definition.

```js
console.log(add(2, 3)); // 5

function add(a, b) {
  return a + b;
}
```

### 🔹 2. Function Expression
A function assigned to a variable. **Not hoisted** as a callable function—you must define it before calling it.

```js
const multiply = function (a, b) {
  return a * b;
};

console.log(multiply(4, 5)); // 20
```

### 🔹 3. Arrow Functions (`=>`)
A concise modern syntax introduced in ES6. Great for short callbacks and functional array methods.

```js
// Explicit return
const subtract = (a, b) => {
  return a - b;
};

// Implicit return (single expression, no curly braces)
const square = (n) => n * n;

// Returning an object literal implicitly (wrap in parentheses)
const makePoint = (x, y) => ({ x, y });

console.log(square(6));       // 36
console.log(makePoint(1, 2)); // { x: 1, y: 2 }
```

> **💡 Key Difference (`this` binding):**
> Regular functions get their own `this` depending on *how they are called*. Arrow functions **do not have their own `this`**—they inherit `this` from their surrounding (lexical) scope. That makes arrow functions ideal inside callbacks, while regular methods are better for object methods that need `this`.

### 🔹 4. Immediately Invoked Function Expression (IIFE)
A function that runs immediately after it is defined. Useful for isolating variables or running one-time async setup at the top level.

```js
(function () {
  const secret = "Only visible inside this IIFE";
  console.log("IIFE executed!");
})();

// Async IIFE
(async () => {
  console.log("Running async setup...");
})();
```

### 🔹 5. Callback Functions & Higher-Order Functions
In JavaScript, functions are **first-class citizens**—they can be stored in variables, passed as arguments, and returned from other functions.
* A **Callback Function** is a function passed into another function to be called later.
* A **Higher-Order Function (HOF)** is a function that takes a function as an argument or returns a function.

```js
// Higher-Order Function
function processNumbers(numbers, transformFn) {
  const result = [];
  for (const num of numbers) {
    result.push(transformFn(num)); // Calling the callback
  }
  return result;
}

const doubled = processNumbers([1, 2, 3], (n) => n * 2);
console.log(doubled); // [2, 4, 6]
```

### 🔹 6. Generator Functions (`function*`)
Special functions that can **pause** execution with `yield` and resume later. They return an iterator.

```js
function* idGenerator() {
  let id = 1;
  while (true) {
    yield id++;
  }
}

const gen = idGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3
```

---

## 3. Synchronous vs. Asynchronous JavaScript

JavaScript is **single-threaded**, meaning it executes one line at a time on the **Call Stack**. If a slow task (like a network request or timer) blocked the stack, the entire webpage would freeze.

To avoid blocking, JS relies on the **Event Loop**:
1. **Call Stack:** Runs synchronous code immediately.
2. **Web APIs / Runtime:** Handles async tasks (`fetch`, `setTimeout`, DOM events) in the background.
3. **Microtask Queue:** Holds resolved **Promise** callbacks (`.then`, `await`) — runs **before** the Callback Queue.
4. **Callback (Macrotask) Queue:** Holds timer/event callbacks (`setTimeout`).

```js
console.log("1. Start");

setTimeout(() => console.log("2. Timeout (Macrotask)"), 0);

Promise.resolve().then(() => console.log("3. Promise (Microtask)"));

console.log("4. End");
```
**Output:**
```text
1. Start
4. End
3. Promise (Microtask)
2. Timeout (Macrotask)
```

---

## 4. Callbacks & "Callback Hell"

Before Promises, async operations used nested callbacks. Chaining multiple dependent steps quickly led to deeply nested, hard-to-read code known as **Callback Hell**:

```js
// Hard to read and handle errors cleanly
getUser(userId, (user) => {
  getOrders(user.id, (orders) => {
    getOrderDetails(orders[0].id, (details) => {
      console.log(details);
    });
  });
});
```

---

## 5. Promises

A **Promise** is an object representing the eventual completion (or failure) of an asynchronous operation.

A Promise is always in one of three states:
* **`pending`**: Initial state, neither fulfilled nor rejected.
* **`fulfilled`**: The operation succeeded (`resolve(value)`).
* **`rejected`**: The operation failed (`reject(error)`).

### 🔹 Creating and Consuming a Promise
```js
function checkStock(item) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (item === "Laptop") {
        resolve("Laptop is in stock!");
      } else {
        reject(new Error(`${item} is out of stock.`));
      }
    }, 500);
  });
}

checkStock("Laptop")
  .then((message) => {
    console.log("Success:", message);
  })
  .catch((error) => {
    console.error("Error:", error.message);
  })
  .finally(() => {
    console.log("Stock check finished.");
  });
```

### 🔹 Useful Promise Combinators
When working with multiple Promises at once:

| Method | Behavior |
| :--- | :--- |
| `Promise.all([p1, p2])` | Resolves when **all** fulfill; rejects immediately if **any** rejects. |
| `Promise.allSettled([p1, p2])` | Waits for **all** to finish (fulfilled or rejected) and returns every result. |
| `Promise.race([p1, p2])` | Settles as soon as the **first** promise settles (fulfills or rejects). |
| `Promise.any([p1, p2])` | Resolves as soon as the **first** promise fulfills (ignores rejections unless all reject). |

---

## 6. `async` and `await`

`async` and `await` (ES2017) are syntactic sugar built on top of Promises. They let you write asynchronous code that reads like clean, synchronous code.

* **`async`** before a function means the function **always returns a Promise**.
* **`await`** pauses execution *inside that `async` function* until the Promise settles, then returns the resolved value.

### 🔹 Basic `async` / `await` with `try...catch`
```js
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runTask() {
  try {
    console.log("Task started...");
    await delay(1000);
    console.log("Task completed after 1 second!");
    return "Done";
  } catch (error) {
    console.error("Something went wrong:", error);
  } finally {
    console.log("Cleanup complete.");
  }
}

runTask();
```

### 🔹 Sequential vs. Parallel `await`

**Sequential (slower when tasks are independent):**
```js
async function loadSequential() {
  const user = await fetchUser();   // Waits 1s
  const posts = await fetchPosts(); // Waits another 1s -> Total ~2s
  return { user, posts };
}
```

**Parallel with `Promise.all()` (faster for independent tasks):**
```js
async function loadParallel() {
  const [user, posts] = await Promise.all([
    fetchUser(),
    fetchPosts(),
  ]); // Both run at the same time -> Total ~1s
  return { user, posts };
}
```

---

## 7. The `fetch` API (Making HTTP Requests)

`fetch()` is the built-in browser (and modern Node.js 18+) API for making HTTP requests. It returns a **Promise** that resolves to a `Response` object.

> **⚠️ Critical `fetch` Gotcha:**
> `fetch()` **does NOT reject** on HTTP error statuses like `404 Not Found` or `500 Internal Server Error`. It only rejects on network failures (e.g., offline, DNS error).
> Always check `response.ok` (which is `true` for status codes `200–299`).

### 🔹 1. `GET` Request with `async` / `await`
```js
async function getUser(userId) {
  const url = `https://jsonplaceholder.typicode.com/users/${userId}`;

  try {
    const response = await fetch(url);

    // Explicitly handle HTTP errors (404, 500, etc.)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // Parse the JSON body (also returns a Promise)
    const user = await response.json();
    console.log("User:", user.name, "| Email:", user.email);
    return user;
  } catch (error) {
    console.error("Failed to fetch user:", error.message);
  }
}

getUser(1);
```

### 🔹 2. `POST` Request (Sending JSON Data)
Pass an options object as the second argument to `fetch(url, options)` with `method`, `headers`, and `body`.

```js
async function createPost(postData) {
  const url = "https://jsonplaceholder.typicode.com/posts";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postData),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const created = await response.json();
    console.log("Created post:", created);
    return created;
  } catch (error) {
    console.error("Failed to create post:", error.message);
  }
}

createPost({
  title: "Learning Fetch",
  body: "Async/await makes API calls clean!",
  userId: 1,
});
```

### 🔹 3. Cancelling a Request / Adding a Timeout (`AbortController`)
Use `AbortController` to cancel a `fetch` request if it takes too long or if the user navigates away.

```js
async function fetchWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      console.error("Request timed out!");
    } else {
      console.error("Fetch error:", error.message);
    }
  } finally {
    clearTimeout(timerId);
  }
}
```

---

## 8. Quick Reference & Best Practices

1. **Use arrow functions** for short callbacks (`.map`, `.filter`, event handlers) and **function declarations** or `const fn = async () => {}` for named reusable logic.
2. **Prefer `async`/`await` over `.then()` chains** for readability, and always wrap `await` calls in `try...catch`.
3. **Run independent async operations in parallel** using `Promise.all()` or `Promise.allSettled()` instead of awaiting them one by one.
4. **Always check `if (!response.ok)`** when using `fetch()`, because `404` and `500` responses do not automatically trigger `catch`.
5. **Stringify JSON bodies** (`JSON.stringify(data)`) and set `"Content-Type": "application/json"` when sending `POST`/`PUT`/`PATCH` requests.
