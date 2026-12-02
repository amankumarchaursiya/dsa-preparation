# C++ Basics (Step 1 · Lec 1)

**Sheet:** Striver A2Z · Step 1.1 (Things to Know in C++)

> [!TIP]
> - Pick **one language** (`C++`, `Java`, `Python`, or `JavaScript`) for DSA and master it.
> - At the beginning, do not dig too deep into "why" every internal detail works (like what is written inside a header file). Focus on learning the syntax and flow first — deeper understanding will come naturally as you move from beginner → medium → hard.

---

## 1. General Skeleton of C++

Every C++ program follows the same basic structure:

```cpp
#include <iostream>
using namespace std;

int main() {
    // write your code here
    return 0;
}
```

- `#include <iostream>` — library for taking input (`cin`) and printing output (`cout`).
- For math functions you include `#include <math.h>`, and for strings `#include <string>`.
- `using namespace std;` — lets you write `cout`, `cin`, and `endl` directly without typing `std::` every time.
- `int main()` — the entry point of your program where execution starts.
- `return 0;` — tells the operating system that the program finished without errors.

### Without `using namespace std;`

```cpp
#include <iostream>

int main() {
    std::cout << "Hey Striver" << "\n";
    std::cout << "Hey Striver" << std::endl;
    return 0;
}
```

### `#include <bits/stdc++.h>`

Instead of including separate libraries (`<iostream>`, `<math.h>`, `<string>`, `<vector>`, etc.) one by one, this single line includes all standard C++ libraries at once:

```cpp
#include <bits/stdc++.h>
using namespace std;
```

> [!NOTE]
> `bits/stdc++.h` loads all standard C++ libraries, so compiling takes slightly longer — but compared to the time your program takes to run, that extra time is **negligible**.

---

## 2. Input, Output & Comments

### Output (`cout`) and `\n` vs `endl`

```cpp
cout << "Hey Striver";
cout << "Hey Striver";           // Output: Hey StriverHey Striver (same line)

cout << "Hey Striver" << "\n" << "Hey Raj\n";   // prints on separate lines
```

- Both `\n` and `endl` move to a new line, but people usually prefer **`\n` because it is faster** (`endl` flushes the output buffer every time).

### Input (`cin`)

```cpp
int x, y;
cin >> x >> y;                   // Input: 10 20 (same line or separate lines both work)
cout << "Value of x: " << x << " and y: " << y << "\n";
// Output: Value of x: 10 and y: 20
```

- The first input goes into `x`, and the second goes into `y`.

### Comments (these lines are ignored when running)
- Single-line: `// comment`
- Multi-line: `/* entire paragraph or problem statement */`

---

## 3. Data Types, Ranges & Variable Naming

Using `long long` just to store `10` wastes memory, so choose the data type based on the value range:

| Type | What it stores | Approximate Range |
|------|----------------|-------------------|
| `int` | Integers (`10`, `-5`) | `-10^9` to `10^9` (~`±2×10^9`) |
| `long` | Integers (OS dependent) | Windows: `±2×10^9`, 64-bit Linux: `±9×10^18` |
| `long long` | Very large integers (`10^13`, etc.) | `-10^18` to `10^18` (~`±9×10^18`) |
| `float` | Decimals (`5.6`) | ~7 decimal digits |
| `double` | Larger decimals | ~15 decimal digits |
| `char` | Single character (`'h'`, `'g'`) | 1 byte (256 values, e.g. ASCII) |
| `string` | Text (`"Hey Striver"`) | Dynamic |

> [!TIP]
> The size of `long` depends on your OS (32-bit on Windows, 64-bit on Linux), so always use **`long long`** for numbers larger than `10^9`.

> [!NOTE]
> - **Variable naming:** Variable names can contain letters and digits (e.g. `raj1`, `x`), but **cannot start with a digit** or be a pure number (e.g. `1num` or `123` is invalid).
> - **`5` in `int` vs `float`:** `float y = 5; cout << y;` prints **`5`** (not `5.0`), behaving just like `int` unless decimal formatting is set.

### `string` vs `getline`

- `cin >> s;` only reads **up to the first space**:
  ```cpp
  // Input: Hey Striver
  string s1, s2;
  cin >> s1 >> s2;               // s1 = "Hey", s2 = "Striver"
  cout << s1 << " " << s2;
  ```
- To read an entire line with spaces, use `getline`. It reads up to the **Enter (line break)** and stops before the next line:
  ```cpp
  // Input line 1: Hey Striver, I am cool
  // Input line 2: Hey Raj
  string str;
  getline(cin >> ws, str);       // 'ws' skips any leftover newline
  cout << str;                   // Output: Hey Striver, I am cool ("Hey Raj" is not picked up)
  ```
