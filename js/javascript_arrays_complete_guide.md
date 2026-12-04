# 🧰 JavaScript Arrays: Complete Guide

An **array** is one of the most fundamental and frequently used data structures in JavaScript. Whether you are storing a list of users, shopping cart items, or scores, arrays help you organize and manipulate collections of data efficiently.

---

## 📌 What is an Array?

An **array** is an ordered list of values. Think of it like a numbered row of lockers—each locker holds an item, and each locker has a specific number (called an **index**) so you can find it easily.

* **Zero-based indexing:** Counting starts at `0`, not `1`.
* **Dynamic & Flexible:** JavaScript arrays can hold any data type (numbers, strings, booleans, objects, or even other arrays) and can grow or shrink in size at any time.

---

## 1. Create, Access, and Modify Arrays

### 🔹 Creating Arrays

The most common way to create an array is using **square brackets `[]`** (called an *array literal*).

```js
// An empty array
const emptyList = [];

// An array of strings
const fruits = ["Apple", "Banana", "Mango"];

// An array of numbers
const scores = [95, 82, 74, 100];

// Mixed data types (possible, though keeping types consistent is good practice)
const mixed = ["Alice", 25, true, null];
```

### 🔹 Checking if a Value is an Array

In JavaScript, `typeof []` returns `"object"`. To reliably check if a variable is an array, use `Array.isArray()`.

```js
const fruits = ["Apple", "Banana"];

console.log(typeof fruits);        // "object"
console.log(Array.isArray(fruits)); // true
console.log(Array.isArray("Hello")); // false
```

### 🔹 Accessing Elements

Use the index inside square brackets `[]` to access a specific item. You can also use `.at()` for negative indexing (counting from the end).

```js
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]); // "Apple" (First item)
console.log(fruits[1]); // "Banana" (Second item)
console.log(fruits[2]); // "Mango" (Third item)
console.log(fruits[5]); // undefined (Index doesn't exist)

// Getting the total number of items
console.log(fruits.length); // 3

// Accessing the last item
console.log(fruits[fruits.length - 1]); // "Mango"
console.log(fruits.at(-1));             // "Mango" (Modern shorthand)
```

### 🔹 Modifying Elements

You can overwrite an existing item by assigning a new value to its index.

```js
const fruits = ["Apple", "Banana", "Mango"];

fruits[1] = "Blueberry";
console.log(fruits); // ["Apple", "Blueberry", "Mango"]
```

> **💡 Note on `const` with Arrays:**
> Even if an array is declared with `const`, you **can** still modify its contents (add, remove, or update items). `const` only prevents you from reassigning the variable to a completely new array (e.g., `fruits = ["Pear"]` will throw an error).

---

## 2. Looping Through Arrays

There are several ways to visit each item in an array.

### 🔹 Standard `for` Loop
Best when you need full control over the index.

```js
const colors = ["Red", "Green", "Blue"];

for (let i = 0; i < colors.length; i++) {
  console.log(i, colors[i]);
}
// Output:
// 0 "Red"
// 1 "Green"
// 2 "Blue"
```

### 🔹 `for...of` Loop
Cleaner and easier to read when you only need the values.

```js
const colors = ["Red", "Green", "Blue"];

for (const color of colors) {
  console.log(color);
}
// Output:
// "Red"
// "Green"
// "Blue"
```

### 🔹 `forEach()` Method
Runs a provided function once for each array element. Note that `forEach()` does **not** return a new array.

```js
const colors = ["Red", "Green", "Blue"];

colors.forEach((color, index) => {
  console.log(`${index}: ${color}`);
});
// Output:
// "0: Red"
// "1: Green"
// "2: Blue"
```

---

## 3. Essential Array Methods

Array methods are built-in functions that make working with arrays easier. Always pay attention to whether a method **mutates** (changes) the original array or returns a **new** array.

### 🔹 Adding & Removing from the Ends: `push`, `pop`, `unshift`, `shift`

| Method | Action | End of Array | Mutates Original? |
| :--- | :--- | :--- | :--- |
| `push()` | Adds item(s) | **End** | Yes |
| `pop()` | Removes 1 item | **End** | Yes |
| `unshift()` | Adds item(s) | **Beginning** | Yes |
| `shift()` | Removes 1 item | **Beginning** | Yes |

