# Introduction to JavaScript: Complete Guide

JavaScript (JS) is the programming language of the web. While **HTML** provides the structure of a webpage and **CSS** controls its styling, **JavaScript** adds interactivity, logic, dynamic updates, and communication with servers.

Today, JavaScript runs not only in web browsers (Chrome, Firefox, Safari) but also on servers, mobile apps, and desktop tools using runtimes like **Node.js**, **Deno**, and **Bun**.

---

## 1. How JavaScript Runs

Every browser has a built-in **JavaScript Engine** (for example, **V8** in Chrome/Node.js, **SpiderMonkey** in Firefox) that reads and executes your code.

Key characteristics of JavaScript:
* **Single-threaded:** It executes one task at a time on a single Call Stack.
* **Dynamically typed:** You don't have to declare a variable's type; a variable can hold a number now and a string later.
* **Just-In-Time (JIT) compiled:** Modern JS engines compile hot code to machine code on the fly for fast execution.

```js
console.log("Hello, JavaScript!");
```
**Output:**
```text
Hello, JavaScript!
```

---

## 2. Variables: `var`, `let`, and `const`

A **variable** is a named container that stores a value in memory. JavaScript gives us three keywords to declare variables:

### 🔹 `let` (Modern, Reassignable)
Use `let` when a variable's value will change later. It is **block-scoped** (only visible inside `{ ... }`).

```js
let score = 10;
score = 20; // Reassignment is allowed
console.log(score); // 20
```

### 🔹 `const` (Modern, Constant Reference)
Use `const` by default for values that shouldn't be reassigned. It is also **block-scoped** and must be initialized when declared.

```js
const pi = 3.14159;
// pi = 3.14; // TypeError: Assignment to constant variable.
```

> **💡 Important Note on `const` with Objects & Arrays:**
> `const` prevents *reassigning* the variable itself, not modifying the contents inside an object or array.
> ```js
> const user = { name: "Aarav" };
> user.name = "Maya"; // Allowed!
> // user = { name: "Kabir" }; // TypeError!
> ```

### 🔹 `var` (Legacy, Avoid in Modern JS)
`var` is **function-scoped**, ignores block `{}` boundaries, and allows redeclaration—which often causes subtle bugs.

```js
if (true) {
  var leaked = "I escape the if-block!";
  let contained = "I stay inside the if-block.";
}

console.log(leaked);    // "I escape the if-block!"
// console.log(contained); // ReferenceError: contained is not defined
```

### 📊 Comparison: `var` vs `let` vs `const`

| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| **Scope** | Function-scoped | Block-scoped | Block-scoped |
| **Redeclare in same scope?** | Yes | No | No |
| **Reassign value?** | Yes | Yes | No |
| **Hoisting behavior** | Hoisted as `undefined` | Hoisted in TDZ | Hoisted in TDZ |
| **Use in modern JS?** | Avoid | When value changes | Default choice |

---

## 3. Data Types in JavaScript

JavaScript values fall into two main categories: **Primitive** types and **Non-Primitive (Reference)** types.

### 🔹 A. Primitive Data Types (7 Types)

Primitives are **immutable** (cannot be altered directly) and are stored **by value**.

1. **`string`** — Text wrapped in `'single'`, `"double"`, or `` `backticks` `` (template literals).
   ```js
   const name = "Aarav";
   const greeting = `Hello, ${name}!`; // Template literal interpolation
   console.log(greeting); // "Hello, Aarav!"
   ```

2. **`number`** — Both integers and floating-point decimals (plus special values `Infinity`, `-Infinity`, and `NaN` for "Not-a-Number").
   ```js
   const age = 25;
   const price = 99.5;
   const invalidMath = "abc" * 2; // NaN
   ```

3. **`bigint`** — For integers larger than `Number.MAX_SAFE_INTEGER` (`2^53 - 1`), written with an `n` suffix.
   ```js
   const hugeNumber = 900719925474099112345n;
   ```

4. **`boolean`** — Logical `true` or `false`.
   ```js
   const isLoggedIn = true;
   ```

5. **`undefined`** — A variable that has been declared but not yet assigned a value.
   ```js
   let futureValue;
   console.log(futureValue); // undefined
   ```

6. **`null`** — Intentional absence of any value (explicitly set by the developer).
   ```js
   let selectedUser = null;
   ```

7. **`symbol`** — A guaranteed unique and immutable identifier, often used as object property keys.
   ```js
   const id1 = Symbol("id");
   const id2 = Symbol("id");
   console.log(id1 === id2); // false
   ```

#### Checking Types with `typeof`
```js
console.log(typeof "hello");   // "string"
console.log(typeof 42);        // "number"
console.log(typeof 10n);       // "bigint"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof Symbol());  // "symbol"
console.log(typeof null);      // "object"  <-- Famous historical JS bug!
```

---

### 🔹 B. Non-Primitive (Reference) Data Types

Objects are **mutable** collections of data and are stored **by reference** (a memory address).

1. **`object`** — Key-value pairs.
   ```js
   const person = { name: "Maya", role: "Developer" };
   ```
2. **`array`** — Ordered list of values (`typeof []` is `"object"`, so check with `Array.isArray()`).
   ```js
   const colors = ["red", "green", "blue"];
   console.log(Array.isArray(colors)); // true
   ```
3. **`function`** — Callable blocks of code (`typeof fn` returns `"function"`, though functions are technically callable objects).

### 🧠 Primitive vs. Reference (Copy Behavior)

