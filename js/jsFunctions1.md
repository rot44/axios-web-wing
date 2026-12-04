# JavaScript Functions, Loops & Promises: The Complete Deep-Dive Guide

Welcome! This guide is designed for both **learning deeply** and **teaching juniors** in a clear, step-by-step way. Every concept includes a simple mental model, **multiple code examples**, and the **exact output** so you can trace how JavaScript thinks under the hood.

---

## PART 1: Foundations & Hoisting

### 1. What is a Function?

**Mental Model:** Think of a function like a **coffee machine**.
* You put in **inputs** (coffee beans + water).
* The machine runs a **hidden set of instructions** (grinds, heats, brews).
* It gives you back an **output** (a cup of coffee).

A function is a reusable block of code designed to perform one specific task.

#### Example 1: Basic Function
```js
// 1. Defining (creating) the function
function greet() {
  console.log("Hello! Welcome to JavaScript.");
}

// 2. Calling (invoking) the function
greet();
greet();
```
**Output:**
```text
Hello! Welcome to JavaScript.
Hello! Welcome to JavaScript.
```

#### Example 2: Reusable Logic
```js
function printReceipt(item, price) {
  console.log(`Item: ${item} | Price: ₹${price}`);
}

printReceipt("Coffee", 120);
printReceipt("Sandwich", 180);
```
**Output:**
```text
Item: Coffee | Price: ₹120
Item: Sandwich | Price: ₹180
```

---

### 2. Parameters vs. Arguments

* **Parameters** = The **placeholders** (empty boxes) listed when you *define* the function.
* **Arguments** = The **actual values** you pass into those boxes when you *call* the function.

#### Example 1: Normal, Missing, and Extra Arguments
```js
// 'name' and 'role' are PARAMETERS
function createProfile(name, role) {
  console.log(`Name: ${name}, Role: ${role}`);
}

// 1. Normal call ("Aarav" and "Developer" are ARGUMENTS)
createProfile("Aarav", "Developer");

// 2. Missing argument -> JavaScript fills it with 'undefined'
createProfile("Maya");

// 3. Extra argument -> JavaScript quietly ignores it
createProfile("Kabir", "Designer", "Extra Value");
```
**Output:**
```text
Name: Aarav, Role: Developer
Name: Maya, Role: undefined
Name: Kabir, Role: Designer
```

---

### 3. `return` vs. `console.log()`

This is the **#1 concept** beginners mix up:
* `console.log()` only **prints** text to the screen for humans. Your code *cannot* save or reuse that value.
* `return` **hands a value back** to your code so you can store it in a variable or pass it to another function.
* **Early Exit Rule:** As soon as JavaScript hits `return`, the function **stops immediately**.

#### Example 1: Comparing `console.log` and `return`
```js
function logAdd(a, b) {
  console.log(a + b); // Only prints, returns undefined
}

function returnAdd(a, b) {
  return a + b;       // Hands the value back
  console.log("I will never run!"); // Unreachable code
}

const x = logAdd(5, 3);
const y = returnAdd(5, 3);

console.log("x is:", x);
console.log("y is:", y);
console.log("y * 2 is:", y * 2);
```
**Output:**
```text
8
x is: undefined
y is: 8
y * 2 is: 16
```

#### Example 2: Early Return Pattern (Cleaner Code)
```js
function checkTicket(age) {
  if (age < 5) return "Free Entry";
  if (age < 18) return "Child Ticket: ₹100";
  return "Adult Ticket: ₹250";
}

console.log(checkTicket(4));
console.log(checkTicket(14));
console.log(checkTicket(25));
```
**Output:**
```text
Free Entry
Child Ticket: ₹100
Adult Ticket: ₹250
```

---

### 4. Deep Dive: Function Declarations, Expressions & Hoisting

Before JavaScript runs your code line by line, it does a quick **Memory Creation Phase** (scanning the file). **Hoisting** is the behavior where declarations are registered in memory *before* the code actually executes.

#### A. Function Declarations (Fully Hoisted)
JavaScript stores the **entire function body** in memory during the Creation Phase. That means you can call it *before* it appears in your file!

```js
// Calling BEFORE defining -> WORKS!
console.log(square(4));

function square(n) {
  return n * n;
}
```
**Output:**
```text
16
```