```js
const animals = ["Dog", "Cat"];

// push: Add to the end
animals.push("Rabbit");
console.log(animals); // ["Dog", "Cat", "Rabbit"]

// pop: Remove from the end (and returns the removed item)
const removedLast = animals.pop();
console.log(removedLast); // "Rabbit"
console.log(animals);     // ["Dog", "Cat"]

// unshift: Add to the beginning
animals.unshift("Hamster");
console.log(animals); // ["Hamster", "Dog", "Cat"]

// shift: Remove from the beginning (and returns the removed item)
const removedFirst = animals.shift();
console.log(removedFirst); // "Hamster"
console.log(animals);      // ["Dog", "Cat"]
```

### 🔹 Searching Simple Values: `includes`, `indexOf`, `lastIndexOf`

These methods help you quickly check if a value exists in an array.

```js
const items = ["Pen", "Book", "Pen", "Eraser"];

// includes: Returns true or false
console.log(items.includes("Book"));   // true
console.log(items.includes("Pencil")); // false

// indexOf: Returns the first index where the item is found, or -1 if not found
console.log(items.indexOf("Pen"));     // 0
console.log(items.indexOf("Pencil"));  // -1

// lastIndexOf: Returns the last index where the item is found
console.log(items.lastIndexOf("Pen")); // 2
```

### 🔹 Copying vs. Editing Parts of an Array: `slice` vs. `splice`

#### `slice(startIndex, endIndex)` — **Non-Mutating (Safe Copy)**
Extracts a portion of an array and returns a **new** array. The `endIndex` is **not included**.

```js
const colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

const middleColors = colors.slice(1, 4);
console.log(middleColors); // ["Green", "Blue", "Yellow"]
console.log(colors);       // ["Red", "Green", "Blue", "Yellow", "Purple"] (Unchanged!)
```

#### `splice(startIndex, deleteCount, item1, item2, ...)` — **Mutating**
Changes the original array by removing, replacing, or adding elements in place.

```js
const colors = ["Red", "Green", "Blue", "Yellow"];

// Remove 1 item at index 2 ("Blue") and insert "Orange" and "Pink"
colors.splice(2, 1, "Orange", "Pink");
console.log(colors); // ["Red", "Green", "Orange", "Pink", "Yellow"]

// Remove 2 items starting at index 0
colors.splice(0, 2);
console.log(colors); // ["Orange", "Pink", "Yellow"]
```

### 🔹 Combining & Converting: `concat`, `join`, `flat`

#### `concat()` — **Non-Mutating**
Merges two or more arrays into a new array.

```js
const a = [1, 2];
const b = [3, 4];

const combined = a.concat(b);
console.log(combined); // [1, 2, 3, 4]
```

#### `join(separator)` — **Non-Mutating**
Converts all elements of an array into a single string, separated by the specified separator.

```js
const words = ["JavaScript", "is", "awesome"];

console.log(words.join(" ")); // "JavaScript is awesome"
console.log(words.join("-")); // "JavaScript-is-awesome"
```

#### `flat(depth)` — **Non-Mutating**
Flattens nested arrays into a single-level array.

```js
const nested = [1, [2, 3], [4, [5]]];

console.log(nested.flat());  // [1, 2, 3, 4, [5]] (Default depth is 1)
console.log(nested.flat(2)); // [1, 2, 3, 4, 5]
```

### 🔹 Reordering: `reverse` and `sort`

#### `reverse()` — **Mutating**
Reverses the order of elements in the array in place.

```js
const letters = ["a", "b", "c"];
letters.reverse();
console.log(letters); // ["c", "b", "a"]
```

#### `sort()` — **Mutating**
Sorts the elements of an array.

> **⚠️ Important Gotcha:**
> By default, `.sort()` converts elements to **strings** and sorts them alphabetically. This causes unexpected results when sorting numbers!

```js
// Strings work as expected:
const names = ["Charlie", "Alice", "Bob"];
names.sort();
console.log(names); // ["Alice", "Bob", "Charlie"]

// Numbers (THE WRONG WAY):
const nums = [10, 2, 30, 5];
nums.sort();
console.log(nums); // [10, 2, 30, 5] ❌ ("10" comes before "2" alphabetically)

// Numbers (THE RIGHT WAY - using a compare function):
nums.sort((a, b) => a - b); // Ascending
console.log(nums); // [2, 5, 10, 30] ✅

nums.sort((a, b) => b - a); // Descending
console.log(nums); // [30, 10, 5, 2] ✅
```

