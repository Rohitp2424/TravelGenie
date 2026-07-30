# TripVibe Backend — AI Trip Planning & Booking System

A complete, production-ready Spring Boot 3 / Java 17 REST API backend.
**No Lombok** — every entity/DTO uses plain, explicit getters/setters/constructors,
so the project compiles with zero annotation-processor magic and is easy to read,
debug, and extend.

---

## 1. Tech Stack

| Layer | Choice |
|---|---|
| Language | Java 17 |
| Framework | Spring Boot 3.3.2 |
| Security | Spring Security 6 + JWT (jjwt 0.12.5) |
| Persistence | Spring Data JPA (Hibernate) |
| Database | H2 (zero-setup default) or MySQL 8 (production) |
| Build | Maven |
| Docs | springdoc-openapi (Swagger UI) |
| Tests | JUnit 5 + Mockito |
| Container | Docker + docker-compose |

No Lombok, no MapStruct — mapping between entities and DTOs is done with plain,
readable mapper classes in `com.tripvibe.mapper`.

---

## 2. Easiest Way to Run (no MySQL install needed)

The project ships with an **H2 in-memory database profile active by default**,
so you can run it immediately with nothing installed except a JDK.

### Option A — IntelliJ IDEA

1. Open the `tripvibe-backend` folder in IntelliJ (`File → Open`).
2. Let Maven finish importing dependencies (bottom-right progress bar).
3. Open `src/main/java/com/tripvibe/TripVibeApplication.java`.
4. Click the green ▶ Run icon next to `public static void main`.
5. The app starts on **http://localhost:8080/api**.
6. Open Swagger UI: **http://localhost:8080/api/swagger-ui.html**

That's it — no database setup, no `.env` file, no extra steps. The H2 profile
(`application-h2.properties`) is active by default (`spring.profiles.active=h2`
in `application.properties`), auto-creates all tables on startup, and reseeds
`ROLE_ADMIN` / `ROLE_USER` every time.

You can also browse the H2 console at **http://localhost:8080/api/h2-console**
(JDBC URL: `jdbc:h2:mem:tripvibe`, user: `sa`, no password) to inspect data live.

### Option B — Command line (Maven wrapper)

```bash
cd tripvibe-backend
mvn spring-boot:run
```

### Option C — Docker (MySQL, production-like)

```bash
docker-compose up --build
```

This spins up MySQL 8 and the backend together, with the backend automatically
switching to the `mysql` profile. The app is available at
**http://localhost:8080/api**.

---

## 3. Switching to MySQL for local development

If you want to use a real MySQL instance instead of H2:

1. Install/start MySQL locally (or use Docker: `docker run -e MYSQL_ROOT_PASSWORD=root -p 3306:3306 mysql:8.0`).
2. Run with the `mysql` profile active:

   ```bash
   # macOS/Linux
   APP_PROFILE=mysql DB_USERNAME=root DB_PASSWORD=root mvn spring-boot:run

   # Windows (PowerShell)
   $env:APP_PROFILE="mysql"; $env:DB_USERNAME="root"; $env:DB_PASSWORD="root"; mvn spring-boot:run
   ```

   Or in IntelliJ: Run Configuration → Environment variables →
   `APP_PROFILE=mysql;DB_USERNAME=root;DB_PASSWORD=root`.

3. Hibernate will auto-create/update the schema (`ddl-auto=update`). The
   reference `sql/schema.sql` is provided if you prefer to provision manually.

All configuration is externalized via environment variables with sensible
defaults — see `src/main/resources/application*.properties`.

---

## 4. Project Structure

```
com.tripvibe
├── config              # SecurityConfig, OpenApiConfig, WebConfig, DataInitializer
├── controller           # 13 REST controllers (one per module)
├── dto
│   ├── request          # Request DTOs (validated with Bean Validation)
│   └── response          # Response DTOs (never expose entities directly)
├── entity                # 11 JPA entities
├── enums                 # RoleName, TripType, TripStatus, BookingType/Status,
│                          #   PaymentStatus, ExpenseCategory, NotificationType
├── exception              # Global exception handling + custom exceptions
├── mapper                 # Plain manual entity <-> DTO mappers (no MapStruct)
├── repository              # 11 Spring Data JPA repositories
├── security
│   ├── jwt                # JwtUtil (generate/validate/parse tokens)
│   ├── filter              # JwtAuthenticationFilter, JwtAuthenticationEntryPoint
│   └── service              # UserDetailsServiceImpl, UserPrincipal
├── service                  # 13 service interfaces
├── service.impl               # 13 service implementations
├── util                        # JWT/email/file/token/security helpers
└── TripVibeApplication.java     # main class
```

