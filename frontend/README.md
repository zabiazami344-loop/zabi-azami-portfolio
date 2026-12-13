# Frontend

Vue 3 single-page portfolio using JavaScript, Vue Router, Tailwind CSS 4, and Vite.

Install dependencies and run the development server from this directory:

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

Portfolio content is maintained in `src/data/siteData.js`. The contact form
opens a prefilled email draft when `VITE_PUBLIC_EMAIL` is configured in `.env`
or a public email address is set in `src/data/siteData.js`. Admin routes are
intentionally disabled in this frontend-only version.
