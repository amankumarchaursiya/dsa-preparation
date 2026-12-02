# Patterns — All 22 (Step 1 · Lec 2)

**Sheet:** Striver A2Z · Step 1.2 (Build-up Logical Thinking)

> [!NOTE]
> Top-tier product interviews mein patterns directly nahi puche jaate (kabhi-kabhi service-based companies jaise TCS mein aa sakte hain). Par **DSA (Arrays, DP, Graphs, Binary Search) ke har topic mein loops use hote hain** — aur patterns nested loops par strong control banate hain.

---

## Any Pattern ke 4 Golden Rules

Har pattern mein mostly **nested loops** (`outer` + `inner`) hote hain:

1. **Outer loop:** Lines (rows) count karo — outer loop rows ke liye hota hai.
2. **Inner loop:** Columns par focus karo aur unhe kisi tarah **row (`i`) se connect** karo.
3. **Print:** Jo print karna hai (`*`, numbers, letters) use inner loop ke andar print karo, aur row khatam hone par `\n` (newline) lagao.
4. **Observe Symmetry (Optional):** Kuch patterns mein beech se symmetry flip hoti hai — wahan break point dhundho.

```mermaid
flowchart LR
  R1["1. Outer Loop<br/>Count rows"] --> R2["2. Inner Loop<br/>Connect cols to row i"]
  R2 --> R3["3. Print inside inner loop<br/>+ newline after row"]
  R3 --> R4["4. Optional:<br/>Observe symmetry"]
```

### Online Compilers & Test Cases (`T`)
Coding platforms par tum poora `main()` nahi likhte — sirf function likhte ho. Backend mein `T` test cases par loop chal kar tumhara function call hota hai (isliye trailing spaces ka dhyaan rakho):

```cpp
int main() {
    int t;
    cin >> t;
    for (int i = 0; i < t; i++) {
        int n;
        cin >> n;
        print1(n);
    }
}
```

---

## Pattern 1: Solid Square (`N × N`)