#### B. Function Expressions with `let` / `const` (NOT Usable Before Initialization)
Variables declared with `let` and `const` are hoisted into a **Temporal Dead Zone (TDZ)**—they exist, but JavaScript refuses to let you touch them until the line where they are defined runs.

```js
// console.log(cube(3)); // ReferenceError: Cannot access 'cube' before initialization

const cube = function (n) {
  return n * n * n;
};

console.log(cube(3)); // Works here!
```
**Output:**
```text
27
```

#### C. Function Expressions with `var` (Hoisted as `undefined`)
If you use `var`, JavaScript hoists the variable name and sets it to `undefined`. Calling `undefined()` causes a `TypeError`!

```js
console.log(sayHi); // undefined
// sayHi();         // TypeError: sayHi is not a function

var sayHi = function () {
  console.log("Hi!");
};

sayHi(); // Works here!
```
**Output:**
```text
undefined
Hi!
```

#### Hoisting Cheat Sheet
| Type | Hoisted? | Can call before definition? | Error if called early |
| :--- | :--- | :--- | :--- |
| `function foo() {}` | Yes (Full body) | **Yes** | None |
| `const foo = function() {}` | Yes (in TDZ) | **No** | `ReferenceError` |
| `const foo = () => {}` | Yes (in TDZ) | **No** | `ReferenceError` |
| `var foo = function() {}` | Yes (as `undefined`) | **No** | `TypeError` |

---

## PART 2: Modern Syntax & Parameters

### 5. Arrow Functions (`=>`)

Introduced in ES6, arrow functions give you a shorter syntax.

```js
// 1. Standard arrow function (with curly braces -> MUST use 'return')
const add = (a, b) => {
  return a + b;
};

// 2. Implicit return (1 line -> no {} and no 'return' needed)
const multiply = (a, b) => a * b;

// 3. Single parameter (parentheses optional)
const double = n => n * 2;

// 4. No parameters (empty parentheses required)
const getPi = () => 3.14;

// 5. Returning an object literal (wrap in parentheses!)
const makeUser = (name, age) => ({ name: name, age: age });

console.log(add(2, 3));
console.log(multiply(4, 5));
console.log(double(7));
console.log(getPi());
console.log(makeUser("Riya", 21));
```
**Output:**
```text
5
20
14
3.14
{ name: 'Riya', age: 21 }
```

---

### 6. Default Parameters & Rest Parameters (`...`)

#### Default Parameters
Used when an argument is **missing** or **`undefined`**.
```js
function greetUser(name = "Guest", role = "Member") {
  return `Welcome ${name} (${role})`;
}

console.log(greetUser("Aarav", "Admin"));
console.log(greetUser("Aarav"));
console.log(greetUser(undefined, "VIP"));
console.log(greetUser(null, "VIP")); // null does NOT trigger default!
```
**Output:**
```text
Welcome Aarav (Admin)
Welcome Aarav (Member)
Welcome Guest (VIP)
Welcome null (VIP)
```

#### Rest Parameters (`...`)
Collects any number of remaining arguments into a **real array**. It must always be the **last** parameter.
```js
function calculateBill(customerName, ...prices) {
  let total = 0;
  for (const price of prices) {
    total += price;
  }
  return `${customerName}'s total bill is ₹${total}`;
}

console.log(calculateBill("Maya", 100, 250, 50));
console.log(calculateBill("Sam", 500));
```
**Output:**
```text
Maya's total bill is ₹400
Sam's total bill is ₹500
```

---

## PART 3: All Types of Loops in JavaScript (Deep Dive)

Before mastering array methods, juniors must know **all the ways to loop** in JavaScript and when to use each one.

### 7. Classic Loops: `for`, `while`, `do...while`

#### A. The `for` Loop (When you know the exact count)
```js
for (let i = 1; i <= 3; i++) {
  console.log("Count:", i);
}
```
**Output:**
```text
Count: 1
Count: 2
Count: 3
```

#### B. The `while` Loop (When you loop *until* a condition becomes false)
Checks the condition **first**, then runs the body.
```js
let battery = 3;
while (battery > 0) {
  console.log(`Battery at ${battery}%`);
  battery--;
}
console.log("Phone died!");
```
**Output:**
```text
Battery at 3%
Battery at 2%
Battery at 1%
Phone died!
```

#### C. The `do...while` Loop (Runs at least ONCE!)
Runs the body **first**, then checks the condition.
```js
let tries = 5;
do {
  console.log("This runs at least once, even though tries is 5!");
} while (tries < 3);
```
**Output:**
```text
This runs at least once, even though tries is 5!
```

#### `break` and `continue`
* `break` = **Stop** the entire loop immediately.
* `continue` = **Skip** the current turn and jump to the next one.

```js
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue; // Skip 2
  if (i === 4) break;    // Stop completely at 4
  console.log(i);
}
```
**Output:**
```text
1
3
```

---

### 8. Modern Loops: `for...of` vs. `for...in`

Juniors constantly confuse these two! Remember this simple rule:
* **`for...of`** = Loops over **VALUES** (best for **Arrays** and **Strings**).
* **`for...in`** = Loops over **KEYS / PROPERTY NAMES** (best for **Objects**).

#### A. `for...of` (Arrays & Strings)
```js
const fruits = ["Apple", "Banana", "Mango"];

