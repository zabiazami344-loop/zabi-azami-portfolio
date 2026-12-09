# Zabi Azami — Personal Portfolio (Full-Stack)

Premium personal portfolio website for **Zabi Azami** (Full-Stack Developer | Web & App Developer).

This project includes:
- **Frontend:** Vue 3 + Vite + Tailwind CSS (public portfolio + admin dashboard UI)
- **Backend:** Laravel REST API (auth, CRUD, validation, uploads)
- **Database:** MySQL (relational schema via Laravel migrations)

## Project Structure

```text
zabi-azami-portfolio/
├── frontend/   # Vue 3 SPA (public site + /admin)
├── backend/    # Laravel API + DB + uploads
└── README.md
```

## Requirements

- Node.js + npm
- PHP 8.3+
- Composer
- MySQL 8+
- Laragon (recommended on Windows) or equivalent local stack

> Note (Windows/Laragon): PHP/Composer/MySQL may not be in your terminal PATH. Use full Laragon paths if needed.

## 1) Backend Setup (Laravel)

From `backend/`:

```powershell
# Install dependencies (if needed)
composer install

# Create env file (if needed)
copy .env.example .env

# Generate app key (if needed)
php artisan key:generate
```

### Configure `.env`

Set these values in `backend/.env`:

```env
APP_NAME="Zabi Azami Portfolio"
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:5173

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=zabi_azami_portfolio
DB_USERNAME=root
DB_PASSWORD=

ADMIN_EMAIL=admin@zabiazami.local
ADMIN_PASSWORD=ChangeMe123!
```

### Create database (MySQL)

Create a database named `zabi_azami_portfolio` (utf8mb4).

```sql
CREATE DATABASE IF NOT EXISTS zabi_azami_portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Run migrations + seed

```powershell
php artisan migrate
php artisan db:seed
php artisan storage:link
```

### Start backend server

```powershell
php artisan serve --host=127.0.0.1 --port=8000
```

API base URL: `http://127.0.0.1:8000/api`

## 2) Frontend Setup (Vue)

From `frontend/`:

```powershell
npm install
```

Create/check `frontend/.env.development`:

```env
VITE_APP_NAME="Zabi Azami Portfolio"
VITE_API_URL=/api
```

Start frontend:

```powershell
npm run dev -- --host 0.0.0.0 --port 5173
```

Frontend URL on this computer: `http://127.0.0.1:5173`

To open the project on another device connected to the same Wi-Fi, find this computer's local IPv4 address and open `http://<computer-ip>:5173` on that device. The Vite dev server proxies `/api` requests to the local Laravel server. Allow Node.js/Vite through Windows Firewall on private networks if prompted.

## Admin Dashboard

- URL: `http://127.0.0.1:5173/admin/login`
- Default local seeded admin (change after setup):
  - Email: `admin@zabiazami.local`
  - Password: `ChangeMe123!`

Admin features:
- Dashboard overview
- Projects CRUD (image upload, featured/published)
- Skills & categories CRUD
- Services CRUD
- Profile editor + social links
- Contact messages inbox (read/delete)

## API Endpoints (summary)

### Public
- `GET /api/profile`
- `GET /api/skills`
- `GET /api/services`
- `GET /api/projects`
- `GET /api/projects/{slug}`
- `POST /api/contact`

### Admin (auth required)
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `GET /api/admin/me`
- `GET /api/admin/dashboard`
- `GET/PUT /api/admin/profile`
- `GET/POST/PUT/DELETE /api/admin/projects...`
- `GET/POST/PUT/DELETE /api/admin/skill-categories...`
- `GET/POST/PUT/DELETE /api/admin/skills...`
- `GET/POST/PUT/DELETE /api/admin/services...`
- `GET/PATCH/DELETE /api/admin/messages...`

## Security Notes

- Passwords are hashed (Laravel hashing).
- Admin routes are protected by Sanctum auth + admin middleware.
- Server-side validation is used for API inputs.
- Uploads are validated (image type/size).
- Contact endpoint is rate-limited.
- Do not commit real secrets. Use `.env` files locally.

## Development Notes

- Public frontend falls back to local placeholder data if API is unavailable.
- Project/portfolio content is editable through the admin dashboard.
- No fake projects/achievements were seeded.

## Online Deployment (Railway + Vercel)

The Laravel API and MySQL database run on Railway; the Vue frontend runs on Vercel. Do not upload `.env` files or commit production secrets.

### Railway API

1. Create a Railway project, add a MySQL service, and add this GitHub repository as a service with the root directory set to `backend/`.
2. Keep Railway's default PHP start command (Railpack runs PHP-FPM and Caddy). Set the build command to `php artisan storage:link --force` and the pre-deploy command to `php artisan migrate --force`.
3. Add a Railway volume mounted at `/app/storage/app/public` so project/profile images survive redeployments.
4. Configure the Laravel environment variables:
   - `APP_ENV=production`, `APP_DEBUG=false`
   - `APP_KEY` from `php artisan key:generate --show` (run locally; add the output only in Railway's Variables)
   - `APP_URL=https://<your-railway-domain>`
   - `FRONTEND_URL=https://<your-vercel-domain>`
   - `DB_CONNECTION=mysql` and `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` from Railway's MySQL service variables
   - `FILESYSTEM_DISK=public`, `LOG_CHANNEL=stderr`
   - `ADMIN_EMAIL` and a unique, strong `ADMIN_PASSWORD`
5. Generate a public Railway domain. Once the service is deployed, seed the initial admin and portfolio data **once** from the Railway service shell with `php artisan db:seed --force`. Do not repeat this after editing portfolio content, because the seeder restores the starter profile and service data.

### Vercel frontend

1. Import the same GitHub repository into Vercel and set the project root directory to `frontend/`. Vercel uses `npm run build` and the `dist` output.
2. Set the Vercel environment variable `VITE_API_URL` to `https://<your-railway-domain>/api`, then deploy.
3. Use the Vercel production URL as Railway's `FRONTEND_URL`. If you later add a custom domain, update `FRONTEND_URL` in Railway and `VITE_API_URL` in Vercel, then redeploy.

The Vercel rewrite keeps Vue routes such as `/admin/login` working on direct visits and refreshes. The API remains on Railway; GitHub itself does not host the Laravel backend or database.