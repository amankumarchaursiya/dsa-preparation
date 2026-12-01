# Two Sum

**Practice links:**
- [Code360 par practice karo](https://www.naukri.com/code360/problems/two-sum_13863418)
- [LeetCode 1. Two Sum](https://leetcode.com/problems/two-sum/description/) (variety 2: indices return karne hain)

**Pattern:** Hashing (map) aur Two Pointers

## Problem

Array aur ek `target` diya hai. Do **alag-alag** elements dhundho jinka sum `target` ho. Is problem ke **2 variety** aate hain:

| Variety | Kya karna hai |
|---------|---------------|
| **Variety 1** | Sirf **YES / NO** batao ki aisi pair exist karti hai ya nahi |
| **Variety 2** | Un do elements ke **indices** return karo, jaise `{1, 3}` |

```text
Input : arr[] = [2, 6, 5, 8, 11]    target = 14

Variety 1 -> YES
Variety 2 -> {1, 3}        (arr[1] + arr[3] = 6 + 8 = 14)
```

## Approach ka safar

```mermaid
flowchart LR
  A["Brute<br/>2 loops<br/>O(N^2)"] --> B["Better<br/>Hashing<br/>O(N) avg"]
  B --> C["Optimal (variety 1)<br/>Sort + 2 pointers<br/>O(N log N), O(1) space"]
```

## 1. Brute Force: Saari pairs check karo

**Idea:** Har element `arr[i]` ke liye baaki saare elements `arr[j]` ke saath check karo ki `arr[i] + arr[j] == target` hai ya nahi.

**Inner loop `j` kahan se shuru kare? Do options:**

| Option | `i == j` check chahiye? | Kyu |
|--------|-------------------------|-----|
| `j = i + 1` | **Nahi** | `j` hamesha `i` se aage hai, to `i == j` kabhi nahi hoga, aur har pair sirf ek baar check hoti hai |
| `j = 0` | **Haan** (`if (i == j) continue;`) | `j` `i` ke barabar bhi aa sakta hai, aur ek hi element ko khud se add karna galat hai. Har pair 2 baar check bhi hoti hai |

`j = i + 1` wala tareeka behtar hai, kyunki `i == j` wali line hi hat jaati hai.

**Dry run** (`j = i + 1`, `arr = [2, 6, 5, 8, 11]`, `target = 14`):

| i | j | arr[i] + arr[j] | == 14 ? |
|---|---|-----------------|---------|
| 0 | 1 | 2 + 6 = 8 | Nahi |
| 0 | 2 | 2 + 5 = 7 | Nahi |
| 0 | 3 | 2 + 8 = 10 | Nahi |
| 0 | 4 | 2 + 11 = 13 | Nahi |
| 1 | 2 | 6 + 5 = 11 | Nahi |
| 1 | 3 | 6 + 8 = 14 | **Haan**, return |

**C++ (variety 2, indices):**

```cpp
vector<int> twoSum(vector<int> &arr, int target) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] + arr[j] == target) {
                return {i, j};          // variety 1 mein: return true;
            }
        }
    }
    return {-1, -1};                    // variety 1 mein: return false;
}
```

**Java (variety 2):**

```java
static int[] twoSum(int[] arr, int target) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] + arr[j] == target) {
                return new int[]{i, j};
            }
        }
    }
    return new int[]{-1, -1};
}
```

- **TC:** **O(N²)**. `j = i + 1` mein lagbhag `N²/2` pairs check hoti hain, aur `j = 0` mein `N²`. Dono hi O(N²) hain.
- **SC:** O(1)

> [!WARNING]
> Kyu reject kiya: har element ke liye baaki saara array dobara scan ho raha hai. Ek element `a` ke liye humein pata hai ki kaunsa partner chahiye (`target - a`), to us partner ko dhoondhne ke liye poora loop chalana waste hai. Humein `N²` se `N` ki taraf jaana hai, aur iske liye **hashing** use kar sakte hain.

## 2. Better: Hashing

**Intuition:** Jab hum `arr[i]` par khade hain, to humein pata hai ki pair banane ke liye kaunsa number chahiye:

```text
chahiye = target - arr[i]
```

Is `chahiye` ko hum seedha dhoondhne ki jagah **pehle dekhe gaye elements ke map** mein check karte hain. Agar wahan mila, to pair mil gayi. Nahi mila, to `arr[i]` ko map mein store kar do, kya pata aage koi element ko iski zaroorat pade.

Map mein **`element -> uska index`** store karte hain, taaki variety 2 mein index bhi turant mil jaaye.

```mermaid
flowchart TD
  S["i = 0 se n-1 tak chalo"] --> M["more = target - arr[i]"]
  M --> Q{"more map mein hai ?"}
  Q -- Haan --> R["Pair mil gayi<br/>return YES ya {mpp[more], i}"]
  Q -- Nahi --> ST["map mein store karo<br/>mpp[arr[i]] = i"]
  ST --> S
  S -- "Loop khatam, kuch nahi mila" --> N["return NO ya {-1, -1}"]
```

**Dry run** (`arr = [2, 6, 5, 8, 11]`, `target = 14`):

| i | arr[i] | more = 14 - arr[i] | `more` map mein ? | Map ab |
|---|--------|--------------------|-------------------|--------|
| 0 | 2 | 12 | Nahi | {2:0} |
| 1 | 6 | 8 | Nahi | {2:0, 6:1} |
| 2 | 5 | 9 | Nahi | {2:0, 6:1, 5:2} |
| 3 | 8 | 6 | **Haan**, index 1 | return `{1, 3}` |

Yaani jab `8` par pahunche, to humein `6` chahiye tha (`14 - 8 = 6`), aur wo map mein pehle se tha (index `1`). To answer `{1, 3}`.

**C++ (variety 1: YES / NO):**

```cpp
string twoSum(vector<int> &arr, int target) {
    unordered_map<int, int> mpp;
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        int num = arr[i];
        int moreNeeded = target - num;
        if (mpp.find(moreNeeded) != mpp.end()) {
            return "YES";
        }
        mpp[num] = i;
    }
    return "NO";
}
```

**C++ (variety 2: indices):**

```cpp
vector<int> twoSum(vector<int> &arr, int target) {
    unordered_map<int, int> mpp;
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        int num = arr[i];
        int moreNeeded = target - num;
        if (mpp.find(moreNeeded) != mpp.end()) {
            return {mpp[moreNeeded], i};
        }
        mpp[num] = i;
    }
    return {-1, -1};
}
```

**Java (variety 2):**

```java
static int[] twoSum(int[] arr, int target) {
    HashMap<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < arr.length; i++) {
        int moreNeeded = target - arr[i];
        if (map.containsKey(moreNeeded)) {
            return new int[]{map.get(moreNeeded), i};
        }
        map.put(arr[i], i);
    }
    return new int[]{-1, -1};
}
```

> [!DANGER]
> `mpp[num] = i` **check ke baad** likhna, pehle nahi. Agar pehle store kar diya to element khud ko hi partner bana lega. Example: `arr = [4, 5]`, `target = 8`. Pehle store karne par `4` ke liye `more = 4` map mein mil jaayega (khud `4`!) aur galat `YES` aa jaayega. Sahi answer `NO` hai, kyunki ek hi element ko do baar use nahi kar sakte.

> [!NOTE]
> Duplicates sahi chalte hain. `arr = [3, 3]`, `target = 6`: pehle `3` map mein store hua (index 0), dusre `3` ke liye `more = 3` mil gaya, answer `{0, 1}`.

**Complexity:**

| Map ka type | TC | Kyu |
|-------------|----|-----|
| `map` (ordered) | O(N log N) | Har find / insert mein O(log N) lagta hai |
| `unordered_map` | O(N) **average** | Har find / insert average O(1) |
| `unordered_map` (worst) | O(N²) | Bahut saare collisions hone par |

- **SC:** O(N), kyunki map mein worst case mein saare elements store honge

> [!WARNING]
> Ye **do alag cheezein** hain, ek hi nahi: `map` ka **hamesha** O(N log N) hai, aur `unordered_map` ka **average** O(N) hai (worst O(N²), jo bahut kam hota hai). Isliye `map` aur `unordered_map` ko ek hi complexity mat likhna.

> [!WARNING]
> Kyu ye bhi final nahi (variety 1 ke liye): ye O(N) extra space leta hai. Agar sawaal bole ki **bina map ke** solve karo, ya extra space kam rakhni ho, to next approach use hoti hai.

## 3. Optimal (variety 1): Sort + Two Pointers

> [!NOTE]
> Ye approach sirf **variety 1 (YES / NO)** ke liye optimal maani jaati hai. Variety 2 ke liye kya karna hai wo neeche alag section mein hai.

**Idea:** Array ko **sort** kar do. Phir ek pointer `left` sabse chhote element par (`0`) aur ek pointer `right` sabse bade element par (`n-1`) rakho. Dono ka sum dekho:

| Sum kaisa hai | Kya karo | Kyu |
|---------------|----------|-----|
| `sum == target` | `YES` return karo | Pair mil gayi |
| `sum < target` | `left++` | Sum chhota hai, to ek **bada** element chahiye. `right` pehle se sabse bada bacha hai, to ab `left` wale element ke paas koi partner nahi bacha. Use aage badha do |
| `sum > target` | `right--` | Sum bada hai, to ek **chhota** element chahiye. `left` pehle se sabse chhota bacha hai, to `right` wale element ke liye koi partner nahi bacha. Use peeche le aao |

```mermaid
flowchart TD
  S["Sort karo<br/>left = 0, right = n-1"] --> W{"left < right ?"}
  W -- Haan --> C["sum = arr[left] + arr[right]"]
  C --> Q{"sum kaisa hai ?"}
  Q -- "sum == target" --> Y["return YES"]
  Q -- "sum < target" --> L["left++"]
  Q -- "sum > target" --> R["right--"]
  L --> W
  R --> W
  W -- Nahi --> N["return NO"]
```

**Dry run:** sort ke baad `arr = [2, 5, 6, 8, 11]`, `target = 14`

```text
index :   0    1    2    3    4
        +----+----+----+----+----+
value : |  2 |  5 |  6 |  8 | 11 |
        +----+----+----+----+----+
          L                   R
```

| left | right | arr[left] + arr[right] | Compare | Action |
|------|-------|------------------------|---------|--------|
| 0 (2) | 4 (11) | 13 | 13 < 14 | `left++` |
| 1 (5) | 4 (11) | 16 | 16 > 14 | `right--` |
| 1 (5) | 3 (8) | 13 | 13 < 14 | `left++` |
| 2 (6) | 3 (8) | 14 | 14 == 14 | **YES** |

**C++:**

```cpp
string twoSum(vector<int> &arr, int target) {
    int n = arr.size();
    sort(arr.begin(), arr.end());
    int left = 0, right = n - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) return "YES";
        else if (sum < target) left++;
        else right--;
    }
    return "NO";
}
```

**Java:**

```java
static String twoSum(int[] arr, int target) {
    int n = arr.length;
    Arrays.sort(arr);
    int left = 0, right = n - 1;
    while (left < right) {
        int sum = arr[left] + arr[right];
        if (sum == target) return "YES";
        else if (sum < target) left++;
        else right--;
    }
    return "NO";
}
```

- **TC:** O(N log N) sort ke liye + O(N) two pointers ke liye = **O(N log N)** (bada term hi count hota hai)
- **SC:** O(1) (array ko usi mein sort kar rahe hain, extra map nahi)

> [!WARNING]
> Is approach mein **sort** pehle karna zaroori hai. Bina sort ke "sum chhota to `left++`, bada to `right--`" wali logic kaam hi nahi karti.

> [!WARNING]
> **Hashing** ka time (O(N) average) isse tez hai, aur two pointers ka faayda **kam space** (O(1)) hai. Isliye two pointers ko "optimal" tab kehte hain jab O(1) space important ho ya sawaal bole ki map use mat karo.

## Variety 2 ke liye two pointers kyu nahi?

Sort karte hi elements ki **positions badal jaati hain**, to original indices kho jaate hain. Variety 2 mein original index chahiye.

Isko theek karne ke liye humein element ke saath uska index bhi rakhna padega, jaise `(2, 0)`, `(6, 1)`, ..., aur phir **un pairs ko sort** karna padega:

```cpp
vector<pair<int, int>> v;                         // (value, original index)
for (int i = 0; i < n; i++) v.push_back({arr[i], i});
sort(v.begin(), v.end());                         // value ke hisaab se sort
// phir wahi left / right wala loop, aur match milne par
// return {v[left].second, v[right].second};
```

Ye chalta hai, par:

| | TC | SC |
|--|----|----|
| Variety 2 + two pointers | O(N log N) | O(N), pairs ka extra array |
| Variety 2 + hashing | O(N) average | O(N) |

Space dono ka same hai (O(N)), aur time hashing ka behtar hai. Isliye **variety 2 mein hashing (better) hi best rehta hai**, aur wahi use karte hain.

> [!NOTE]
> Is tareeke se jo indices milte hain wo kisi bhi order mein ho sakte hain (jaise `{3, 1}`). LeetCode mein "answer kisi bhi order mein return kar sakte ho" likha hai, to wahan koi dikkat nahi. Dusre platform par statement mein dekh lena ki order matter karta hai ya nahi.

## LeetCode 1 ki khaas baatein

LeetCode ke statement ke hisaab se:

- Har input ka **exactly ek** valid answer hota hai
- Ek hi element ko do baar use nahi kar sakte
- Constraints: `2 <= n <= 10^4`, `-10^9 <= nums[i], target <= 10^9`
- Answer kisi bhi order mein de sakte ho
- Follow-up mein poocha hai ki `O(n²)` se behtar algorithm banao, yaani **hashing (better)** is follow-up ka sabse seedha answer hai (sort + pairs wala tareeka bhi O(N log N) hai, par hashing O(N) average mein ho jaata hai)

Upar likha hua **hashing wala variety 2 code** seedha LeetCode ke function (`twoSum(vector<int>& nums, int target)`) mein chal jaata hai. `n >= 2` aur "ek valid answer hamesha hai" ki wajah se `{-1, -1}` wali line wahan kabhi chalti nahi, par rakhna safe hai.

> [!NOTE]
> Sum ki range `-2 x 10^9` se `2 x 10^9` tak ja sakti hai, jo `int` (lagbhag `±2.147 x 10^9`) ke andar fit ho jaati hai, isliye `int` kaafi hai, `long long` ki zaroorat nahi.

## Kyu ye approach?

- **Hashing:** Jab sawaal "jodi / partner dhoondho" ka ho, to `target - current` nikaal kar seedha lookup karo. Dhundne ka kaam O(N) se O(1) average ho jaata hai.
- **Two pointers:** Jab array **sorted** ho (ya sort kar sakte ho aur indices ki zaroorat nahi), to dono sire se andar ki taraf aao. Har step par ek pointer hat jaata hai, to ek hi pass kaafi hota hai.

## Comparison

| Approach | Variety | TC | SC | Verdict |
|----------|---------|----|----|---------|
| Brute (2 loops) | 1 aur 2 | O(N²) | O(1) | Bahut slow |
| Better (hashing, `unordered_map`) | 1 aur 2 | O(N) avg | O(N) | Tez, extra space leta hai |
| Optimal (sort + 2 pointers) | sirf 1 | O(N log N) | O(1) | Kam space, par indices nahi milte |

## Kaunsa kab use karein

```mermaid
flowchart TD
  A{"Variety kaunsi hai ?"} -- "2 (indices chahiye)" --> B["Hashing (Better)"]
  A -- "1 (YES / NO)" --> C{"Extra space allowed hai ?"}
  C -- Haan --> D["Hashing, O(N) time"]
  C -- "Nahi / bina map ke" --> E["Sort + Two Pointers"]
```

## Edge cases

- `n = 1`: koi pair banti hi nahi, `NO` (ya `{-1, -1}`)
- Ek hi element ko do baar use nahi kar sakte (`[4, 5]`, `target = 8` ka answer `NO`)
- Duplicates (`[3, 3]`, `target = 6`) sahi chalte hain
- Negative numbers: hashing aur two pointers dono mein sahi chalta hai
- Koi pair na mile: `NO` ya `{-1, -1}` return karo

> [!TIP]
> Ek line mein: **Hashing mein `target - arr[i]` map mein dhundo aur `arr[i]` ko check ke BAAD store karo. Two pointers mein sort karke sum chhota to `left++`, bada to `right--`.**