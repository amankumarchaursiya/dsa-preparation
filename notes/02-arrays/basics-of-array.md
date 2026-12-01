# Basics of Array

**Topic:** Array ki buniyaad (declaration, indexing, memory, traversal)

## 1. Array kya hota hai?

Array ek **data structure** hai jisme saare elements **same type** ke hote hain.

- Agar array `int` ka hai, to uske **saare** elements `int` honge
- Isi tarah `char`, `string`, `pair<int, int>` ya koi bhi aur type ho, rule wahi rahega

```cpp
int arr1[6];               // 6 integers
char arr2[6];              // 6 characters
string arr3[6];            // 6 strings
pair<int, int> arr4[6];    // 6 pairs
```

> [!NOTE]
> Ek array mein ek saath `int` aur `string` mix nahi kar sakte. Ek array = ek hi type ke elements.

## 2. Array banana (declaration)

| Language | Syntax |
|----------|--------|
| C++ | `int arr[6];` |
| Java | `int arr[] = new int[6];` |

Dono ka matlab: **6 integers ki jagah bana do**, naam `arr`.

Abhi tak humne koi value di hi nahi hai, to un 6 jagahon mein **kya padha hai** ye is par depend karta hai ki array kahan bana hai (neeche section 4 mein).

## 3. Indexing 0 se start hoti hai

Agar `n = 6` hai, to indexing **0 se 5** tak hogi, yaani **0 se n-1**.

```text
n = 6

index :   0     1     2     3     4     5
        +-----+-----+-----+-----+-----+-----+
value : | 10  | 20  | 30  | 40  | 50  | 60  |
        +-----+-----+-----+-----+-----+-----+
```

- Pehla element: `arr[0]`
- Aakhri element: `arr[n-1]`, yahan `arr[5]`

> [!DANGER]
> Valid index sirf `0` se `n-1` tak hain. `arr[6]` (yaani `arr[n]`) is array ka hissa hi nahi hai, usse kabhi access mat karna.

## 4. Garbage values vs 0: array kahan banaya hai?

C++ mein ek hi line `int arr[6];` ka result is baat par depend karta hai ki wo **kahan** likhi hai.

```mermaid
flowchart TD
  A["int arr[6];<br/>kahan banaya?"] --> B{"main ke andar?"}
  B -- "Haan (inside)" --> C["Garbage values<br/>koi bhi random / purana data"]
  B -- "Nahi, main ke bahar (global)" --> D["Sabhi elements 0"]
```

| Kahan banaya | Starting values |
|--------------|-----------------|
| `main` ke **andar** (inside) | **Garbage values** |
| `main` ke **bahar** (outside / global) | **Sabhi 0** |

**Inside main** (humne abhi koi value nahi di, to jo bhi purana data us memory mein pada tha wahi dikhega):

```text
int arr[6];     // main ke andar

index :     0       1       2       3       4       5
         +-------+-------+-------+-------+-------+-------+
value :  | 32764 |   0   | 4198  | -87   | 21845 | 1     |   <- kuch bhi ho sakta hai
         +-------+-------+-------+-------+-------+-------+
```

**Outside main** (global):

```text
int arr[6];     // main ke bahar

index :     0     1     2     3     4     5
         +-----+-----+-----+-----+-----+-----+
value :  |  0  |  0  |  0  |  0  |  0  |  0  |
         +-----+-----+-----+-----+-----+-----+
```

```cpp
#include <bits/stdc++.h>
using namespace std;

int globalArr[6];            // outside: sab 0

int main() {
    int localArr[6];         // inside: garbage values
}
```

> [!WARNING]
> Ye garbage wali baat **C++ ki** hai. **Java mein** `new int[6]` ke baad saare elements automatically **0** hote hain, garbage nahi aata. Isliye C++ mein bina value diye array ko kabhi use mat karna.

> [!WARNING]
> Garbage values sirf **built-in types** (`int`, `char`, `double`, ...) ke array mein aati hain. `string` ka array banao to har element **khaali string** hota hai, aur `pair<int, int>` ke array mein har element `(0, 0)`. Ye in types ka apna default constructor karta hai, isliye inside main banane par bhi garbage nahi aata.

> [!TIP]
> Local array ko bhi 0 se bharna ho to `int arr[6] = {};` likh do.

## 5. Array ki maximum size: inside vs outside

Array ki max size bhi **inside main** aur **outside main (globally)** alag-alag hoti hai.

