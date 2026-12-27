# 🪑 Next.js Server and Client Components, explained by furniture

Some furniture arrives assembled. Some arrives in a box, with a manual, forty screws and an Allen key. Server and Client Components are the same deal, except nobody ends up with a leftover screw. Usually. 🔩

This is the companion code for a (Portuguese) article on [psilva1982.dev](https://psilva1982.dev) about the server/client boundary in Next.js 16. The code is in English, the shop is in Portuguese, and the bookcase is imaginary. 😔

## 📦 What's in the box

| Piece | Kind | Why |
| --- | --- | --- |
| `src/app/page.tsx` | Server | Reads data, assembles the page |
| `src/features/shop/finish-picker.tsx` | Client | Remembers the chosen finish |
| `src/features/shop/text-zoom.tsx` | Client | Holds the zoom level, receives its content as `children` |
| `src/features/shop/manual.tsx` | It depends 👀 | No directive, so it follows whoever imports it |
| `src/features/shop/reviews.tsx` | Client | Reads a promise that started on the server |
| `src/features/shop/catalog.ts` | Server only | Knows what we pay the supplier 🤫 |

## 🔧 Assembly instructions

You need Node.js 22 or newer. No rubber mallet required.

```bash
npm install
npm run build
npm start
```

Then open:

- <http://localhost:3000>, the full product page
- <http://localhost:3000/assembled>, the manual rendered on the server and passed as `children`
- <http://localhost:3000/boxed>, the same manual, imported by a Client Component

The last two look identical. Open the Network tab, filter by JS and compare the weight. That difference is a Markdown library travelling to the browser for no good reason. 🚚

> Measure with the production build. `npm run dev` ships a lot of extra tooling and will make every page look guilty.

## 🧪 Quality control

```bash
npm test
```

It builds the shop, weighs both boxes and makes sure the supplier cost never leaves the server.

## ⚠️ Safety notice

Fix your bookcase to the wall. This one is not a joke, not even in the README.
