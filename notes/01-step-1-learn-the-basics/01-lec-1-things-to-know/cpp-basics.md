# C++ Basics (Step 1 · Lec 1)

**Sheet:** Striver A2Z · Step 1.1 (Things to Know in C++)

> [!TIP]
> - DSA ke liye koi **ek language** (`C++`, `Java`, `Python`, ya `JavaScript`) chuno aur usse achhe se master karo.
> - Shuruat mein har cheez ke **"kyu"** mein zyada deep mat jao (jaise header file ke andar kya likha hai). Pehle syntax aur flow pakdo — depth apne aap aage ke topics (beginner → medium → hard) ke saath aayegi.

---

## 1. General Skeleton of C++

Har C++ program ka basic structure same rehta hai:

```cpp
#include <iostream>
using namespace std;

int main() {
    // code yahan likho
    return 0;
}
```

- `#include <iostream>` — input (`cin`) aur output (`cout`) ke liye library.
- Agar math functions chahiye to `#include <math.h>`, string ke liye `#include <string>` include karte hain.
- `using namespace std;` — har baar `std::cout`, `std::cin`, `std::endl` likhne se bachata hai.
- `int main()` — program ka entry point; execution yahin se shuru hota hai.
- `return 0;` — OS ko batata hai ki program bina error ke khatam hua.

### Bina `using namespace std;` ke likhna

```cpp
#include <iostream>

int main() {
    std::cout << "Hey Striver" << "\n";
    std::cout << "Hey Striver" << std::endl;
    return 0;
}
```

### `#include <bits/stdc++.h>`

Har library alag-alag (`<iostream>`, `<math.h>`, `<string>`, `<vector>`, etc.) include karne ke bajay competitive programming / DSA mein ye ek line saari standard C++ libraries include kar deti hai:

```cpp
#include <bits/stdc++.h>
using namespace std;
```

> [!NOTE]
> `bits/stdc++.h` saari C++ standard libraries ek saath load karta hai, isliye compile/include hone mein thoda zyada time lagta hai — par program ke actual runtime ke comparison mein wo time **negligible** hota hai.

---

## 2. Input, Output & Comments

### Output (`cout`) aur `\n` vs `endl`

```cpp
cout << "Hey Striver";
cout << "Hey Striver";           // Output: Hey StriverHey Striver (same line)

cout << "Hey Striver" << "\n" << "Hey Raj\n";   // alag-alag lines par
```

- `\n` aur `endl` dono new line dete hain, par log **`\n` zyada use karte hain kyunki ye faster hai** (`endl` har baar output buffer flush karta hai).

### Input (`cin`)

```cpp
int x, y;
cin >> x >> y;                   // Input: 10 20 (same line ya alag line dono chalega)
cout << "Value of x: " << x << " and y: " << y << "\n";
// Output: Value of x: 10 and y: 20
```

- Pehla number pehle `cin` (`x`) mein jaata hai, doosra doosre `cin` (`y`) mein.

### Comments (ye lines execute nahi hotin)
- Single-line: `// comment`
- Multi-line: `/* poora paragraph ya problem statement */`

---

## 3. Data Types, Ranges & Variable Naming

Agar `10` store karna hai to `long long` use karna memory waste karega — isliye range ke hisaab se sahi data type chunte hain:

| Type | Kya store karta hai | Approximate Range |
|------|---------------------|-------------------|
| `int` | Integers (`10`, `-5`) | `-10^9` to `10^9` (~`±2×10^9`) |
| `long` | Integers (OS dependent) | Windows: `±2×10^9`, 64-bit Linux: `±9×10^18` |
| `long long` | Bahut bade integers (`10^13`, etc.) | `-10^18` to `10^18` (~`±9×10^18`) |
| `float` | Decimals (`5.6`) | ~7 decimal digits |
| `double` | Bade decimals | ~15 decimal digits |
| `char` | Single character (`'h'`, `'g'`) | 1 byte (256 values, e.g. ASCII) |
| `string` | Text (`"Hey Striver"`) | Dynamic |

> [!TIP]
> `long` ka size OS par depend karta hai (Windows par 32-bit, Linux par 64-bit), isliye `10^9` se bade numbers ke liye hamesha **`long long`** use karo.

> [!NOTE]
> - **Variable naming:** Naam mein letters aur digits aa sakte hain (jaise `raj1`, `x`), par **number se shuru nahi ho sakta** aur sirf number nahi ho sakta (e.g. `1num` ya `123` invalid hai).
> - **`int` aur `float` mein `5`:** `float y = 5; cout << y;` ka output **`5`** hi aata hai (`5.0` nahi), bilkul `int` ki tarah.