for (const fruit of fruits) {
  console.log("Fruit:", fruit);
}

// Works on strings too!
for (const letter of "JS") {
  console.log("Letter:", letter);
}
```
**Output:**
```text
Fruit: Apple
Fruit: Banana
Fruit: Mango
Letter: J
Letter: S
```

#### B. `for...in` (Objects)
```js
const student = {
  name: "Aarav",
  age: 20,
  course: "JavaScript"
};

for (const key in student) {
  console.log(`${key} => ${student[key]}`);
}
```
**Output:**
```text
name => Aarav
age => 20
course => JavaScript
```
> **Warning:** Never use `for...in` on arrays—it loops over string indexes (`"0"`, `"1"`) and can accidentally pick up extra properties. Always use `for...of` or array methods for arrays!

---

### 9. Complete Loop Comparison Table

| Loop Type | Best Used For | Gives You | Supports `break` / `continue`? |
| :--- | :--- | :--- | :--- |
| `for` | Exact number of steps / custom index jumps | Index (`i`) | **Yes** |
| `while` | Looping until a condition changes | Manual control | **Yes** |
| `do...while` | Must run at least once | Manual control | **Yes** |
| `for...of` | Arrays, Strings, Maps, Sets | **Values** | **Yes** |
| `for...in` | Plain Objects `{}` | **Keys** | **Yes** |
| `.forEach()` | Running a function on every array item | `(value, index, array)` | **No!** (Cannot `break`) |

---

## PART 4: Scope, Closures & Deep Dive into IIFEs

### 10. Scope & Closures

* **Scope** is where a variable is visible (Global, Function, Block `{ }`).
* **Closure:** Imagine a function carrying a **backpack**. When an inner function is created, it packs all outer variables it uses into its backpack. Even after the outer function finishes, the inner function **still remembers** those variables!

#### Example 1: Private Bank Account (Closure)
```js
function createAccount(initialBalance) {
  let balance = initialBalance; // Private! Hidden inside the closure

  return {
    deposit(amount) {
      balance += amount;
      console.log(`Deposited ₹${amount}. Balance: ₹${balance}`);
    },
    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient funds!");
        return;
      }
      balance -= amount;
      console.log(`Withdrew ₹${amount}. Balance: ₹${balance}`);
    }
  };
}

const myAcc = createAccount(500);
myAcc.deposit(200);
myAcc.withdraw(100);
console.log("Direct access:", myAcc.balance); // undefined (Protected!)
```
**Output:**
```text
Deposited ₹200. Balance: ₹700
Withdrew ₹100. Balance: ₹600
Direct access: undefined
```

---

### 11. Deep Dive: IIFE (Immediately Invoked Function Expression)

Pronounced **"iffy"**, an IIFE is a function that is **defined and executed immediately** in one single step.

**Why do we wrap it in parentheses `(function() { ... })()`?**
Because if a line starts with `function`, JavaScript expects a normal named declaration. Wrapping it in `(...)` turns it into an *expression*, and the final `()` calls it immediately!

#### Example 1: Classic IIFE & Arrow IIFE
```js
// Classic IIFE
(function () {
  console.log("Classic IIFE ran immediately!");
})();

// Arrow IIFE
(() => {
  console.log("Arrow IIFE ran immediately!");
})();
```
**Output:**
```text
Classic IIFE ran immediately!
Arrow IIFE ran immediately!
```

#### Example 2: Passing Arguments & Returning Values from an IIFE
```js
const greeting = (function (name) {
  const prefix = "Welcome"; // Private variable, won't leak to global scope!
  return `${prefix}, ${name}!`;
})("Riya");

