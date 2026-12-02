# Second Largest Element

**Pattern:** Single pass tracking
**Sheet:** Striver A2Z, Step 1 (Arrays basics)

## Problem

Array mein se **second largest** element nikalo. Agar duplicates hain to unhe alag count nahi karna (`[8, 8, 5]` mein answer 5).

```text
Input : arr = [2, 5, 1, 8, 8, 3]
Output: 5
```

## Approach ka safar

```mermaid
flowchart LR
  A["Brute<br/>Sort karo<br/>O(n log n)"] --> B["Better<br/>2 pass<br/>O(2n)"]
  B --> C["Optimal<br/>1 pass<br/>O(n)"]
```

## 1. Brute Force: Sort

**Idea:** Array sort karo, last se peeche jao jab tak `largest` se alag element na mile.

```cpp
int secondLargest(vector<int>& a) {
    sort(a.begin(), a.end());
    int largest = a.back();
    for (int i = a.size() - 2; i >= 0; i--)
        if (a[i] != largest) return a[i];
    return -1;
}
```

- **TC:** O(n log n)
- **SC:** O(1)

> [!WARNING]
> Kyu reject kiya: humein sirf **ek** element chahiye tha, par poora array sort kar diya. Bahut zyada kaam.

## 2. Better: Do pass

**Idea:** Pehle pass mein `largest` nikalo. Doosre pass mein `largest` se chhota sabse bada nikalo.

```cpp
int secondLargest(vector<int>& a) {
    int largest = INT_MIN, second = INT_MIN;
    for (int x : a) largest = max(largest, x);
    for (int x : a)
        if (x != largest) second = max(second, x);
    return second;
}
```

- **TC:** O(2n) = O(n)
- **SC:** O(1)

> [!WARNING]
> Kyu ye bhi final nahi: array do baar traverse ho raha hai. Ek hi pass mein ho sakta hai.

## 3. Optimal: Single pass

**Intuition:** Har naye element `x` ke liye sirf teen cases hain.

```mermaid
flowchart TD
  X["naya element x"] --> Q1{"x > largest ?"}
  Q1 -- Yes --> A["second = largest<br/>largest = x"]
  Q1 -- No --> Q2{"x < largest<br/>AND x > second ?"}
  Q2 -- Yes --> B["second = x"]
  Q2 -- No --> C["ignore<br/>(chhota ya duplicate)"]
```

**Dry run:** `arr = [2, 5, 1, 8, 8, 3]`

| x | largest | second | kya hua |
|---|---------|--------|---------|
| 2 | 2 | -inf | pehla element, largest ban gaya |
| 5 | 5 | 2 | 5 > largest, purana largest ab second |
| 1 | 5 | 2 | 1 < second, ignore |
| 8 | 8 | 5 | 8 > largest, purana largest ab second |
| 8 | 8 | 5 | 8 == largest, duplicate, ignore |
| 3 | 8 | 5 | 3 < second, ignore |

```cpp
int secondLargest(vector<int>& a) {
    int largest = INT_MIN, second = INT_MIN;
    for (int x : a) {
        if (x > largest) {
            second = largest;
            largest = x;
        } else if (x < largest && x > second) {
            second = x;
        }
    }
    return second == INT_MIN ? -1 : second;
}
```

- **TC:** O(n)
- **SC:** O(1)

## Kyu ye approach?

Jab sirf **top-k** (yahan k = 2) chahiye ho, to poora sort ya multiple pass ki zaroorat nahi. Bas "abhi tak ke top values" ek jagah maintain karte raho. Yahi trick Third Largest, Kth Largest (heap) jaise problems mein bhi kaam aati hai.

## Comparison

| Approach | TC | SC | Verdict |
|----------|----|----|---------|
| Brute (sort) | O(n log n) | O(1) | Slow, extra kaam |
| Better (2 pass) | O(n) | O(1) | Theek, par 2 baar traverse |
| Optimal (1 pass) | O(n) | O(1) | Best |

## Edge cases

- `n = 1` ya sab elements same: second largest nahi hota, `-1` return karo
- Negative numbers: isliye `INT_MIN` se start kiya, `0` se nahi
- Duplicates: `x < largest` check se handle hote hain

> [!TIP]
> Yaad rakho: `x > largest` pe **purana largest second ban jaata hai**, usko pehle copy karna mat bhoolo.