### `string` vs `getline`

- `cin >> s;` **sirf space se pehle** ka word uthata hai:
  ```cpp
  // Input: Hey Striver
  string s1, s2;
  cin >> s1 >> s2;               // s1 = "Hey", s2 = "Striver"
  cout << s1 << " " << s2;
  ```
- Poori line (spaces ke saath) lene ke liye `getline` use karo. Ye **Enter (line break)** tak poori line read karta hai, agli line nahi:
  ```cpp
  // Input line 1: Hey Striver, I am cool
  // Input line 2: Hey Raj
  string str;
  getline(cin >> ws, str);       // 'ws' pichhle Enter ko skip karega
  cout << str;                   // Output: Hey Striver, I am cool ("Hey Raj" nahi aayega)
  ```
- Single character ke liye `string` ki jagah `char ch = 'g';` (single quotes) use karo kyunki `char` kam memory leta hai.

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
- `else` likhna mandatory nahi hai. Agar sirf `if (age >= 18)` likho aur input `15` ho, to kuch print nahi hoga.

### Example 2: School Grading System (`&&` aur `else if` optimization)

Rules: `< 25` → `F`, `25–44` → `E`, `45–49` → `D`, `50–59` → `C`, `60–79` → `B`, `80–100` → `A`.

> [!WARNING]
> Agar tum har range ke liye alag `if` likhoge (`if (marks < 25)`, `if (marks >= 25 && marks <= 44)`, ...), to `marks = 24` par pehla `if` `F` print karega, **par neeche ke saare `if` bhi check honge** aur time waste hoga.

**Better (`else if` + redundant lower bound hatao):**
Jab `marks < 25` false ho chuka hai, to agle `else if` mein `marks >= 25 &&` dobara check karne ki zaroorat nahi — sirf `marks <= 44` likhna kaafi hai:

```cpp
int marks;
cin >> marks;

if (marks < 25) {
    cout << "F\n";
} else if (marks <= 44) {          // already >= 25 hai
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
    if (age >= 55) {               // nested if (18..57 ke andar 55..57 check)
        cout << ", but retirement soon";
    }
    cout << "\n";
} else {
    cout << "Retirement time\n";
}
```

---

## 5. `switch` Statement

Example: Day number (`1`–`7`) lo aur day print karo (`1` = Monday ... `7` = Sunday, baaki `Invalid`).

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
> Agar `case 5` ke baad `break;` nahi lagaya aur input `5` diya, to `Friday` ke saath `Saturday`, `Sunday`, `Invalid` sab print ho jaayega (fall-through). `break;` lagane se wo seedha `switch` ke bahar (`Check`) aa jaata hai.

---

## 6. Arrays (1D & 2D) & Strings

### 1D Array
50 numbers ke liye 50 variables (`a, b, c...`) banana mushkil hai — isliye array use karte hain:
- Saare elements **same data type** ke hone chahiye. Agar `int` array mein `7.7` daaloge, to decimal kat kar **`7`** store hoga.
- **0-based indexing:** size `5` hai to indices `0, 1, 2, 3, 4` honge.
- **Memory:** `arr[0]` kisi bhi random memory address par store ho sakta hai, par `arr[1]`, `arr[2]`, ... hamesha usi ke **just baad consecutive addresses** par store hote hain.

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
arr[3] += 10;                      // arr[3] (7) ban gaya 17
arr[3] = 16;                       // replace karke 16 kar diya

for (int i = 0; i < 5; i++) {
    cout << arr[i] << " ";
}
```

### 2D Array (Matrix / Grid)

```cpp
int arr[3][5];                     // 3 rows (0..2), 5 columns (0..4)
arr[1][3] = 78;
cout << arr[1][3] << "\n";         // 78
cout << arr[1][2] << "\n";         // local uninitialized -> garbage value (global array 0 hota hai)
```

### String Indexing

```cpp
string s = "Striver";
int len = s.size();                // ya s.length() -> 7
cout << s[0] << "\n";              // 'S'
cout << s[len - 1] << "\n";        // 'r' (last index = len - 1)

