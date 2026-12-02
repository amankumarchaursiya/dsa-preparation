# Time & Space Complexity (Step 1 · Lec 1)

**Sheet:** Striver A2Z · Step 1.1 (Time Complexity)

---

## 1. Time Complexity kya hai? (Aur kya NAHI hai)

Interview mein tumhare code ko machine par run karke seconds mein judge nahi kiya jaata — uski **Time Complexity** aur **Space Complexity** analyze ki jaati hai.

> [!DANGER]
> **Time Complexity ≠ Time Taken (seconds).**
> Same code ek **purane Windows** par `2 seconds` le sakta hai aur ek **naye MacBook** par `1 second`. Machine aur configuration badalne par seconds badal jaate hain, isliye seconds ko Time Complexity nahi kehte.

**Sahi Definition:**
> **Time Complexity** = woh **rate** jis par time taken badhta hai jab **input size (N)** badhta hai.

### Graph Example (Rate of Increase)

Maan lo input size `10, 20, 30` dene par:
- Purana Windows: `2s, 4s, 6s`
- Naya MacBook: `1s, 2s, 3s`

Dono machines par time ek **constant slope (θ)** se linearly badh raha hai — yahi **rate of increase** Time Complexity hai.

```mermaid
flowchart LR
  A["Input Size N badhta hai<br/>(10 -> 20 -> 30)"] --> B["Windows: 2s -> 4s -> 6s<br/>MacBook: 1s -> 2s -> 3s"]
  B --> C["Dono ka rate linear hai<br/>-> O(N)"]
```

---

## 2. Big-O Notation (`O(...)`)

Time Complexity ko seconds ke bajay **Big-O notation** mein likhte hain: `O( ... )`.

Example:
```cpp
for (int i = 1; i <= 5; i++) {
    cout << "Raj\n";
}
```
Har iteration mein 3 steps hote hain: **check** (`i <= 5`), **print** (`cout`), **increment** (`i++`).
- `5` baar chalega → `5 × 3 = 15` steps → `O(15)` (constant).
- Agar `5` ki jagah `N` ho (`i <= N`) → `N × 3 = 3N` steps → `O(3N)` → constant `3` hatane par **`O(N)`**.

---

## 3. Time Complexity nikaalne ke 3 Rules

### Rule 1: Hamesha **Worst Case** mein compute karo

3 cases hote hain:
- **Best Case:** Sabse kam time jab lage.
- **Average Case:** `(Best + Worst) / 2`.
- **Worst Case:** Sabse zyada time jab lage.

**Example (Grading):**
```cpp
if (marks < 25) cout << "D";
else if (marks < 45) cout << "C";
else if (marks < 65) cout << "B";
else cout << "A";
```
- **Best case (`marks = 10`):** Pehla `if` true → 1 check + 1 print = `O(2)` operations.
- **Worst case (`marks = 70`):** Teeno `if / else if` false, phir `else` print = `O(4)` operations.

> [!NOTE]
> Hum hamesha **Worst Case** isliye lete hain kyunki real systems 1 user ke liye nahi, **1 million users** (extreme load) ke liye design kiye jaate hain.

### Rule 2: **Constants** ko avoid karo

Maan lo kisi code ke total operations hain: `4N^3 + 3N^2 + 8`, aur `N = 10^5`.
- `4 × (10^5)^3 + 3 × (10^5)^2 + 8 = 4×10^15 + 3×10^10 + 8`.
- `4×10^15` mein `+ 8` add karne se koi farq nahi padta (jaise 10 lakh mein 1 rupaya).
- Waise hi agar loop se pehle `int x = 2;` likha ho (`3N + 1` operations), to `+ 1` aur `3` dono hata kar **`O(N)`** bolte hain.

### Rule 3: **Lower Values (chhote terms)** ko avoid karo

Upar wale example `4×10^15 + 3×10^10` mein `10^15` ke saamne `10^10` bilkul negligible hai.
Isliye `4N^3 + 3N^2 + 8` seedha **`O(N^3)`** ban jaata hai.

