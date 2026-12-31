# WebzoneBD IT Solution — Laravel 11 + MySQL Backend

Complete REST API backend structure mirroring the WebzoneBD IT Solution frontend data models.

## Folder Structure

- `config/database.php` — MySQL (`utf8mb4`, `strict`, `InnoDB`, native prepared statements)
- `config/cors.php` — Configured via `CORS_ALLOWED_ORIGINS` / `FRONTEND_URL`
- `config/sanctum.php` — Laravel Sanctum Bearer token authentication
- `database/migrations/` — Migrations for `users`, `password_reset_tokens`, `sessions`, `personal_access_tokens`, `products`, `product_reviews`, `services`, `coupons`, `orders`, `order_messages`, `tickets`, `ticket_replies`, `wishlists`, and `system_settings`
- `database/seeders/` — `DatabaseSeeder`, `UserSeeder`, `SystemSettingSeeder`, `CouponSeeder`, `ProductSeeder`, `ServiceSeeder`, `OrderSeeder`, and `TicketSeeder`
- `app/Models/` — Eloquent models with strict `$fillable` allowlists and relationships
- `app/Http/Middleware/EnsureRole.php` — Role-based access control middleware
- `app/Http/Controllers/Api/` — `AuthController`, `ProductController`, `ServiceController`, `OrderController`, `TicketController`
- `routes/api.php` — Versioned `/api/v1` endpoints

## Local Setup (MySQL)

1. Navigate into `laravel-backend/` and install dependencies:
   ```bash
   composer install
   ```
2. Copy `.env.example` to `.env` and generate the app key:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
3. Create your MySQL database (`webzonebd_it` with `utf8mb4_unicode_ci`) and fill in `.env`:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=webzonebd_it
   DB_USERNAME=your_mysql_user
   DB_PASSWORD=your_mysql_password

   ADMIN_SEED_NAME="WebzoneBD Super Admin"
   ADMIN_SEED_EMAIL=admin@webzonebd.com
   ADMIN_SEED_PASSWORD=use_a_strong_unique_password
   ```
4. Run migrations and seeders:
   ```bash
   php artisan migrate --seed
   ```
5. Start the API server:
   ```bash
   php artisan serve --port=8000
   ```

## Key API Endpoints (`/api/v1`)

- `GET /health` — Health check
- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `POST /auth/logout`
- `GET /products`, `GET /products/{slugOrId}` (plus staff `POST`, `PUT`, `DELETE`)
- `GET /services`, `GET /services/{slugOrId}` (plus staff `POST`, `PUT`, `DELETE`)
- `GET /orders`, `POST /orders`, `GET /orders/{order}`, `POST /orders/track` (plus staff `PATCH /orders/{order}/status`, `DELETE`)
- `GET /tickets`, `POST /tickets`, `GET /tickets/{ticket}`, `POST /tickets/{ticket}/replies` (plus staff `PATCH /tickets/{ticket}/status`)