console.log(greeting);
// console.log(prefix); // ReferenceError: prefix is not defined
```
**Output:**
```text
Welcome, Riya!
```

#### Example 3: Real-World Use Case (Avoiding Global Scope Pollution)
Before ES6 modules existed, developers used IIFEs to keep helper variables private so two scripts wouldn't accidentally overwrite each other's variables.
```js
const counterModule = (function () {
  let count = 0; // Private!

  return {
    increment: () => ++count,
    reset: () => (count = 0)
  };
})();

console.log(counterModule.increment());
console.log(counterModule.increment());
console.log(counterModule.reset());
```
**Output:**
```text
1
2
0
```
> **Semicolon Gotcha:** If you write two IIFEs back-to-back, **always** put a semicolon `;` after the first one, otherwise JavaScript thinks you are trying to call the result of the first IIFE as a function!

---

## PART 5: Higher-Order Functions & Callbacks (Deep Dive)

### 12. Higher-Order Functions (HOFs)

In JavaScript, functions are **First-Class Citizens**—they can be stored in variables, passed as arguments, and returned from other functions.

A **Higher-Order Function** is a function that does at least one of these:
1. **Takes** one or more functions as arguments.
2. **Returns** a new function.

#### Example 1: HOF that Takes a Function (Reusable Action Runner)
```js
function repeatAction(times, action) {
  for (let i = 1; i <= times; i++) {
    action(i);
  }
}

repeatAction(3, num => console.log(`Step ${num} complete!`));
```
**Output:**
```text
Step 1 complete!
Step 2 complete!
Step 3 complete!
```

#### Example 2: HOF that Returns a Function (Function Factory)
```js
function createDiscount(percent) {
  return function (price) {
    const saved = (price * percent) / 100;
    return price - saved;
  };
}

const tenPercentOff = createDiscount(10);
const fiftyPercentOff = createDiscount(50);

console.log("10% off ₹1000:", tenPercentOff(1000));
console.log("50% off ₹1000:", fiftyPercentOff(1000));
```
**Output:**
```text
10% off ₹1000: 900
50% off ₹1000: 500
```

#### Example 3: Under the Hood — Building Your Own `.filter()`!
Showing juniors how to build a mini `.filter()` makes HOFs click instantly:
```js
function myFilter(array, testFunction) {
  const result = [];
  for (const item of array) {
    if (testFunction(item)) {
      result.push(item);
    }
  }
  return result;
}

const nums = [10, 25, 30, 5, 40];
const bigNums = myFilter(nums, n => n >= 25);
console.log(bigNums);
```
**Output:**
```text
[ 25, 30, 40 ]
```

---

### 13. Deep Dive: Callback Functions & Callback Hell

A **Callback** is a function passed into another function to be executed later.

#### A. Synchronous Callback (Runs immediately, in order)
```js
function calculate(a, b, operationCallback) {
  return operationCallback(a, b);
}

const add = (x, y) => x + y;
const subtract = (x, y) => x - y;

console.log("Add:", calculate(10, 4, add));
console.log("Subtract:", calculate(10, 4, subtract));
```
**Output:**
```text
Add: 14
Subtract: 6
```

#### B. Asynchronous Callback (Runs later, when a task finishes)
```js
console.log("1. Ordering pizza...");

setTimeout(() => {
  console.log("2. Pizza arrived! (Callback ran after 1 second)");
}, 1000);