---

## 4. Other Notations (Sirf Knowledge ke liye)

| Notation | Matlab | Interview mein zaroorat? |
|----------|--------|---------------------------|
| **Big-O (`O`)** | **Upper Bound** (Worst case) | Haan — har jagah yahi use hota hai |
| **Theta (`Θ`)** | **Average Complexity** (Tight bound) | Nahi |
| **Omega (`Ω`)** | **Lower Bound** (Best case) | Nahi |

> [!TIP]
> Limit derivations aur formal proofs sirf college/semester exams ke liye hote hain — DSA interviews aur coding rounds mein sirf **Big-O** aur logic pucha jaata hai.

---

## 5. Practice Examples (Nested Loops)

### Example 1: Independent Nested Loop
```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        // constant time kaam
    }
}
```
- `i = 0` → `j` chalta hai `0` se `n - 1` (`n` baar)
- `i = 1` → `j` chalta hai `0` se `n - 1` (`n` baar)
- ... `i = n - 1` → `n` baar
- Total = `n + n + ... + n` (`n` times) = `N × N` = **`O(N^2)`**.

### Example 2: Triangular Nested Loop (`j <= i`)
```cpp
for (int i = 0; i < n; i++) {
    for (int j = 0; j <= i; j++) {
        // constant time kaam
    }
}
```
- `i = 0` → `j`: `0` (**1** baar)
- `i = 1` → `j`: `0, 1` (**2** baar)
- `i = 2` → `j`: `0, 1, 2` (**3** baar)
- ... `i = n - 1` → **N** baar
- Total iterations = `1 + 2 + 3 + ... + N = N(N + 1) / 2 = N^2 / 2 + N / 2`
- Rules 2 & 3 lagane par (chhota term `N/2` aur constant `1/2` hatao) → **`O(N^2)`**.

---

## 6. Space Complexity

Simple shabdon mein, **Space Complexity = Memory Space** jo tumhara program run hone mein leta hai. Ye bhi machine-dependent (KB/MB/GB) nahi hoti — isse bhi **Big-O (`O(...)`)** mein hi likhte hain.

```text
Space Complexity = Auxiliary Space + Input Space
```

```mermaid
flowchart LR
  S["Space Complexity"] --> I["Input Space<br/>(a, b, arr[N])"]
  S --> A["Auxiliary Space<br/>(extra c, temp array)"]
```

- **Auxiliary Space:** Problem solve karne ke liye jo **extra space** tumne li.
- **Input Space:** Input ko **store** karne ke liye jo space lagi.

**Example:**
```cpp
// Input: a, b (Input Space = 2 variables)
int c = a + b;   // Auxiliary Space = 1 extra variable (c)
```
- Total = 3 variables → `O(3)` = **`O(1)`** (constant space).
- Agar `int arr[N]` input liya ho → **`O(N)`** space complexity.

> [!DANGER]
> **Interview Golden Rule: Input ko kabhi modify mat karo!**
> `c = a + b` ki jagah `b = a + b` likhne se 1 variable bachta hai, par tumne **original input `b` ko bigaad diya**. Software engineering mein wo data kahin aur use ho raha ho sakta hai.
> Jab tak interviewer khud na bole ("in-place karo"), tab tak hamesha extra variable/array use karo — `O(2N)` lena bhi chalega, par input tamper karna bad practice hai.

---

## 7. Coding Rounds & `10^8` Operations Rule

Online platforms (LeetCode, CodeStudio, GFG) par code tumhare laptop par nahi, unke **servers** par chalta hai:
- Zyadatar servers **1 second mein roughly `10^8` operations** execute karte hain.
- **2 seconds** = **`2 × 10^8`** operations (galti se `10^16` mat samajhna!).
- **5 seconds** = **`5 × 10^8`** operations (na ki `10^40`).

> [!TIP]
> Agar question mein **Time Limit = 1 second** diya hai, to tumhara code max input `N` ke liye roughly **`O(10^8)`** operations ke andar aana chahiye.
