# Start Here

Ye tumhara DSA notes ka ghar hai. Sidebar **apne aap** `notes/` folder se banta hai.

## Naya note kaise banaye

`notes/` ke andar koi bhi folder ya `.md` file banao (chaaho to `notes/_template/problem-template.md` copy kar lo). Local preview (`npm start` ya `npm run watch`) mein 1-2 second mein sidebar mein aa jaayegi.

## Naming ke rules

| Tum likhte ho | Sidebar mein dikhta hai |
|---------------|-------------------------|
| Folder `03-arrays` | Arrays |
| Folder `binary-search` | Binary Search |
| File ka pehla `# Heading` | Wahi heading, title ban jaata hai |

- Numbers (`01-`, `02-`) se **order** tay hota hai, par dikhte nahi
- Folder ke andar folder bana sakte ho (jaise `03-arrays/medium/`)
- `_` se shuru hone wale folder/file (jaise `_template`) sidebar mein nahi dikhte

> [!TIP]
> Kuch bhi save karte hi page khud refresh ho jaata hai, to ek side editor aur ek side browser rakh kar likho.

## Markdown ke extras

> [!NOTE]
> Callouts: `[!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!DANGER]`

```mermaid
flowchart LR
  A[Brute] --> B[Better] --> C[Optimal]
```