---

## 5. Modules Implemented

1. **Authentication** — register, login, JWT access+refresh tokens, logout,
   forgot/reset password, email verification, BCrypt hashing.
2. **User** — view/update profile, change password, upload profile image,
   delete account.
3. **Destinations** — admin CRUD, public browse, search/filter by country,
   budget range, and minimum rating (paginated).
4. **Trip Planner** — create/update/delete/duplicate/share trips.
5. **Itinerary** — day-by-day CRUD nested under a trip.
6. **Flights** — CRUD catalogue.
7. **Hotels** — CRUD catalogue.
8. **Bookings** — flight/hotel/trip bookings, payment confirmation,
   cancellation, booking history.
9. **Budget Tracker** — per-trip expense CRUD + computed summary
   (total/spent/remaining, broken down by category).
10. **Reviews** — destination & trip reviews, ratings, like counter.
11. **Notifications** — store, mark read, unread count, delete.
    Automatically triggered on booking create/cancel/confirm.
12. **AI Recommendations** — `AiRecommendationService` interface with a
    rule-based dummy implementation (top-rated / same-country matches).
    Swap in a real ML/AI-backed implementation later without touching
    controllers.
13. **Admin Dashboard** — aggregate stats, user management (enable/disable),
    with role-gated `/admin/**` routes.

---

## 6. Security Model

- Stateless JWT (no server-side sessions). Access token (default 1h) +
  refresh token (default 7 days), both configurable via env vars.
- Passwords hashed with BCrypt.
- Two roles: `ROLE_ADMIN`, `ROLE_USER`, seeded automatically on startup.
- Public endpoints: `/auth/**`, `GET /destinations/**`,
  `GET /reviews/destination/**`, Swagger UI, H2 console.
- `/admin/**` requires `ROLE_ADMIN`. All other endpoints require a valid
  Bearer token.
- To test as admin: register a normal user, then manually add the
  `ROLE_ADMIN` role to that user (e.g. via H2 console `INSERT INTO
  user_roles VALUES (<user_id>, 1)`), or seed an admin user via
  `DataInitializer`/SQL for your environment.

---

## 7. API Endpoint List (all prefixed with `/api`)

```
POST   /auth/register
POST   /auth/login
POST   /auth/refresh-token
POST   /auth/logout
POST   /auth/forgot-password
POST   /auth/reset-password
POST   /auth/verify-email?token=

GET    /users/me
PUT    /users/me
PUT    /users/me/change-password
POST   /users/me/profile-image
DELETE /users/me

POST   /destinations              (admin)
PUT    /destinations/{id}         (admin)
DELETE /destinations/{id}         (admin)
GET    /destinations/{id}
GET    /destinations
GET    /destinations/search?country=&minBudget=&maxBudget=&minRating=

POST   /trips
PUT    /trips/{id}
DELETE /trips/{id}
GET    /trips/{id}
GET    /trips/my-trips
POST   /trips/{id}/duplicate
GET    /trips/{id}/share

POST   /trips/{tripId}/itinerary
PUT    /trips/{tripId}/itinerary/{itineraryId}
DELETE /trips/{tripId}/itinerary/{itineraryId}
GET    /trips/{tripId}/itinerary

POST   /flights                   (admin)
PUT    /flights/{id}              (admin)
DELETE /flights/{id}              (admin)
GET    /flights/{id}
GET    /flights

POST   /hotels                    (admin)
PUT    /hotels/{id}               (admin)
DELETE /hotels/{id}               (admin)
GET    /hotels/{id}
GET    /hotels

POST   /bookings
GET    /bookings/{id}
GET    /bookings/history
PUT    /bookings/{id}/cancel
PUT    /bookings/{id}/confirm-payment

POST   /trips/{tripId}/expenses
PUT    /trips/{tripId}/expenses/{expenseId}
DELETE /trips/{tripId}/expenses/{expenseId}
GET    /trips/{tripId}/expenses
GET    /trips/{tripId}/expenses/summary

POST   /reviews
DELETE /reviews/{id}
GET    /reviews/destination/{destinationId}
GET    /reviews/trip/{tripId}
PUT    /reviews/{id}/like

GET    /notifications
PUT    /notifications/{id}/read
GET    /notifications/unread-count
DELETE /notifications/{id}

GET    /recommendations/for-me
GET    /recommendations/similar/{destinationId}

GET    /admin/dashboard/stats     (admin)
GET    /admin/users               (admin)
PUT    /admin/users/{id}/disable  (admin)
PUT    /admin/users/{id}/enable   (admin)
```