---

## 4. Higher-Order Array Methods

These methods take a **callback function** as an argument and run it on every item in the array. They are **non-mutating** (they leave the original array untouched) and are widely used in modern JavaScript.

### 🔹 `map()` — Transform Every Item
Creates a **new array** of the exact same length by applying a function to every element.

```js
const numbers = [1, 2, 3, 4];

const doubled = numbers.map((num) => num * 2);

console.log(doubled); // [2, 4, 6, 8]
console.log(numbers); // [1, 2, 3, 4] (Original untouched)
```

### 🔹 `filter()` — Keep Only Matching Items
Creates a **new array** containing only the elements that pass a true/false condition.

```js
const ages = [12, 18, 25, 15, 30];

const adults = ages.filter((age) => age >= 18);

console.log(adults); // [18, 25, 30]
```

### 🔹 `reduce()` — Boil Down to a Single Value
Executes a reducer function on each element to accumulate them into **one single output** (like a sum, average, or object).

* `acc` (accumulator): The running total.
* `curr` (currentValue): The current item being processed.
* `0`: The initial starting value of the accumulator.

```js
const prices = [10, 20, 30, 40];

const total = prices.reduce((acc, curr) => acc + curr, 0);

console.log(total); // 100
```

### 🔹 `find()` — Get the First Match
Returns the **first element** that satisfies the condition. If nothing matches, it returns `undefined`.

```js
const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sam" },
  { id: 3, name: "Jordan" }
];

const foundUser = users.find((user) => user.id === 2);

console.log(foundUser); // { id: 2, name: "Sam" }
```

### 🔹 `some()` — Does *At Least One* Pass?
Returns `true` if **at least one** element passes the test; otherwise `false`.

```js
const scores = [45, 50, 88, 60];

const hasHighScore = scores.some((score) => score >= 80);
console.log(hasHighScore); // true (because 88 >= 80)
```

### 🔹 `every()` — Do *All* of Them Pass?
Returns `true` only if **every single** element passes the test; otherwise `false`.

```js
const scores = [75, 80, 88, 92];

const allPassed = scores.every((score) => score >= 70);
console.log(allPassed); // true

const allAced = scores.every((score) => score >= 90);
console.log(allAced); // false
```

---

## 5. Nested (2D) Arrays

An array can contain other arrays. This is useful for representing grids, tables, or matrices.

```js
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// Accessing Row 1, Column 2 (0-indexed)
console.log(matrix[1][2]); // 6
```

---

## 📋 Quick Cheat Sheet

| Category | Methods | Mutates Original? |
| :--- | :--- | :--- |
| **Add / Remove** | `push`, `pop`, `shift`, `unshift`, `splice` | ✅ Yes |
| **Reorder** | `reverse`, `sort` | ✅ Yes |
| **Copy / Extract / Combine** | `slice`, `concat`, `join`, `flat` | ❌ No |
| **Search / Check** | `includes`, `indexOf`, `lastIndexOf`, `find`, `some`, `every` | ❌ No |
| **Transform / Filter** | `map`, `filter`, `reduce` | ❌ No |
| **Iterate** | `for`, `for...of`, `forEach` | ❌ No |

---

## 🏋️ Practice Exercises

1. **Basics & Ends:** Create an array `tasks = ["Wake up", "Code"]`. Add `"Sleep"` to the end, add `"Brush teeth"` to the beginning, and then remove the last item.
2. **Search & Join:** Given `const tags = ["js", "arrays", "web"]`, check if `"arrays"` is included, then join all elements into a single string separated by `", "`.
3. **Slice vs. Splice:** Given `const nums = [10, 20, 30, 40, 50]`, use `slice` to get `[20, 30, 40]`. Then use `splice` to replace `30` with `99`.
4. **Map & Filter:** Given `const prices = [5, 15, 25, 35]`, use `filter` to get prices over `10`, and then use `map` to apply a 10% discount (`price * 0.9`) to them.
5. **Reduce:** Find the total sum of `[100, 250, 50, 75]` using `reduce`.