console.log("3. Watching TV while waiting...");
```
**Output:**
```text
1. Ordering pizza...
3. Watching TV while waiting...
2. Pizza arrived! (Callback ran after 1 second)
```

#### C. The Problem: "Callback Hell" (Pyramid of Doom)
What happens when Step 2 depends on Step 1, Step 3 depends on Step 2, and Step 4 depends on Step 3? You get deeply nested callbacks that are hard to read and debug!

```js
setTimeout(() => {
  console.log("Step 1: Logged in user");
  setTimeout(() => {
    console.log("Step 2: Fetched user profile");
    setTimeout(() => {
      console.log("Step 3: Loaded user's posts");
      setTimeout(() => {
        console.log("Step 4: Displayed comments");
      }, 500);
    }, 500);
  }, 500);
}, 500);
```
**Output:**
```text
Step 1: Logged in user
Step 2: Fetched user profile
Step 3: Loaded user's posts
Step 4: Displayed comments
```
*Notice the ugly triangle shape? That's **Callback Hell**—and it is the exact reason **Promises** were invented (covered in Part 7)!*

---

## PART 6: Mastering Array Methods (Deep Dive)

All of these array methods are **Higher-Order Functions** that accept a **callback**.
Most of them automatically pass **3 arguments** to your callback: `(element, index, fullArray)`.

### 14. `.forEach()` — Do something for every item
* **Purpose:** Run a side effect (like logging) for each item.
* **Returns:** Always `undefined` (does **not** create a new array).
* **Limitation:** You **cannot** use `break` or `continue`.

```js
const students = ["Aarav", "Maya", "Kabir"];

students.forEach((name, index) => {
  console.log(`Roll #${index + 1}: ${name}`);
});
```
**Output:**
```text
Roll #1: Aarav
Roll #2: Maya
Roll #3: Kabir
```

---

### 15. `.map()` — Transform every item into something new
* **Purpose:** Take an array of length $N$ and return a **brand-new array** of length $N$ where every item has been transformed.
* **Does NOT change** the original array.

#### Example 1: Transforming Numbers
```js
const prices = [100, 200, 300];
const withTax = prices.map(price => price * 1.1);

console.log("Original:", prices);
console.log("With 10% Tax:", withTax);
```
**Output:**
```text
Original: [ 100, 200, 300 ]
With 10% Tax: [ 110, 220, 330 ]
```

#### Example 2: Extracting Data from Objects (Very Common in React!)
```js
const users = [
  { id: 1, name: "Asha", age: 22 },
  { id: 2, name: "Rohan", age: 25 }
];

const namesOnly = users.map(user => user.name);
console.log(namesOnly);
```
**Output:**
```text
[ 'Asha', 'Rohan' ]
```

---

### 16. `.filter()` — Keep only items that pass a test
* **Purpose:** Your callback must return `true` (keep it) or `false` (drop it).
* **Returns:** A **new array** (can be smaller or even empty `[]`).

#### Example 1: Filtering Numbers
```js
const scores = [35, 82, 48, 95, 60];
const passed = scores.filter(score => score >= 50);

console.log("Passed scores:", passed);
```
**Output:**
```text
Passed scores: [ 82, 95, 60 ]
```

#### Example 2: Filtering Objects
```js
const products = [
  { name: "Laptop", inStock: true },
  { name: "Mouse", inStock: false },
  { name: "Keyboard", inStock: true }
];

const available = products.filter(item => item.inStock);
console.log(available);
```
**Output:**
```text
[ { name: 'Laptop', inStock: true }, { name: 'Keyboard', inStock: true } ]
```

---

### 17. `.find()`, `.some()`, and `.every()`

* **`.find()`**: Returns the **first** item that matches (or `undefined`).
* **`.some()`**: Returns `true` if **at least one** item matches.
* **`.every()`**: Returns `true` if **all** items match.

```js
const ages = [16, 21, 19, 25];

console.log("First adult:", ages.find(age => age >= 18));
console.log("Any teenager?:", ages.some(age => age < 18));
console.log("All adults?:", ages.every(age => age >= 18));
```
**Output:**
```text
First adult: 21
Any teenager?: true
All adults?: false
```

---

### 18. `.reduce()` — Boil an array down to ONE single value

`.reduce((accumulator, currentItem) => ..., initialValue)`
* **`accumulator` (acc):** The running total/result carried over from the previous step.
* **`currentItem`:** The item currently being processed.
* **`initialValue`:** Where the accumulator starts (e.g., `0` for sums, `{}` for objects).

#### Example 1: Shopping Cart Total
```js
const cart = [
  { item: "Book", price: 300 },
  { item: "Pen", price: 50 },
  { item: "Bag", price: 1200 }
];

const totalCost = cart.reduce((acc, product) => {
  return acc + product.price;
}, 0); // Starts at 0

console.log("Total Cart Cost: ₹" + totalCost);
```
**Output:**
```text
Total Cart Cost: ₹1550
```

#### Example 2: Counting Occurrences (Building an Object)
```js
const votes = ["JS", "Python", "JS", "JS", "Python", "C++"];

