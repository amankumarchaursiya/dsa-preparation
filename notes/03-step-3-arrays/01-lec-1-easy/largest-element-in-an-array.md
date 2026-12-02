# Largest Element in an Array

**Practice link:** [Code360 par practice karo](https://www.naukri.com/code360/problems/largest-element-in-the-array-largest-element-in-the-array_5026279)

**Pattern:** Single pass tracking (ek variable mein "abhi tak ka best" rakhna)

## Problem

Array diya hai, usme se **sabse bada (largest) element** nikalo.

```text
Input : arr[] = {3, 2, 1, 5, 2}    n = 5
Output: 5
```

## Approach ka safar

```mermaid
flowchart LR
  A["Brute<br/>Sort karo<br/>O(N log N)"] -.-> B["Better<br/>exist nahi karta"]
  A --> C["Optimal<br/>1 pass<br/>O(N)"]
```

## 1. Brute Force: Sort

**Idea:** Array ko sort kar do. Sort ke baad sabse bada element hamesha **last position** (`arr[n-1]`) par aa jaata hai.

```text
Pehle  : [ 3, 2, 1, 5, 2 ]
Sort ke baad : [ 1, 2, 2, 3, 5 ]
                             ^
                          arr[n-1] = 5  -> largest
```

**C++:**

```cpp
int largestElement(vector<int> &arr, int n) {
    sort(arr.begin(), arr.end());
    return arr[n - 1];
}
```

**Java:**

```java
static int largestElement(int[] arr, int n) {
    Arrays.sort(arr);
    return arr[n - 1];
}
```

- **TC:** O(N log N), kyunki sorting mein itna hi lagta hai
- **SC:** O(1), kyunki hum extra array nahi bana rahe, same array ko hi sort kar rahe hain

> [!NOTE]
> Sorting algorithm andar thoda recursion stack use kar sakta hai, par DSA mein ise normally O(1) hi maana jaata hai. Agar tum array ki **copy** bana kar sort karte ho to SC O(N) ho jaayegi.

> [!WARNING]
> Kyu reject kiya: humein sirf **ek** element (sabse bada) chahiye tha, par humne poore array ko order mein laga diya. Ye zaroorat se zyada kaam hai. Saath hi original array ka order bhi bigad gaya.

## 2. Better

**Better approach exist nahi karta.**

Kyun? Sabse bada element nikalne ke liye har element ko **kam se kam ek baar dekhna hi padega**, kyunki jo element tumne nahi dekha, wahi sabse bada ho sakta hai. Isliye O(N) se kam mein ye problem hal nahi ho sakti.

To brute (O(N log N)) ke baad seedha **optimal (O(N))** hi aata hai. Beech mein koi aisa tareeka nahi jo meaningful improvement de.

## 3. Optimal: Ek pass mein

**Intuition:** Ek variable `largest` rakho jisme "ab tak dekhe gaye elements mein sabse bada" store rahe. Phir array mein aage badho:

- Naya element `largest` se **bada** hai to `largest` ko update kar do
- Chhota ya barabar hai to kuch mat karo

```mermaid
flowchart TD
  S["largest = arr[0]"] --> L{"i = 1 se n-1 tak<br/>elements bache hain?"}
  L -- Haan --> Q{"arr[i] > largest ?"}
  Q -- Haan --> U["largest = arr[i]"]
  Q -- Nahi --> N["kuch nahi karna"]
  U --> L
  N --> L
  L -- Nahi --> P["print / return largest"]
```

**Dry run:** `arr = {3, 2, 1, 5, 2}`, shuru mein `largest = arr[0] = 3`

| i | arr[i] | arr[i] > largest ? | largest |
|---|--------|--------------------|---------|
| (start) | | | 3 |
| 1 | 2 | 2 > 3 Nahi | 3 |
| 2 | 1 | 1 > 3 Nahi | 3 |
| 3 | 5 | 5 > 3 **Haan**, update | **5** |
| 4 | 2 | 2 > 5 Nahi | 5 |

Loop khatam hone par `largest = 5`. Yaani `3` se shuru hua aur `5` ban gaya.

**C++:**

```cpp
int largestElement(vector<int> &arr, int n) {
    int largest = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;   // print / return loop ke BAHAR
}
```

**Java:**

```java
static int largestElement(int[] arr, int n) {
    int largest = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }
    return largest;
}
```

- **TC:** O(N), array ek hi baar traverse hua
- **SC:** O(1), sirf ek variable `largest`

> [!NOTE]
> Loop `i = 1` se kyun? `largest` pehle se `arr[0]` hai, to `arr[0]` ko `arr[0]` se compare karna bekaar hai. `i = 0` se shuru karoge to bhi answer sahi aayega, bas ek comparison extra hoga.

> [!DANGER]
> `largest = 0` se shuru **mat** karna. Agar saare elements negative hain, jaise `{-5, -2, -9}`, to `0` kisi se bhi bada rahega aur answer `0` aa jaayega, jo array mein hai hi nahi. Sahi answer `-2` hai. Isliye hamesha `largest = arr[0]` se shuru karo.

> [!WARNING]
> `print(largest)` ya `return largest` **for loop ke bahar** likhna. Agar ye loop ke andar likh diya to har step par print hoga ya pehle hi iteration mein function return ho jaayega.

## Kyu ye approach?

Jab sawaal ek **single value** maange (sabse bada, sabse chhota, sum, count...), to poore array ko sort ya reorder karne ki zaroorat nahi hoti. Bas ek variable mein "abhi tak ka best" rakho aur array ek baar ghuma do. Yahi **single pass tracking** hai.

Yahi trick aage **Second Largest**, **Smallest element**, **Max Subarray Sum (Kadane)** jaise problems mein bhi kaam aati hai.

## Comparison

| Approach | TC | SC | Verdict |
|----------|----|----|---------|
| Brute (sort) | O(N log N) | O(1) | Zyada kaam, original order bigad jaata hai |
| Better | | | Exist nahi karta |
| Optimal (1 pass) | O(N) | O(1) | Best |

## Edge cases

- `n = 1`: `largest = arr[0]` hi answer hai, loop chalega hi nahi
- Saare elements negative: `largest = arr[0]` se shuru karne se sahi chalta hai
- Duplicates (`{4, 4, 4}`): `arr[i] > largest` kabhi true nahi hoga, answer `4` hi rahega
- Empty array: `arr[0]` invalid ho jaayega. Problem ke constraints dekho, usually `n >= 1` hota hai

> [!TIP]
> Ek line mein: **`largest = arr[0]` se shuru karo, aur jab bhi koi bada mile to update karo, ek hi pass mein kaam khatam.**