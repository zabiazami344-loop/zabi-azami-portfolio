# Zabiullah Azami Portfolio

A frontend-only portfolio built with Vue 3, JavaScript, Vue Router, Tailwind CSS, and Vite.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

From the repository root:

```powershell
npm install --prefix frontend
npm run dev
```

The development server prints the local URL when it starts.

Build and preview the production site from the repository root:

```powershell
npm run build
npm run preview
```

## Project structure

```text
frontend/
  public/       Static public assets
  src/
    components/ Reusable portfolio sections and layout
    data/       Static portfolio content
    layouts/    Public site layout
    router/     Vue Router configuration
    views/      Public pages
```

The public portfolio reads its profile, skills, projects, and services from
`frontend/src/data/siteData.js`. The contact form prepares a message in the
visitor's email application; it does not send or store submissions. Set
`VITE_PUBLIC_EMAIL` in `frontend/.env` (or set the email in the profile data) to
configure the draft recipient.

Admin routes are disabled. The former admin source files are retained but are
not part of the public app. There is no backend, database, or secure browser-only
admin authentication in this project.

No Laravel/PHP backend folder or backend files were present in the inspected
repository, so no backend files were deleted.