const tally = votes.reduce((acc, lang) => {
  acc[lang] = (acc[lang] || 0) + 1;
  return acc;
}, {}); // Starts with an empty object {}

console.log(tally);
```
**Output:**
```text
{ JS: 3, Python: 2, 'C++': 1 }
```

---

### 19. Method Chaining (Combining Everything!)

Because `.filter()` and `.map()` return new arrays, you can chain them together cleanly!

```js
const orders = [
  { item: "Shirt", price: 800, delivered: true },
  { item: "Shoes", price: 2000, delivered: false },
  { item: "Watch", price: 1500, delivered: true }
];

// Goal: Total revenue of DELIVERED items after a ₹100 delivery fee each
const deliveredRevenue = orders
  .filter(order => order.delivered)         // Keep delivered
  .map(order => order.price + 100)          // Add ₹100 fee
  .reduce((sum, price) => sum + price, 0);  // Sum them up

console.log("Delivered Revenue: ₹" + deliveredRevenue);
```
**Output:**
```text
Delivered Revenue: ₹2500
```

---

## PART 7: Deep Dive into Promises

### 20. What is a Promise?

**Mental Model:** Imagine ordering food at a busy café. They don't hand you the burger right away—they hand you a **buzzer (a Promise)**.
A Promise is always in one of **3 States**:
1. **Pending:** Still cooking (waiting for the result).
2. **Fulfilled (Resolved):** Food is ready! (`resolve(value)` was called).
3. **Rejected:** Kitchen ran out of ingredients! (`reject(error)` was called).

Once a Promise is Fulfilled or Rejected, it is **settled** and can never change state again.

---

### 21. Creating & Consuming a Promise (`.then()`, `.catch()`, `.finally()`)

* **`.then()`** runs when the Promise **succeeds** (`resolve`).
* **`.catch()`** runs when the Promise **fails** (`reject`).
* **`.finally()`** runs **no matter what** (success or failure)—great for hiding loading spinners!

```js
function orderCoffee(isMachineWorking) {
  return new Promise((resolve, reject) => {
    console.log("Brewing coffee...");

    setTimeout(() => {
      if (isMachineWorking) {
        resolve("Here is your hot Espresso!");
      } else {
        reject("Sorry, the coffee machine is broken.");
      }
    }, 1000);
  });
}

// Consuming the Promise
orderCoffee(true)
  .then(message => {
    console.log("SUCCESS:", message);
  })
  .catch(error => {
    console.log("ERROR:", error);
  })
  .finally(() => {
    console.log("FINALLY: Thank you for visiting!");
  });
```
**Output (after 1 second):**
```text
Brewing coffee...
SUCCESS: Here is your hot Espresso!
FINALLY: Thank you for visiting!
```

---

### 22. Promise Chaining (Fixing Callback Hell!)

Remember the ugly nested **Callback Hell** from Section 13? Look how flat and clean it becomes when each `.then()` returns the next Promise:

```js
function step(message) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(message);
      resolve();
    }, 500);
  });
}

step("Step 1: Logged in user")
  .then(() => step("Step 2: Fetched user profile"))
  .then(() => step("Step 3: Loaded user's posts"))
  .then(() => step("Step 4: Displayed comments"))
  .catch(err => console.log("Something failed:", err));
```
**Output:**
```text
Step 1: Logged in user
Step 2: Fetched user profile
Step 3: Loaded user's posts
Step 4: Displayed comments
```

---

### 23. Promise Combinators (`Promise.all`, `Promise.race`, `Promise.allSettled`)

When you have **multiple** Promises running at the same time:

1. **`Promise.all([p1, p2])`**: Waits for **ALL** to succeed. If *even one* fails, the whole thing rejects immediately.
2. **`Promise.race([p1, p2])`**: Finishes as soon as the **FIRST** Promise settles (wins the race).
3. **`Promise.allSettled([p1, p2])`**: Waits for **ALL** to finish and gives you the status (`fulfilled` or `rejected`) of every single one.

```js
const p1 = new Promise(res => setTimeout(() => res("Data A"), 500));
const p2 = new Promise(res => setTimeout(() => res("Data B"), 1000));

// 1. Promise.all -> waits for both
Promise.all([p1, p2]).then(results => {
  console.log("Promise.all:", results);
});

