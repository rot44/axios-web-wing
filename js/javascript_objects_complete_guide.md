# 📦 JavaScript Objects: Complete Guide

An **object** is one of the most important data structures in JavaScript. While arrays are great for storing ordered lists of items, objects are used to store **structured, related data** using **key-value pairs**.

## 📌 What is an Object?

An **object** is a collection of properties, where each property has a **key** (name) and a **value**. Think of it like a contact card or a dictionary:

* **Key (Property Name):** Usually a string (e.g., `"name"`, `"age"`).

* **Value:** Can be any data type—a string, number, boolean, array, function, or even another object.

* **Unordered:** Unlike arrays, you access data by its **key**, not by a numeric index.

## 1. Create, Access, Modify, and Delete Properties

### 🔹 Creating an Object

The most common way to create an object is using **curly braces `{}`** (called an *object literal*).

```
// An empty object
const emptyObj = {};

// A user object with multiple properties
const user = {
  name: "Alice",
  age: 25,
  isStudent: true,
  skills: ["HTML", "CSS", "JavaScript"]
};

console.log(user);
// Output: { name: "Alice", age: 25, isStudent: true, skills: ["HTML", "CSS", "JavaScript"] }

```

### 🔹 Accessing Properties: Dot vs. Bracket Notation

There are two ways to read values from an object:

1. **Dot Notation (`object.key`)** — Cleanest and most commonly used.

2. **Bracket Notation (`object["key"]`)** — Required when the key has spaces, special characters, or is stored in a variable.

```
const car = {
  brand: "Toyota",
  model: "Corolla",
  "manufacture year": 2022
};

// Dot notation
console.log(car.brand); // "Toyota"
console.log(car.model); // "Corolla"

// Bracket notation (needed for keys with spaces)
console.log(car["manufacture year"]); // 2022

// Bracket notation with a dynamic variable
const keyToLookup = "brand";
console.log(car[keyToLookup]); // "Toyota"

// Accessing a property that doesn't exist
console.log(car.color); // undefined

```

### 🔹 Adding & Modifying Properties

You can update an existing property or add a brand-new one by assigning a value to it.

```
const user = {
  name: "Alice",
  age: 25
};

// Modify an existing property
user.age = 26;

// Add a new property
user.city = "New York";

console.log(user);
// Output: { name: "Alice", age: 26, city: "New York" }

```

> **💡 Note on `const` with Objects:**
> Just like arrays, declaring an object with `const` still allows you to **add, update, or delete** its properties. `const` only prevents reassigning the variable to a completely new object (e.g., `user = {}` will throw an error).

### 🔹 Deleting Properties

Use the `delete` operator to remove a property from an object.

```
const user = {
  name: "Alice",
  age: 26,
  city: "New York"
};

delete user.city;

console.log(user);
// Output: { name: "Alice", age: 26 }

```

## 2. Checking If a Property Exists

To check whether an object contains a specific key, use the `in` operator or `Object.hasOwn()`.

```
const book = {
  title: "JavaScript Basics",
  pages: 200
};

// Using the 'in' operator
console.log("title" in book);  // true
console.log("author" in book); // false

// Using Object.hasOwn() (modern & safe)
console.log(Object.hasOwn(book, "pages")); // true
console.log(Object.hasOwn(book, "price")); // false

```

## 3. Object Methods & the `this` Keyword

When a function is stored as a property inside an object, it is called a **method**. Inside a method, the **`this`** keyword refers to the object itself, allowing you to access its other properties.

```
const person = {
  firstName: "Sam",
  lastName: "Taylor",
  age: 30,

  // Method using shorthand syntax
  greet() {
    return `Hello, my name is ${this.firstName} ${this.lastName}!`;
  },

  haveBirthday() {
    this.age += 1;
  }
};

console.log(person.greet()); // "Hello, my name is Sam Taylor!"

person.haveBirthday();
console.log(person.age);     // 31

```

> **⚠️ Important Gotcha:**
> Avoid using **arrow functions** (`() => {}`) for object methods if you need to use `this`. Arrow functions do not have their own `this` binding, so `this.firstName` would evaluate to `undefined`.

## 4. Looping Through Objects

Unlike arrays, objects are not directly iterable with `for...of`. Instead, JavaScript provides `for...in` and built-in `Object` static methods.

### 🔹 `for...in` Loop

Loops over all keys in an object.

```
const scores = {
  math: 90,
  science: 85,
  english: 92
};

for (const subject in scores) {
  console.log(`${subject}: ${scores[subject]}`);
}
// Output:
// math: 90
// science: 85
// english: 92

```

### 🔹 `Object.keys()`, `Object.values()`, and `Object.entries()`

These built-in methods convert an object's data into **arrays**, making it easy to use array methods like `.forEach()`, `.map()`, or `.filter()`.

```
const product = {
  name: "Laptop",
  price: 1200,
  inStock: true
};

// Get an array of all keys
console.log(Object.keys(product));
// Output: ["name", "price", "inStock"]

// Get an array of all values
console.log(Object.values(product));
// Output: ["Laptop", 1200, true]

// Get an array of [key, value] pairs
console.log(Object.entries(product));
// Output: [["name", "Laptop"], ["price", 1200], ["inStock", true]]

```