**Practice:** [N-Forest (Code360)](https://www.naukri.com/code360/problems/n-forest_6570177)

```text
* * * *
* * * *
* * * *
* * * *
```
- `n` rows, har row mein `n` stars.

```cpp
void print1(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cout << "* ";
        }
        cout << "\n";
    }
}
```

## Pattern 2: Right-Angled Triangle

**Practice:** [N/2-Forest (Code360)](https://www.naukri.com/code360/problems/n-2-forest_6570178)

```text
*
* *
* * *
* * * *
* * * * *
```
- Row `i` (0-based) mein `i + 1` stars print hote hain (`j` from `0` to `i`).

```cpp
void print2(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++) {
            cout << "* ";
        }
        cout << "\n";
    }
}
```

## Pattern 3: Number Triangle (`1..i`)

**Practice:** [N-Triangles (Code360)](https://www.naukri.com/code360/problems/n-triangles_6573689)

```text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```
- Row `i` (1-based) mein `1` se `i` tak `j` print karo.

```cpp
void print3(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << j << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 4: Same-Number Triangle (`i`)

**Practice:** [Triangle (Code360)](https://www.naukri.com/code360/problems/triangle_6573690)

```text
1
2 2
3 3 3
4 4 4 4
5 5 5 5 5
```
- Pattern 3 jaisa hi hai, bas `j` ki jagah row number `i` print karo.

```cpp
void print4(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << i << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 5: Inverted Right Triangle

**Practice:** [Inverted Right Angle Triangle Pattern (GFG)](https://www.geeksforgeeks.org/problems/inverted-right-angletriangle-1605691171--104349/1)

```text
* * * * *
* * * *
* * *
* *
*
```
- Row `i` (1-based) mein `n - i + 1` stars print hote hain (`5, 4, 3, 2, 1`).

```cpp
void print5(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < n - i + 1; j++) {
            cout << "* ";
        }
        cout << "\n";
    }
}
```

## Pattern 6: Inverted Number Triangle

```text
1 2 3 4 5
1 2 3 4
1 2 3
1 2
1
```

```cpp
void print6(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i + 1; j++) {
            cout << j << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 7: Star Pyramid

```text
    *
   ***
  *****
 *******
*********
```
- Har row = `[space, star, space]`.
- Row `i` (0-based, `n = 5`) ke liye:
  - Spaces = `n - i - 1` (`4, 3, 2, 1, 0`)
  - Stars = `2 * i + 1` (`1, 3, 5, 7, 9`)

```cpp
void print7(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) cout << " ";
        for (int j = 0; j < 2 * i + 1; j++) cout << "*";
        for (int j = 0; j < n - i - 1; j++) cout << " ";
        cout << "\n";
    }
}
```

## Pattern 8: Inverted Star Pyramid

```text
*********
 *******
  *****
   ***
    *
```
- Row `i` (0-based): Spaces = `i`, Stars = `2 * n - (2 * i + 1)`.

```cpp
void print8(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) cout << " ";
        for (int j = 0; j < 2 * n - (2 * i + 1); j++) cout << "*";
        for (int j = 0; j < i; j++) cout << " ";
        cout << "\n";
    }
}
```

## Pattern 9: Diamond

```text
    *
   ***
  *****
 *******
*********
*********
 *******
  *****
   ***
    *
```
- Smart trick: **Pattern 7** aur **Pattern 8** ko seedha combine kar do!

```cpp
void print9(int n) {
    print7(n);
    print8(n);
}
```

## Pattern 10: Half Diamond

```text
*
**
***
****
*****
****
***
**
*
```
- Total rows = `2 * n - 1` (`1` to `9` for `n = 5`).
- Row `n` tak `stars = i`, uske baad symmetry flip → `stars = 2 * n - i`.

```cpp
void print10(int n) {
    for (int i = 1; i <= 2 * n - 1; i++) {
        int stars = i;
        if (i > n) stars = 2 * n - i;
        for (int j = 1; j <= stars; j++) cout << "*";
        cout << "\n";
    }
}
```

## Pattern 11: Binary Number Triangle

```text
1
0 1
1 0 1
0 1 0 1
1 0 1 0 1
```
- Even rows (`i = 0, 2, 4`) `1` se start hoti hain, odd rows `0` se.
- Har element ke baad `start = 1 - start` se `1 ↔ 0` flip karo.

```cpp
void print11(int n) {
    int start = 1;
    for (int i = 0; i < n; i++) {
        start = (i % 2 == 0) ? 1 : 0;
        for (int j = 0; j <= i; j++) {
            cout << start << " ";
            start = 1 - start;
        }
        cout << "\n";
    }
}
```

## Pattern 12: Number Crown

```text
1      1
12    21
123  321
12344321
```
- Har row = `[1..i, spaces, i..1]`.
- Initial `space = 2 * (n - 1)`, har row ke baad `space -= 2`.

```cpp
void print12(int n) {
    int space = 2 * (n - 1);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << j;
        for (int j = 1; j <= space; j++) cout << " ";
        for (int j = i; j >= 1; j--) cout << j;
        cout << "\n";
        space -= 2;
    }
}
```

## Pattern 13: Increasing Number Triangle

```text
1
2 3
4 5 6
7 8 9 10
11 12 13 14 15
```

```cpp
void print13(int n) {
    int num = 1;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << num << " ";
            num++;
        }
        cout << "\n";
    }
}
```

## Pattern 14: Alphabet Triangle (`A..`)

```text
A
A B
A B C
A B C D
A B C D E
```
- ASCII mein `'A' + 1 = 'B'`, `'A' + 2 = 'C'` hota hai.

```cpp
void print14(int n) {
    for (int i = 0; i < n; i++) {
        for (char ch = 'A'; ch <= 'A' + i; ch++) {
            cout << ch << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 15: Inverted Alphabet Triangle

```text
A B C D E
A B C D
A B C
A B
A
```

```cpp
void print15(int n) {
    for (int i = 0; i < n; i++) {
        for (char ch = 'A'; ch <= 'A' + (n - i - 1); ch++) {
            cout << ch << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 16: Same-Letter Alphabet Triangle

```text
A
B B
C C C
D D D D
E E E E E
```

```cpp
void print16(int n) {
    for (int i = 0; i < n; i++) {
        char ch = 'A' + i;
        for (int j = 0; j <= i; j++) {
            cout << ch << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 17: Symmetric Alphabet Pyramid

```text
    A
   ABA
  ABCBA
 ABCDCBA
ABCDEDCBA
```
- Total characters in row `i` = `2 * i + 1`.
- Halfway point `breakpoint = (2 * i + 1) / 2` tak `ch++`, uske baad `ch--`.

```cpp
void print17(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) cout << " ";
        char ch = 'A';
        int breakpoint = (2 * i + 1) / 2;
        for (int j = 1; j <= 2 * i + 1; j++) {
            cout << ch;
            if (j <= breakpoint) ch++;
            else ch--;
        }
        for (int j = 0; j < n - i - 1; j++) cout << " ";
        cout << "\n";
    }
}
```

## Pattern 18: Reverse-Start Alphabet Triangle

```text
E
D E
C D E
B C D E
A B C D E
```
- `n = 5` ke liye `'E' - i` se `'E'` tak (general form: `('A' + n - 1) - i` se `'A' + n - 1`).

```cpp
void print18(int n) {
    for (int i = 0; i < n; i++) {
        for (char ch = ('A' + n - 1) - i; ch <= 'A' + n - 1; ch++) {
            cout << ch << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 19: Symmetric Void (Hollow Diamond)

```text
**********
****  ****
***    ***
**      **
*        *
*        *
**      **
***    ***
****  ****
**********
```
- Top half: `stars = n - i`, `spaces = 0, 2, 4, ...` (`+= 2`).
- Bottom half: `stars = i + 1`, `spaces = 2 * n - 2, ..., 0` (`-= 2`).

```cpp
void print19(int n) {
    int iniS = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 1; j <= n - i; j++) cout << "*";
        for (int j = 0; j < iniS; j++) cout << " ";
        for (int j = 1; j <= n - i; j++) cout << "*";
        iniS += 2;
        cout << "\n";
    }
    iniS = 2 * n - 2;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << "*";
        for (int j = 0; j < iniS; j++) cout << " ";
        for (int j = 1; j <= i; j++) cout << "*";
        iniS -= 2;
        cout << "\n";
    }
}
```

## Pattern 20: Butterfly

```text
*        *
**      **
***    ***
****  ****
**********
****  ****
***    ***
**      **
*        *
```
- Total rows = `2 * n - 1`.
- `stars = i` (if `i <= n`), else `2 * n - i`.
- Initial `spaces = 2 * n - 2`; `i < n` par `spaces -= 2`, warna `spaces += 2`.

```cpp
void print20(int n) {
    int spaces = 2 * n - 2;
    for (int i = 1; i <= 2 * n - 1; i++) {
        int stars = i;
        if (i > n) stars = 2 * n - i;
        for (int j = 1; j <= stars; j++) cout << "*";
        for (int j = 1; j <= spaces; j++) cout << " ";
        for (int j = 1; j <= stars; j++) cout << "*";
        cout << "\n";
        if (i < n) spaces -= 2;
        else spaces += 2;
    }
}
```

## Pattern 21: Hollow Square

```text
****
*  *
*  *
****
```
- Sirf boundaries par `*` print hota hai: `i == 0 || j == 0 || i == n - 1 || j == n - 1`.

```cpp
void print21(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || j == 0 || i == n - 1 || j == n - 1) cout << "*";
            else cout << " ";
        }
        cout << "\n";
    }
}
```

## Pattern 22: Concentric Number Square

```text
4 4 4 4 4 4 4
4 3 3 3 3 3 4
4 3 2 2 2 3 4
4 3 2 1 2 3 4
4 3 2 2 2 3 4
4 3 3 3 3 3 4
4 4 4 4 4 4 4
```
- Matrix size = `(2 * n - 1) × (2 * n - 1)` (`7 × 7` for `n = 4`).
- Trick: Har cell se `n` minus kar do to boundary se **minimum distance** dikhta hai (`0` bahar, `1` andar, `2`, `3` center).
- Har cell `(i, j)` ki charon boundaries se distance:
  - `top = i`, `left = j`, `right = (2 * n - 2) - j`, `bottom = (2 * n - 2) - i`.
- Print value = `n - min(min(top, bottom), min(left, right))`.

```mermaid
flowchart TD
  T["top = i"] --> C["Cell (i, j)"]
  L["left = j"] --> C
  C --> R["right = (2n - 2) - j"]
  C --> B["bottom = (2n - 2) - i"]
  C --> M["d = min(top, bottom, left, right)<br/>Print: n - d"]
```

```cpp
void print22(int n) {
    for (int i = 0; i < 2 * n - 1; i++) {
        for (int j = 0; j < 2 * n - 1; j++) {
            int top = i;
            int left = j;
            int right = (2 * n - 2) - j;
            int bottom = (2 * n - 2) - i;
            cout << (n - min(min(top, bottom), min(left, right))) << " ";
        }
        cout << "\n";
    }
}
```