// 2. Promise.race -> fastest one wins
Promise.race([p1, p2]).then(winner => {
  console.log("Promise.race winner:", winner);
});
```
**Output:**
```text
Promise.race winner: Data A
Promise.all: [ 'Data A', 'Data B' ]
```

---

## PART 8: `this`, Recursion & Clean Code

### 24. Methods, `this`, `call()`, `apply()`, and `bind()`

Inside a regular object method, `this` refers to **the object to the left of the dot**. Arrow functions do **not** have their own `this`.

```js
const user = {
  name: "Aarav",
  greet() {
    console.log(`Hi, I am ${this.name}`);
  }
};
user.greet(); // Hi, I am Aarav

// Manually controlling 'this' with call, apply, bind
function introduce(city, country) {
  console.log(`${this.name} lives in ${city}, ${country}`);
}

const person = { name: "Maya" };

introduce.call(person, "Lucknow", "India");       // Runs now, args one-by-one
introduce.apply(person, ["Delhi", "India"]);      // Runs now, args as array
const boundIntro = introduce.bind(person, "Pune"); // Returns NEW function
boundIntro("India");
```
**Output:**
```text
Hi, I am Aarav
Maya lives in Lucknow, India
Maya lives in Delhi, India
Maya lives in Pune, India
```

---

### 25. Recursion (A Function Calling Itself)

Every recursive function needs:
1. A **Base Case** (when to stop).
2. A **Recursive Case** (calling itself with a smaller input).

Example: Factorial, where $n! = n \times (n - 1)!$ and $0! = 1$.

```js
function factorial(n) {
  if (n <= 1) return 1;        // Base case
  return n * factorial(n - 1); // Recursive case
}

console.log("5! =", factorial(5));
```
**Output:**
```text
5! = 120
```

---

### 26. Pure Functions & Error Handling

* **Pure Function:** Same input $\rightarrow$ always same output, and **no side effects** (doesn't change outside variables).
* **Error Handling:** Use `throw new Error("...")` to report bad inputs and `try...catch` to handle them safely.

```js
function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero!");
  return a / b;
}

try {
  console.log(divide(10, 2));
  console.log(divide(10, 0));
} catch (err) {
  console.log("Caught:", err.message);
}
```
**Output:**
```text
5
Caught: Cannot divide by zero!
```

---

### 27. Practice Exercises (With Solutions)

1. **Loop Practice:** Use `for...in` to print all keys and values of `{ brand: "Toyota", year: 2024 }`.
2. **IIFE:** Write an arrow IIFE that accepts two numbers and logs their sum immediately.
3. **Array Chaining:** Given `[1, 2, 3, 4, 5, 6]`, keep only even numbers, multiply each by `10`, and find their total sum using `.filter()`, `.map()`, and `.reduce()`.
4. **Promise:** Create a Promise that resolves with `"Task Complete!"` after 1 second and log it with `.then()`.

#### Solutions
```js
// 1. for...in
const car = { brand: "Toyota", year: 2024 };
for (const key in car) {
  console.log(`${key}: ${car[key]}`);
}

// 2. Arrow IIFE
((a, b) => console.log("IIFE Sum:", a + b))(7, 8);

// 3. Array Chaining
const total = [1, 2, 3, 4, 5, 6]
  .filter(n => n % 2 === 0)
  .map(n => n * 10)
  .reduce((acc, n) => acc + n, 0);
console.log("Chained Total:", total); // 120

// 4. Promise
const myPromise = new Promise(resolve => {
  setTimeout(() => resolve("Task Complete!"), 1000);
});
myPromise.then(msg => console.log(msg));
```

---

### 28. Suggested Teaching Sequence

* **Day 1:** Basics, Parameters, `return`, **Hoisting**, Arrow Functions, Default & Rest Parameters (Sections 1–6).
* **Day 2:** **All Loops** (`for`, `while`, `for...of`, `for...in`), Scope, Closures, and **IIFEs** (Sections 7–11).
* **Day 3:** **Higher-Order Functions**, **Callbacks & Callback Hell**, and **Array Methods** (`forEach`, `map`, `filter`, `reduce`) (Sections 12–19).
* **Day 4:** **Promises** (States, `.then`/`.catch`, Chaining, `Promise.all`), `this`/`call`/`apply`/`bind`, Recursion, and Practice (Sections 20–27).