Full request/response examples for every endpoint are in the Postman
collection: `postman/TripVibe.postman_collection.json`.

---

## 8. Connecting Your Frontend

1. Base URL: `http://localhost:8080/api` (change `server.port` /
   `context-path` in `application.properties` if needed).
2. CORS is open (`allowedOriginPatterns: *`) for local development — restrict
   this to your actual frontend origin(s) in `SecurityConfig.corsConfigurationSource()`
   before deploying to production.
3. Auth flow:
   - `POST /auth/register` → `POST /auth/login` → store `accessToken` +
     `refreshToken` from the response (e.g. in memory + httpOnly cookie or
     secure storage).
   - Send `Authorization: Bearer <accessToken>` on every subsequent request.
   - When the access token expires (401), call `POST /auth/refresh-token`
     with the refresh token to get a new pair, then retry the original
     request.
4. Uploaded images (profile pictures, etc.) are served from
   `/api/uploads/<filename>` — use the returned `profileImageUrl` /
   `imageUrl` fields directly as `<img src>` values.
5. All list endpoints that support paging (destinations) return a Spring
   `Page` object: `{ content: [...], totalElements, totalPages, number,
   size, ... }`.

---

## 9. Running Tests

```bash
mvn test
```

Includes:
- Unit tests for `AuthServiceImpl` (registration success/duplicate-email)
  and `TripServiceImpl` (date validation, ownership checks) using JUnit 5 +
  Mockito.
- A Spring context-load integration test (`TripVibeApplicationTests`) that
  boots the full app against the H2 profile to catch any wiring errors.

---

## 10. Notes on Design Choices

- **No Lombok**: every entity/DTO has hand-written constructors and
  getters/setters. This avoids the annotation-processor step entirely and
  keeps the codebase readable in any IDE without a Lombok plugin.
- **No MapStruct**: mappers are plain static-method classes
  (`com.tripvibe.mapper.*`) — no code generation, no build-time surprises.
- **AI module**: implemented behind an interface
  (`AiRecommendationService`) with a working rule-based implementation
  today. Point a new `@Service` implementation at the same interface to
  plug in a real model later — no controller changes needed.
- **Mail**: `app.mail.enabled=false` by default, so registration/password-reset
  emails are simply logged to the console instead of requiring real SMTP
  credentials — the whole app runs out of the box. Set `MAIL_ENABLED=true`
  and provide `MAIL_USERNAME`/`MAIL_PASSWORD` to send real emails.

---

## 11. Environment Variables Reference

| Variable | Default | Purpose |
|---|---|---|
| `APP_PROFILE` | `h2` | `h2` or `mysql` |
| `SERVER_PORT` | `8080` | HTTP port |
| `JWT_SECRET` | (dev default) | **Change in production** |
| `JWT_ACCESS_EXP` | `3600000` (1h) | Access token TTL, ms |
| `JWT_REFRESH_EXP` | `604800000` (7d) | Refresh token TTL, ms |
| `DB_HOST` / `DB_PORT` / `DB_NAME` / `DB_USERNAME` / `DB_PASSWORD` | localhost/3306/tripvibe_db/root/root | MySQL profile only |
| `MAIL_ENABLED` | `false` | Set `true` to send real emails |
| `MAIL_HOST` / `MAIL_PORT` / `MAIL_USERNAME` / `MAIL_PASSWORD` | smtp.gmail.com/587/-/- | SMTP config |
| `UPLOAD_DIR` | `uploads` | Local folder for uploaded files |

---

Built as a complete, compilable, Lombok-free backend for the TripVibe final
year project. Every class listed in the original spec is present and wired
together — nothing is left as a TODO.