## 5. Nested Objects & Arrays of Objects

### 🔹 Nested Objects

An object can contain other objects inside it. You can chain dot notation to access deeply nested values.

```
const student = {
  name: "Jordan",
  address: {
    city: "Chicago",
    zipCode: "60601"
  }
};

console.log(student.address.city);    // "Chicago"
console.log(student.address.zipCode); // "60601"

```

### 🔹 Optional Chaining (`?.`)

If you try to access a property on `undefined` (for example, a missing nested object), JavaScript throws an error. **Optional chaining (`?.`)** safely stops and returns `undefined` instead of crashing.

```
const student = {
  name: "Jordan"
  // Notice: no 'address' property
};

// console.log(student.address.city); // ❌ TypeError: Cannot read properties of undefined

// Safe access with optional chaining:
console.log(student.address?.city);   // undefined ✅

```

### 🔹 Arrays of Objects

In real-world applications (like APIs or databases), data is most commonly structured as an **array of objects**.

```
const users = [
  { id: 1, name: "Alice", active: true },
  { id: 2, name: "Bob", active: false },
  { id: 3, name: "Charlie", active: true }
];

// Accessing a specific user's name
console.log(users[0].name); // "Alice"

// Filtering active users
const activeUsers = users.filter((user) => user.active);
console.log(activeUsers);
// Output: [{ id: 1, name: "Alice", active: true }, { id: 3, name: "Charlie", active: true }]

```

## 6. Reference vs. Copying Objects

### 🔹 The Reference Pitfall

Objects are stored and copied **by reference**, not by value. Assigning an object to a new variable does **not** create a copy—both variables point to the exact same object in memory.

```
const original = { name: "Alex" };
const copy = original;

copy.name = "Sam";

console.log(original.name); // "Sam" (Original was also changed!)

```

### 🔹 Copying & Merging with `Object.assign()`

To create a shallow copy or merge multiple objects into one, use `Object.assign(target, source)`.

```
const defaults = { theme: "light", fontSize: 14 };
const userSettings = { theme: "dark" };

// Merge into a new empty object {}
const finalSettings = Object.assign({}, defaults, userSettings);

console.log(finalSettings); // { theme: "dark", fontSize: 14 }
console.log(defaults);      // { theme: "light", fontSize: 14 } (Unchanged!)

```

> **💡 Note:** `Object.assign()` creates a **shallow copy**. If an object contains nested objects, those nested objects are still shared by reference. For a true deep copy, you can use `structuredClone(obj)`.

## 7. Working with JSON

**JSON** (JavaScript Object Notation) is a lightweight text format used for sending and storing data. JavaScript provides two built-in methods to convert between objects and JSON strings.

* `JSON.stringify(obj)` — Converts a JavaScript object into a JSON string.

* `JSON.parse(jsonString)` — Converts a JSON string back into a JavaScript object.

```
const user = { name: "Alice", age: 25 };

// Object -> JSON string
const jsonString = JSON.stringify(user);
console.log(jsonString); // '{"name":"Alice","age":25}'

// JSON string -> Object
const parsedUser = JSON.parse(jsonString);
console.log(parsedUser.name); // "Alice"

```

## 📋 Quick Cheat Sheet

| Task | Syntax / Method | 
| ----- | ----- | 
| **Create object** | `const obj = { key: "value" }` | 
| **Access property** | `obj.key` or `obj["key"]` | 
| **Add / Update property** | `obj.newKey = "value"` | 
| **Delete property** | `delete obj.key` | 
| **Check if key exists** | `"key" in obj` or `Object.hasOwn(obj, "key")` | 
| **Get keys / values / entries** | `Object.keys(obj)`, `Object.values(obj)`, `Object.entries(obj)` | 
| **Safe nested access** | `obj.nested?.property` | 
| **Copy / Merge** | `Object.assign({}, obj1, obj2)` | 
| **Deep copy** | `structuredClone(obj)` | 
| **Convert to/from JSON** | `JSON.stringify(obj)` / `JSON.parse(str)` | 

## 🏋️ Practice Exercises

1. **Basics:** Create an object `movie` with properties `title`, `director`, and `year`. Update the `year`, add a `rating` property, and then delete `director`.

2. **Methods & `this`:** Create a `calculator` object with `a: 10`, `b: 5`, and two methods: `add()` and `multiply()`, which return the sum and product using `this`.

   1. **Looping:** Given `const prices = { apple: 2, banana: 1, orange: 3 }`, use `Object.values()` to calculate the total cost of all fruits.

3. **Arrays of Objects:** Create an array of 3 `product` objects (each with `name` and `price`). Use `.filter()` to find all products priced above `20`.

4. **JSON:** Convert your `movie` object from Exercise 1 into a JSON string using `JSON.stringify()`, and then parse it back into an object using `JSON.parse()`.