- For a single character, prefer `char ch = 'g';` (single quotes) over `string` because `char` uses less memory.

---

## 4. `if / else if / else` & Nested `if`

### Example 1: Adult Check (`age >= 18`)

```cpp
int age;
cin >> age;

if (age >= 18) {
    cout << "You are an adult\n";
} else {
    cout << "You are not an adult\n";
}
```
- `20` → `You are an adult`, `15` → `You are not an adult`.
- Writing `else` is optional. If you only write `if (age >= 18)` and enter `15`, nothing is printed.

### Example 2: School Grading System (`&&` and `else if` optimization)

Rules: `< 25` → `F`, `25–44` → `E`, `45–49` → `D`, `50–59` → `C`, `60–79` → `B`, `80–100` → `A`.

> [!WARNING]
> If you write separate `if` statements (`if (marks < 25)`, `if (marks >= 25 && marks <= 44)`, ...), then for `marks = 24`, the first `if` prints `F`, **but every `if` below it still runs and wastes time**.

**Better (`else if` + removing redundant lower bounds):**
Once `marks < 25` is false, the next `else if` does not need `marks >= 25 &&` — checking `marks <= 44` is enough:

```cpp
int marks;
cin >> marks;

if (marks < 25) {
    cout << "F\n";
} else if (marks <= 44) {          // already >= 25
    cout << "E\n";
} else if (marks <= 49) {
    cout << "D\n";
} else if (marks <= 59) {
    cout << "C\n";
} else if (marks <= 79) {
    cout << "B\n";
} else if (marks <= 100) {
    cout << "A\n";
}
```

### Example 3: Job Eligibility (Nested `if`)

Rules: `< 18` → `"Not eligible for job"`, `18–54` → `"Eligible for job"`, `55–57` → `"Eligible for job, but retirement soon"`, `> 57` → `"Retirement time"`.

```cpp
int age;
cin >> age;

if (age < 18) {
    cout << "Not eligible for job\n";
} else if (age <= 57) {
    cout << "Eligible for job";
    if (age >= 55) {               // nested if (checks 55..57 inside 18..57)
        cout << ", but retirement soon";
    }
    cout << "\n";
} else {
    cout << "Retirement time\n";
}
```

---

## 5. `switch` Statement

Example: Read a day number (`1`–`7`) and print the day (`1` = Monday ... `7` = Sunday, otherwise `Invalid`).

```cpp
int day;
cin >> day;

switch (day) {
    case 1: cout << "Monday"; break;
    case 2: cout << "Tuesday"; break;
    case 3: cout << "Wednesday"; break;
    case 4: cout << "Thursday"; break;
    case 5: cout << "Friday"; break;
    case 6: cout << "Saturday"; break;
    case 7: cout << "Sunday"; break;
    default: cout << "Invalid";
}
cout << "\nCheck";
```

> [!DANGER]
> If you omit `break;` after `case 5` and enter `5`, it prints `Friday`, `Saturday`, `Sunday`, and `Invalid` (fall-through). `break;` exits the `switch` block immediately and jumps to `Check`.

---

## 6. Arrays (1D & 2D) & Strings

### 1D Array
Creating 50 separate variables (`a, b, c...`) is impractical, so we use an array:
- Every element must have the **same data type**. Storing `7.7` in an `int` array truncates it to **`7`**.
- **0-based indexing:** an array of size `5` has indices `0, 1, 2, 3, 4`.
- **Memory:** `arr[0]` can be placed at any random memory address, while `arr[1]`, `arr[2]`, ... are always stored in **consecutive addresses** right after it.

```mermaid
flowchart LR
  A["arr[0]<br/>Random address e.g. 0x100"] --> B["arr[1]<br/>0x104 (+4 bytes)"] --> C["arr[2]<br/>0x108 (+4 bytes)"] --> D["arr[3]<br/>0x10C (+4 bytes)"]
```

```cpp
int arr[5];
// Input: 3 4 5 7 9
for (int i = 0; i < 5; i++) {
    cin >> arr[i];
}
arr[3] += 10;                      // arr[3] (7) becomes 17
arr[3] = 16;                       // overwritten with 16

for (int i = 0; i < 5; i++) {
    cout << arr[i] << " ";
}
```

### 2D Array (Matrix / Grid)

```cpp
int arr[3][5];                     // 3 rows (0..2), 5 columns (0..4)
arr[1][3] = 78;
cout << arr[1][3] << "\n";         // 78
cout << arr[1][2] << "\n";         // local uninitialized -> garbage value (global arrays are 0)
```

### String Indexing