```js
// Primitive: copied by VALUE
let a = 10;
let b = a;
b = 20;
console.log(a); // 10 (a is unaffected)

// Reference: copied by REFERENCE (both point to the same object in memory)
const obj1 = { city: "Delhi" };
const obj2 = obj1;
obj2.city = "Mumbai";
console.log(obj1.city); // "Mumbai" (obj1 changed too!)
```

---

## 4. Type Conversion, Coercion & Equality

### 🔹 Explicit Conversion vs. Implicit Coercion

* **Explicit Conversion:** You intentionally convert a value using `Number()`, `String()`, or `Boolean()`.
* **Implicit Coercion:** JavaScript automatically converts types during operations.

```js
// Explicit
console.log(Number("42"));   // 42
console.log(String(100));    // "100"
console.log(Boolean(1));     // true

// Implicit coercion
console.log("5" + 2);  // "52"  (+ with a string concatenates)
console.log("5" - 2);  // 3     (- converts string to number)
console.log(true + 1); // 2     (true becomes 1)
```

### 🔹 Truthy vs. Falsy Values

When evaluated in a boolean context (like `if (value)`), only **7 values** in JavaScript are **falsy**—everything else is **truthy**:

**Falsy values:** `false`, `0`, `-0`, `0n`, `""` (empty string), `null`, `undefined`, `NaN`.

```js
if ("") {
  console.log("Won't run");
}
if ("0" && []) {
  console.log("Runs! Non-empty strings and empty arrays are truthy.");
}
```

### 🔹 Loose (`==`) vs. Strict (`===`) Equality

* `==` performs **type coercion** before comparing (can produce surprising results).
* `===` compares **both value and type** without coercion. **Always prefer `===` and `!==`.**

```js
console.log(5 == "5");   // true  (coerced)
console.log(5 === "5");  // false (different types)
console.log(null == undefined);  // true
console.log(null === undefined); // false
```

---

## 5. Essential Operators

```js
// Nullish Coalescing (??): returns right side ONLY if left is null or undefined
const count = 0;
console.log(count || 10); // 10 (0 is falsy)
console.log(count ?? 10); // 0  (0 is neither null nor undefined)

// Optional Chaining (?.): safely access nested properties without crashing
const user = { profile: { email: "a@b.com" } };
console.log(user.profile?.email);   // "a@b.com"
console.log(user.address?.city);    // undefined (no TypeError!)

// Ternary Operator
const age = 20;
const status = age >= 18 ? "Adult" : "Minor";
```

---

## 6. Execution Context & Hoisting

To understand **hoisting**, you need to know how JavaScript runs a file. Every time JS executes code, it creates an **Execution Context** in two phases:

1. **Creation (Memory) Phase:** JS scans the code *before* running a single line and allocates memory for variables and functions.
2. **Execution Phase:** JS runs the code line by line, assigning values and invoking functions.

**Hoisting** is the result of that Creation Phase: declarations appear to be "moved to the top" of their scope before execution begins.

### 🔹 1. Variable Hoisting with `var`
`var` declarations are hoisted and initialized with `undefined`.

```js
console.log(x); // undefined (no error, because 'var x' was hoisted)
var x = 5;
console.log(x); // 5
```
*How JS sees it:*
```js
var x = undefined;
console.log(x); // undefined
x = 5;
console.log(x); // 5
```

### 🔹 2. Variable Hoisting with `let` and `const` (The Temporal Dead Zone)
`let` and `const` **are hoisted**, but they are **not initialized**. The period between entering the scope and the line where the variable is declared is called the **Temporal Dead Zone (TDZ)**. Accessing the variable in the TDZ throws a `ReferenceError`.

```js
// Start of TDZ for 'city'
// console.log(city); // ReferenceError: Cannot access 'city' before initialization
let city = "Bengaluru"; // End of TDZ
console.log(city);      // "Bengaluru"
```

### 🔹 3. Function Hoisting
* **Function Declarations** are hoisted **completely** (both name and body), so you can call them before they appear in the file.
* **Function Expressions** and **Arrow Functions** follow the hoisting rules of the variable (`var`, `let`, or `const`) they are assigned to.

```js
// Works! Function declaration is fully hoisted
sayHi(); // "Hi!"

function sayHi() {
  console.log("Hi!");
}

// Fails! 'const' is in TDZ
// sayBye(); // ReferenceError: Cannot access 'sayBye' before initialization
const sayBye = () => console.log("Bye!");

// Fails! 'var' is hoisted as undefined, not a function
// sayHello(); // TypeError: sayHello is not a function
var sayHello = function () {
  console.log("Hello!");
};
```

---

## 7. Scope & Closures (Quick Overview)

### 🔹 Scope
**Scope** determines where variables are accessible:
* **Global Scope:** Declared outside any function or block; accessible everywhere.
* **Function Scope:** Declared inside a function; accessible only inside that function.
* **Block Scope:** Declared with `let` or `const` inside `{ ... }` (e.g., `if`, `for`); accessible only inside that block.

### 🔹 Closures
A **closure** is created when an inner function remembers and accesses variables from its outer function's scope, even after the outer function has finished executing.

```js
function createCounter() {
  let count = 0; // Private variable

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

---

## 8. Best Practices Summary

1. **Default to `const`**, use `let` only when reassignment is needed, and avoid `var`.
2. **Always use `===` and `!==`** instead of `==` and `!=` to avoid unexpected type coercion.
3. **Declare variables and functions before using them** rather than relying on hoisting.
4. **Use `Array.isArray()`** to check for arrays, and check `value === null` explicitly since `typeof null` is `"object"`.
5. **Use `??` (nullish coalescing)** when `0` or `""` are valid values you want to keep.
