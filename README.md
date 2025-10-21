# Turbopack PostCSS `@value` Bug Reproduction

This repository demonstrates a bug in **Next.js (Turbopack)** where CSS Modules using the PostCSS `@value` syntax are **not correctly processed**.  
The same setup works as expected when using Webpack.

---

## 🧩 [The Issue](https://github.com/vercel/next.js/issues/85173)

When using `@value` in a CSS Module to define or import constants or class names:
- **Imported values** Turbopack leaves the raw token (e.g. `custom`) in the final CSS instead of resolving it.
- **Imported class names** Turbopack rename the imported class ignoring the original class name.

### ✅ Webpack output css
```css
/* /src/app/page.module.css */
  
.page_page__ZU32B {
    background: black;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    height: 100vh;
}

.page_greenify__ESLM3 {
    opacity: 1; /* otherwise this will be stripped out */
}


/* /src/app/redBg.module.css */

.redBg_redBg__7VTYH {
    height: 100px;
    width: 100px;
    background: #0c77f8;
    border: 1px #fff solid;
}

.page_greenify__ESLM3 .redBg_redBg__7VTYH {
    background-color: green;
}
```

### ❌ Turbopack output css
```css
/* [project]/src/app/page.module.css [app-client] (css) */
.page-module___8aEwW__page {
  background: black;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  height: 100vh;
  display: flex;
}

.page-module___8aEwW__greenify {
  opacity: 1;
}

/* [project]/src/app/redBg.module.css [app-client] (css) */
.redBg-module__mv2fOq__redBg {
  background: custom;
  border: 1px solid #fff;
  width: 100px;
  height: 100px;
}

.redBg-module__mv2fOq__greenify .redBg-module__mv2fOq__redBg {
  background-color: green;
}
```