```cpp
string s = "Striver";
int len = s.size();                // or s.length() -> 7
cout << s[0] << "\n";              // 'S'
cout << s[len - 1] << "\n";        // 'r' (last index = len - 1)

s[len - 1] = 'z';                  // must use single quotes 'z' ("z" causes an error)
cout << s << "\n";                 // "Strivez"
```

---

## 7. Loops (`for`, `while`, `do-while`)

Instead of repeating the same code 5 or 500 times, use a loop:

```cpp
// 1. for loop: init -> condition check -> body -> update
for (int i = 1; i <= 5; i++) {
    cout << "Striver\n";
}
// Reverse or custom steps also work:
// for (int i = 5; i > 0; i--) ...
// for (int i = 1; i <= 25; i += 5) ...   (1, 6, 11, 16, 21 -> 5 times)

// 2. while loop: checks condition before each iteration
int i = 1;
while (i <= 5) {
    cout << "Striver " << i << "\n";
    i++;
}

// 3. do-while loop: runs at least once even if the condition is false
int j = 2;
do {
    cout << "Striver " << j << "\n";
    j++;
} while (j <= 1);
cout << j << "\n";                 // Output: Striver 2, then j = 3
```

> [!NOTE]
> In `for (int i = 1; ...)`, the **scope** of `i` is limited to the loop. Declare `int i;` before the loop if you need to use `i` after the loop finishes.

```mermaid
flowchart LR
  A["for / while"] --> B{"Condition true?"}
  B -- Yes --> C["Run body"] --> B
  B -- No --> D["Exit loop"]
  E["do-while"] --> F["Run body once"] --> G{"Condition true?"}
  G -- Yes --> F
  G -- No --> H["Exit loop"]
```

---

## 8. Functions: Types, Inbuilt, Pass by Value vs Reference

- **What:** Functions are a set of code which performs something for you.
- **Modularise:** Functions are used to break large code into smaller modules.
- **Readability:** Functions are used to increase code readability.
- **Reusability:** Functions are used to reuse the same code multiple times.

There are **4 common types** of functions:
1. **`void`:** Does not return any value.
2. **`return`:** Returns a value (`int`, `string`, `vector`, etc.).
3. **Parameterized:** Takes input arguments (e.g. `printName(string name)`).
4. **Non-parameterized:** Takes no arguments (e.g. `printName()`).

```cpp
void printName(string name) {
    cout << "Hey " << name << "\n";
}

int sum(int num1, int num2) {
    int num3 = num1 + num2;
    return num3;                   // returns 11 to the caller
}
```

### Missing `return` Trap & Inbuilt `min` / `max`

```cpp
int maxx(int num1, int num2) {
    if (num1 >= num2) return num1;
    // Bug: if num1 < num2 (e.g. 5 < 6) and there is no 'else return num2;',
    // the function finishes without returning -> garbage / undefined behavior!
}
```
- You can use inbuilt **`min(a, b)`** and **`max(a, b)`** (from `<algorithm>` / `<bits/stdc++.h>`).
- With `using namespace std;`, avoid naming your own function `max` (use a name like `maxx` to avoid clashing with `std::max`).

### Pass by Value vs Pass by Reference (`&`)

| Type | What is passed | Does the original variable change? |
|------|----------------|------------------------------------|
| **Pass by Value** (`int num`, `string s`) | A **copy** of the variable | No |
| **Pass by Reference** (`int &num`, `string &s`) | The original **memory address** | Yes |

```mermaid
flowchart LR
  M1["main(): num = 10"] -- "Pass by Value (copy)" --> F1["func(int num): 10 -> 20<br/>main() stays 10"]
  M2["main(): num = 10"] -- "Pass by Reference (&)" --> F2["func(int &num): 10 -> 20<br/>main() becomes 20"]
```

```cpp
void doSomethingVal(int num) {
    cout << num << "\n";           // 10
    num += 5;
    cout << num << "\n";           // 15
    num += 5;
    cout << num << "\n";           // 20 (only the copy changed; main() still has 10)
}

void doSomethingRef(int &num) {
    num += 5;                      // '&' updates the original variable in main()
}

void changeStr(string &s) {
    s[0] = 'T';                    // "Raj" -> "Taj" (without '&', main() keeps "Raj")
}

void modifyArr(int arr[], int n) {
    arr[0] += 100;                 // Arrays ALWAYS pass by reference (even without '&')
}
```

> [!IMPORTANT]
> In C++, **arrays are always passed by reference** by default (you do not write `&` — if `arr[0]` was `5`, it becomes `105` in `main()` too). For everything else (`int`, `string`, `vector`, `map`, `list`), add `&` if you want the function to modify the original variable.