s[len - 1] = 'z';                  // single quotes 'z' zaroori hain ("z" error dega)
cout << s << "\n";                 // "Strivez"
```

---

## 7. Loops (`for`, `while`, `do-while`)

Ek hi kaam (jaise `"Striver"` 5 ya 500 baar print karna) baar-baar likhne ke bajay loops use karte hain.

```cpp
// 1. for loop: init -> condition check -> body -> update
for (int i = 1; i <= 5; i++) {
    cout << "Striver\n";
}
// Reverse ya custom step bhi chalega:
// for (int i = 5; i > 0; i--) ...
// for (int i = 1; i <= 25; i += 5) ...   (1, 6, 11, 16, 21 -> 5 baar)

// 2. while loop: condition pehle check hoti hai
int i = 1;
while (i <= 5) {
    cout << "Striver " << i << "\n";
    i++;
}

// 3. do-while loop: condition false ho tab bhi kam se kam 1 baar zaroor chalta hai
int j = 2;
do {
    cout << "Striver " << j << "\n";
    j++;
} while (j <= 1);
cout << j << "\n";                 // Output: Striver 2, phir j = 3
```

> [!NOTE]
> `for (int i = 1; ...)` mein `i` ka **scope** sirf loop ke andar hota hai. Loop ke baad `i` use karna ho to `int i;` loop se pehle declare karo.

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

Functions code ka ek set hote hain jo tumhare liye koi kaam perform karte hain:
- **What:** Functions are a set of code which performs something for you.
- **Modularise:** Bade code ko chhote-chhote hisson (modules) mein todte hain.
- **Readability:** Code padhne aur samajhne mein aasaan banta hai.
- **Reusability:** Ek hi code ko baar-baar alag jagah use kar sakte ho.

Iske **4 common types** hote hain:
1. **`void`:** Koi value return nahi karta.
2. **`return`:** Koi value return karta hai (`int`, `string`, `vector`, etc.).
3. **Parameterized:** Arguments/inputs leta hai (e.g. `printName(string name)`).
4. **Non-parameterized:** Koi argument nahi leta (e.g. `printName()`).

```cpp
void printName(string name) {
    cout << "Hey " << name << "\n";
}

int sum(int num1, int num2) {
    int num3 = num1 + num2;
    return num3;                   // caller ko 11 wapas milega
}
```

### Missing `return` Trap & Inbuilt `min` / `max`

```cpp
int maxx(int num1, int num2) {
    if (num1 >= num2) return num1;
    // Galti: agar num1 < num2 (e.g. 5 < 6) hua aur 'else return num2;' nahi likha,
    // to function bina return ke khatam hoga -> garbage / undefined behaviour!
}
```
- Inbuilt **`min(a, b)`** aur **`max(a, b)`** (`<algorithm>` / `<bits/stdc++.h>`) directly use kar sakte ho.
- `using namespace std;` ke saath apne function ka naam `max` mat rakho (clash se bachne ke liye `maxx` jaisa naam rakho).

### Pass by Value vs Pass by Reference (`&`)

| Type | Kya jaata hai | Original variable badalta hai? |
|------|---------------|--------------------------------|
| **Pass by Value** (`int num`, `string s`) | Variable ki **copy** | Nahi |
| **Pass by Reference** (`int &num`, `string &s`) | Original **memory address** | Haan |

```mermaid
flowchart LR
  M1["main(): num = 10"] -- "Pass by Value (copy)" --> F1["func(int num): 10 -> 20<br/>main() mein 10 hi rahega"]
  M2["main(): num = 10"] -- "Pass by Reference (&)" --> F2["func(int &num): 10 -> 20<br/>main() mein bhi 20 hoga"]
```

```cpp
void doSomethingVal(int num) {
    cout << num << "\n";           // 10
    num += 5;
    cout << num << "\n";           // 15
    num += 5;
    cout << num << "\n";           // 20 (sirf copy badli; main() mein abhi bhi 10)
}

void doSomethingRef(int &num) {
    num += 5;                      // '&' ki wajah se main() ka original num bhi badlega
}

void changeStr(string &s) {
    s[0] = 'T';                    // "Raj" -> "Taj" (bina '&' ke main() mein "Raj" hi rehta)
}

void modifyArr(int arr[], int n) {
    arr[0] += 100;                 // Arrays HAMESHA by reference jaate hain (bina '&' ke!)
}
```

> [!IMPORTANT]
> **Arrays** C++ mein **by default pass by reference** hote hain (unke saath `&` nahi lagate — agar `arr[0]` 5 tha to `main()` mein bhi `105` ho jaayega). Baaki sab (`int`, `string`, `vector`, `map`, `list`) mein original modify karne ke liye `&` lagana zaroori hai.
