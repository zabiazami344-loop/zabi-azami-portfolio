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

Create/check `frontend/.env`:

```env
VITE_APP_NAME="Zabi Azami Portfolio"
VITE_API_URL=http://127.0.0.1:8000/api
```

Start frontend:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173
```

Frontend URL: `http://127.0.0.1:5173`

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