| Kahan banaya | Lagbhag max size (int array) |
|--------------|------------------------------|
| Inside `main` | `10^6` |
| Outside `main` (global) | `10^7` |

Isliye bade arrays (jaise `10^7` size) hamesha **global** banao. Agar local array limit se bada bana diya to program crash ho sakta hai (segmentation fault / stack overflow).

> [!NOTE]
> Ye numbers thumb rule hain, exact limit system aur compiler ke hisaab se thodi badal sakti hai. Competitive programming mein yahi `10^6` (local) aur `10^7` (global) yaad rakhe jaate hain.

## 6. Elements ko access kaise karte hain (address ka idea)

Array ke saare elements memory mein **ek ke baad ek, bilkul saath-saath (continuous)** rakhe hote hain.

Pehle element (`arr[0]`) ka address hum **apni marzi se tay nahi kar sakte** (wo system tay karta hai). Isliye ise maan lo ki wo `x` hai. Lekin ek baar `x` pata ho, to **baaki sabhi elements ke address nikal sakte hain**: `x`, `x+1`, `x+2`, ... (ek ke baad ek element).

```text
index   :    0      1      2      3      4      5
           +------+------+------+------+------+------+
value   :  |  10  |  20  |  30  |  40  |  50  |  60  |
           +------+------+------+------+------+------+
address :    x     x+1    x+2    x+3    x+4    x+5
           ^
           pehle element ka address = x (base address)
```

Isi tarah hum `arr[0]`, `arr[1]`, ... sab elements access kar lete hain.

> [!NOTE]
> Upar `x+1, x+2` ka matlab hai "agla element, uske baad wala element". Asli memory mein har `int` 4 byte leta hai, to bytes mein ye `x, x+4, x+8, ...` hota hai. Ye byte ka hisaab C++ khud sambhal leta hai, tumhe bas "x ke baad agla element" socha karna hai.

> [!TIP]
> Ye "pehla address pata ho to baaki nikal sakte hain" wali baat hi wajah hai ki `arr[i]` ek hi jhatke mein seedha us element tak pahunch jaata hai, shuru se ginna nahi padta.

## 7. Array ke saare elements print karna (traversal)

Saare elements access karne ke liye index `0` se `n-1` tak loop chalate hain.

```mermaid
flowchart LR
  A["i = 0"] --> B{"i < n ?"}
  B -- Haan --> C["print arr[i]"]
  C --> D["i++"]
  D --> B
  B -- Nahi --> E["Stop"]
```

**C++:**

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n = 6;
    int arr[6] = {10, 20, 30, 40, 50, 60};

    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    return 0;
}
```

**Java:**

```java
int n = 6;
int arr[] = {10, 20, 30, 40, 50, 60};

for (int i = 0; i < n; i++) {
    System.out.print(arr[i] + " ");
}
```

**Dry run** (`arr = [10, 20, 30, 40, 50, 60]`, `n = 6`):

| i | `i < n` ? | `arr[i]` | Output ab tak |
|---|-----------|----------|----------------|
| 0 | 0 < 6 Haan | 10 | 10 |
| 1 | 1 < 6 Haan | 20 | 10 20 |
| 2 | 2 < 6 Haan | 30 | 10 20 30 |
| 3 | 3 < 6 Haan | 40 | 10 20 30 40 |
| 4 | 4 < 6 Haan | 50 | 10 20 30 40 50 |
| 5 | 5 < 6 Haan | 60 | 10 20 30 40 50 60 |
| 6 | 6 < 6 Nahi | | loop khatam |

Loop `i < n` tak isliye chalta hai kyunki aakhri valid index `n-1` hai. `i = n` par ruk jaana hai.

## Quick revision

| Point | Yaad rakho |
|-------|-----------|
| Array kya hai | Same type ke elements ka collection |
| C++ declaration | `int arr[6];` |
| Java declaration | `int arr[] = new int[6];` |
| Indexing | `0` se `n-1` |
| Inside main (C++) | Garbage values (sirf `int`, `char` jaise built-in types mein; `string` khaali, `pair` `(0, 0)`) |
| Outside main (global) | Sab `0` |
| Java | Hamesha `0` (default) |
| Max size | Inside `~10^6`, outside `~10^7` |
| Memory | Continuous, pehla address `x` to baaki `x+1, x+2, ...` |
| Traversal | `for (i = 0; i < n; i++) arr[i]` |

> [!TIP]
> Ek line mein: **Array = same type ke elements ka continuous block, index 0 se n-1, aur C++ mein bahar banao to 0, andar banao to garbage.**