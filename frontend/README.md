# enayat.in

React + Vite portfolio in the "Kinetic Swiss Ledger" design (Hanken Grotesk, JetBrains Mono, hairline grid).

- All copy lives in `src/data/content.ts`. Every claim comes from the April 2026 resume.
- Entries marked EDIT in that file are wording drafted around resume lines. Check them.
- Thesis results: add measured numbers to `thesis.results` and a results table appears. Empty hides it.
- Styles live in `src/index.css`. Design tokens are at the top, with a `[data-theme="dark"]` override block right below them.
- Dark mode follows the visitor's system setting on the first visit. The header toggle overrides it and is remembered in localStorage.
- Resume PDF is `public/Md_Enayat_Ansari_Resume.pdf`. Replace it when the resume changes.

    npm install
    npm run dev
    npm run build   # type-check + production build to dist/
