# Time & Space Complexity (Step 1 · Lec 1)

**Sheet:** Striver A2Z · Step 1.1 (Time Complexity)

---

## 1. What is Time Complexity? (And what it is NOT)

In interviews, your code is not judged by running it on a stopwatch — it is judged by analyzing its **Time Complexity** and **Space Complexity**.

> [!DANGER]
> **Time Complexity ≠ Time Taken (in seconds).**
> The same code might take `2 seconds` on an **old Windows machine** and `1 second` on a **new MacBook**. Because execution time in seconds depends on the machine and its configuration, time taken is never Time Complexity.

**Correct Definition:**
> **Time Complexity** = the **rate** at which the time taken increases with respect to the **input size (N)**.

### Graph Example (Rate of Increase)

Suppose for input sizes `10, 20, 30`:
- Old Windows takes: `2s, 4s, 6s`
- New MacBook takes: `1s, 2s, 3s`

On both machines, the time grows linearly at a **constant slope (θ)** — this **rate of increase** is the Time Complexity.

```mermaid
flowchart LR
  A["Input Size N increases<br/>(10 -> 20 -> 30)"] --> B["Windows: 2s -> 4s -> 6s<br/>MacBook: 1s -> 2s -> 3s"]
  B --> C["Both grow linearly<br/>-> O(N)"]
```

---

## 2. Big-O Notation (`O(...)`)

Instead of seconds or minutes, we express Time Complexity using **Big-O notation**: `O( ... )`.

Example:
```cpp
for (int i = 1; i <= 5; i++) {
    cout << "Raj\n";
}
```
Each iteration does 3 operations: **check** (`i <= 5`), **print** (`cout`), and **increment** (`i++`).
- Runs `5` times → `5 × 3 = 15` operations → `O(15)` (constant).
- If `5` is replaced with `N` (`i <= N`) → `N × 3 = 3N` operations → `O(3N)` → dropping constant `3` gives **`O(N)`**.

---

## 3. The 3 Rules for Computing Time Complexity

### Rule 1: Always compute in terms of **Worst Case**

There are 3 cases:
- **Best Case:** When the program takes the least time.
- **Average Case:** `(Best + Worst) / 2`.
- **Worst Case:** When the program takes the maximum time.

**Example (Grading):**
```cpp
if (marks < 25) cout << "D";
else if (marks < 45) cout << "C";
else if (marks < 65) cout << "B";
else cout << "A";
```
- **Best case (`marks = 10`):** First `if` is true → 1 check + 1 print = `O(2)` operations.
- **Worst case (`marks = 70`):** All 3 `if / else if` checks are false, then `else` prints = `O(4)` operations.

> [!NOTE]
> We always use the **Worst Case** because real-world systems are built to handle **1 million users** (extreme load), not just 1 user.

### Rule 2: Avoid **Constants**

Suppose a program takes `4N^3 + 3N^2 + 8` operations, and `N = 10^5`:
- `4 × (10^5)^3 + 3 × (10^5)^2 + 8 = 4×10^15 + 3×10^10 + 8`.
- Adding `+ 8` to `4×10^15` makes no meaningful difference (like adding $1 to $1 million).
- Similarly, if you have `int x = 2;` before a loop (`3N + 1` operations), drop `+ 1` and `3` → **`O(N)`**.

### Rule 3: Avoid **Lower Values (smaller-order terms)**

In `4×10^15 + 3×10^10`, `10^10` is negligible compared to `10^15`.
So `4N^3 + 3N^2 + 8` simplifies directly to **`O(N^3)`**.

---

## 4. Other Notations (For Knowledge Only)

| Notation | Meaning | Asked in Interviews? |
|----------|---------|----------------------|
| **Big-O (`O`)** | **Upper Bound** (Worst case) | Yes — used everywhere |
| **Theta (`Θ`)** | **Average Complexity** (Tight bound) | No |
| **Omega (`Ω`)** | **Lower Bound** (Best case) | No |

> [!TIP]
> Mathematical limit derivations for `O`, `Θ`, and `Ω` are only for university/semester exams — DSA interviews focus on **Big-O** and problem-solving logic.

---

## 5. Practice Examples (Nested Loops)

### Example 1: Independent Nested Loop
```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        // constant-time work
    }
}
```
- `i = 0` → `j` runs `0` to `n - 1` (`n` times)
- `i = 1` → `j` runs `0` to `n - 1` (`n` times)
- ... `i = n - 1` → `n` times
- Total = `n + n + ... + n` (`n` times) = `N × N` = **`O(N^2)`**.

### Example 2: Triangular Nested Loop (`j <= i`)
```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        // constant-time work
    }
}
```
- `i = 0` → `j`: `0` (**1** time)
- `i = 1` → `j`: `0, 1` (**2** times)
- `i = 2` → `j`: `0, 1, 2` (**3** times)
- ... `i = n - 1` → **N** times
- Total iterations = `1 + 2 + 3 + ... + N = N(N + 1) / 2 = N^2 / 2 + N / 2`
- Applying Rules 2 & 3 (drop lower term `N/2` and constant `1/2`) → **`O(N^2)`**.

---

## 6. Space Complexity

In simple terms, **Space Complexity = Memory Space** that your program takes. Like Time Complexity, it is machine-independent and expressed in **Big-O (`O(...)`)**, not KB/MB/GB.

```text
Space Complexity = Auxiliary Space + Input Space
```

```mermaid
flowchart LR
  S["Space Complexity"] --> I["Input Space<br/>(a, b, arr[N])"]
  S --> A["Auxiliary Space<br/>(extra c, temp array)"]
```

- **Auxiliary Space:** Extra space you allocate to **solve** the problem.
- **Input Space:** Space used to **store** the input.

**Example:**
```cpp
// Input: a, b (Input Space = 2 variables)
int c = a + b;   // Auxiliary Space = 1 extra variable (c)
```
- Total = 3 variables → `O(3)` = **`O(1)`** (constant space).
- If you take an array `int arr[N]` as input → **`O(N)`** space complexity.

> [!DANGER]
> **Golden Interview Rule: Never tamper with the input!**
> Writing `b = a + b` instead of `c = a + b` saves 1 variable, but **mutates the original input `b`**. In real software engineering, that input data might be used elsewhere.
> Unless the interviewer explicitly asks you to modify the input in-place, always use extra variables/arrays — using `O(2N)` instead of `O(N)` is completely fine, whereas mutating input without permission is a red flag.

---

## 7. Coding Rounds & the `10^8` Operations Rule

On online platforms (LeetCode, CodeStudio, GFG), your code runs on **their servers**, not your laptop:
- Most servers execute roughly **`10^8` operations in 1 second**.
- **2 seconds** = **`2 × 10^8`** operations (not `10^16`!).
- **5 seconds** = **`5 × 10^8`** operations (not `10^40`).

> [!TIP]
> If a problem has a **Time Limit = 1 second**, your code's Big-O for the maximum input `N` should stay roughly within **`O(10^8)`** operations.
