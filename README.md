# Nepal Explorer

Nepal Explorer is a tourism web platform for international visitors to Nepal (final year project).

- `backend/` — Laravel 11 REST API with MySQL and Laravel Sanctum token authentication
- `frontend/` — React single-page app built with Vite, React Router, Axios, and Tailwind CSS
- `nepal_explorer_schema.sql` — canonical database schema (source of truth)
- `AGENTS.md` — project conventions and design system tokens

## Prerequisites

- PHP 8.2+ with the `pdo_mysql` extension and Composer
- MySQL 8+
- Node.js 20+ and npm

## Backend setup (Laravel API)

```bash
cd backend
composer install
```

If Composer blocks the locked Laravel 11 packages because Laravel 11 is past its security support window, use:

```bash
composer install --no-blocking
```

Create the environment file and application key:

```bash
cp .env.example .env
php artisan key:generate
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

After copying, `.env.example` is already configured for the local MySQL database `nepal_explorer` with username `root` and an empty password. Fill in `DB_PASSWORD` in `backend/.env` with your MySQL root password.

Start MySQL, then create the database and tables by importing the canonical schema. Run this from the project root:

```bash
mysql -u root -p -e "source nepal_explorer_schema.sql"
```

Then, from `backend/`, run the Sanctum personal access tokens migration:

```bash
php artisan migrate --path=database/migrations/2026_12_19_163136_create_personal_access_tokens_table.php
```

Start the API server:

```bash
php artisan serve
```

The API runs at `http://localhost:8000` (API routes are under `/api`). CORS allows requests from `http://localhost:5173` (configurable via `FRONTEND_URL` in `backend/.env`).

## Frontend setup (React + Vite)

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The React app runs at `http://localhost:5173`.

Useful frontend scripts:

```bash
npm run build
npm run lint
npm run preview
```

## Design system

Tailwind tokens are defined in `frontend/tailwind.config.js`:

| Token | Value |
| --- | --- |
| Primary | `#1B3A5C` |
| Accent | `#C8102E` |
| Gold | `#E0A030` |
| Background | `#F7F5F0` |
| Surface | `#FFFFFF` |
| Body text | `#1F2933` |

Headings use Poppins (`font-heading`) and body text uses Inter (`font-body`). Cards use the `rounded-card` (`12px`) radius.

## Security

- Never commit `.env` files or real credentials; only `.env.example` files with placeholders belong in git.
- Store passwords hashed and keep API token authentication on the server side.
