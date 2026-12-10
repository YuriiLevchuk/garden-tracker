# Garden Tracker – dokumentacja techniczna

Garden Tracker (Dziennik ogrodu) to aplikacja internetowa do zarządzania ogrodem i planowania prac ogrodowych. Użytkownik zakłada konto, tworzy ogrody, dodaje do nich rośliny, planuje prace (dla całego ogrodu lub wybranych roślin) i śledzi je w kalendarzu.

Projekt zespołowy, Politechnika Częstochowska, Wydział Informatyki i Sztucznej Inteligencji, 2026/2027.
Zespół: Fabian Telęga (kierownik projektu, backend), Oleksandr Kovalenko (fullstack), Yurii Levchuk (frontend).

Ta strona opisuje architekturę systemu. Szczegółowy opis klas backendu znajduje się w zakładkach **Pakiety** i **Klasy**.

## 1. Architektura

```
Przeglądarka ──► Frontend (React, Vite :5173) ──/api──► Backend (Spring Boot :8080) ──► PostgreSQL :5432
```

- **Frontend** – aplikacja jednostronicowa (SPA). Komunikuje się z backendem wyłącznie przez REST API w formacie JSON.
- **Backend** – REST API z warstwami: kontroler → serwis → repozytorium → baza. Odpowiada za logikę, walidację i kontrolę dostępu.
- **Baza danych** – PostgreSQL; schemat tworzą migracje Flyway.

## 2. Technologie

| Warstwa | Technologie |
|---|---|
| Backend | Java 17, Spring Boot 4.1.1 (Web MVC, Data JPA/Hibernate, Security, Validation), Flyway, JJWT 0.13, Lombok, springdoc-openapi (Swagger), spring-dotenv |
| Testy backendu | JUnit, Mockito, Spring Boot Test, Testcontainers (PostgreSQL) |
| Frontend | React 19, TypeScript 6, Vite 8, React Router 7, Tailwind CSS 4, shadcn/ui (Base UI), lucide-react, react-day-picker + date-fns (kalendarz) |
| Infrastruktura | Docker, Docker Compose |

## 3. Struktura repozytorium

```
garden-tracker/
├── garden-tracker-backend/
│   ├── Dockerfile, docker-compose.yml, pom.xml
│   └── src/
│       ├── main/java/com/example/garden_tracker_backend/
│       │   ├── controller/   kontrolery REST, obsługa błędów
│       │   ├── dto/          obiekty żądań i odpowiedzi (rekordy Java)
│       │   ├── exception/    wyjątki aplikacji
│       │   ├── model/        encje JPA
│       │   ├── repository/   repozytoria Spring Data JPA
│       │   ├── security/     konfiguracja Spring Security, JWT, logowanie
│       │   └── service/      logika biznesowa (interfejs + implementacja)
│       ├── main/resources/   application.yml, db/migration (Flyway)
│       └── test/             testy jednostkowe i integracyjne
└── garden-tracker-ui/app/
    ├── vite.config.ts        proxy /api → localhost:8080, alias @ → src
    └── src/
        ├── app/App.tsx       routing
        ├── components/       Navbar, RequireAuth, komponenty UI (shadcn)
        ├── hooks/data/       operacje na danych: gardens/, plants/, tasks/
        ├── lib/api/          komunikacja z API
        └── pages/            strony: landing, auth (logowanie, rejestracja), garden
            └── garden/components/   CalendarBlock/, PlantsBlock/, TasksBlock/, TaskList, GardenBlock
```

## 4. Model danych

```
users 1───* gardens 1───* plants *───1 plant_types
  │            │            │
  │            │            *
  │            │     gardening_tasks_plants
  │            │            *
  │            │            │
  └──────* gardening_tasks *┘
                   │ *
                   1
          gardening_task_types *───1 categories
```

| Tabela | Kolumny | Opis |
|---|---|---|
| `users` | `id`, `email` (unikalny), `password` (hash BCrypt) | konta użytkowników |
| `gardens` | `id`, `name`, `user_id` | ogrody; nazwa unikalna w obrębie użytkownika (sprawdzane w serwisie); usunięcie ogrodu usuwa kaskadowo jego rośliny i prace |
| `plant_types` | `id`, `name` | słownik gatunków (50 pozycji) |
| `plants` | `id`, `quantity`, `description`, `garden_id`, `plant_type_id` | rośliny w ogrodzie |
| `categories` | `id`, `name` | kategorie prac (15 pozycji) |
| `gardening_task_types` | `id`, `name`, `interacts_with_plants`, `category_id` | słownik typów prac (75 pozycji) |
| `gardening_tasks` | `id` (UUID), `realization_time`, `user_id`, `garden_id`, `gardening_task_type_id` | prace ogrodowe z terminem wykonania |
| `gardening_tasks_plants` | `gardening_task_id`, `plant_id` | rośliny, których dotyczy praca; usuwane kaskadowo razem z pracą lub rośliną |

Migracje: `src/main/resources/db/migration/V1__...` – `V10__...`. Zmiany schematu wprowadzamy wyłącznie nowymi plikami migracji.

## 5. REST API

Pełna, aktualna specyfikacja: Swagger – `http://localhost:8080/swagger-ui.html` (JSON: `/v3/api-docs`).

| Metoda | Ścieżka | Autoryzacja | Opis | Odpowiedź |
|---|---|---|---|---|
| POST | `/api/users` | brak | rejestracja `{email, password}` | `201`, id użytkownika |
| POST | `/api/auth/login` | Basic (e-mail:hasło) | logowanie | `{token}` |
| GET | `/api/users` | JWT | zalogowany użytkownik | `{id, email}` |
| POST | `/api/gardens` | JWT | nowy ogród `{name}` | `201`, id ogrodu |
| GET | `/api/gardens` | JWT | ogrody użytkownika | `[{id, name}]` |
| GET | `/api/gardens/{id}` | JWT, właściciel | jeden ogród | `{id, name}` |
| DELETE | `/api/gardens/{id}` | JWT, właściciel | usunięcie ogrodu wraz z roślinami i pracami | `204` |
| POST | `/api/plants` | JWT, właściciel ogrodu | nowa roślina `{gardenId, plantTypeId, quantity, description?}` | `201`, id rośliny |
| GET | `/api/plants?garden_id=` | JWT, właściciel ogrodu | rośliny w ogrodzie | `[{id, quantity, description, plantType}]` |
| DELETE | `/api/plants/{id}` | JWT, właściciel | usunięcie rośliny | `204` |
| GET | `/api/plant-types` | JWT | słownik gatunków | `[{id, name}]` |
| POST | `/api/gardening-tasks` | JWT, właściciel ogrodu | nowa praca `{realizationTime, gardenId, gardeningTaskTypeId, plantIds}` | `201`, UUID pracy |
| GET | `/api/gardening-tasks?garden_id=` | JWT, właściciel ogrodu | prace w ogrodzie | `[{id, realizationTime, gardeningTaskType, category, plants}]` |
| DELETE | `/api/gardening-tasks/{id}` | JWT, właściciel | usunięcie pracy | `204` |
| GET | `/api/gardening-task-types` | JWT | słownik typów prac | `[{id, name, interactsWithPlants, category}]` |

### Walidacja (najważniejsze reguły)

| Pole | Reguła |
|---|---|
| `email` | wymagany, poprawny adres e-mail, unikalny |
| `password` | co najmniej 8 znaków |
| `name` (ogród) | niepusty, maks. 20 znaków, unikalny dla użytkownika |
| `quantity` (roślina) | wymagane, co najmniej 1 |
| `realizationTime` (praca) | data i czas ISO-8601 w UTC, np. `2026-12-10T09:00:00Z` |
| `plantIds` (praca) | wymagane; puste dla typów z `interactsWithPlants = false`, niepuste dla `true` |
| identyfikatory w ścieżce i parametrach | liczby ≥ 0 (UUID dla prac) |

### Błędy

Wszystkie błędy aplikacji i walidacji zwracają `400` z treścią:

```json
{ "message": "Garden with name Backyard already exists" }
```

Pozostałe kody: `401` – brak lub nieprawidłowy token / złe dane logowania, `403` – ogród/roślina/praca nie istnieje lub należy do innego użytkownika, albo zapytanie przyszło z niedozwolonego adresu (CORS).

## 6. Bezpieczeństwo

### Logowanie i tokeny JWT

1. Rejestracja: `POST /api/users`. Hasło jest zapisywane jako hash **BCrypt**.
2. Logowanie: `POST /api/auth/login` z nagłówkiem `Authorization: Basic base64(email:hasło)`. Spring Security sprawdza dane (`UserDetailsServiceImpl`), a `AuthController` zwraca token JWT.
3. Token (`JwtServiceImpl`): podpisany kluczem HMAC z `JWT_SECRET`, w polu `sub` zawiera id użytkownika, ważny przez `JWT_EXPIRATION`.
4. Kolejne zapytania: nagłówek `Authorization: Bearer <token>`. `JwtAuthenticationFilter` weryfikuje podpis i ważność, wczytuje użytkownika (`AppUserDetailsService`) i ustawia go w kontekście Spring Security. Nieprawidłowy token → `401`.

### Konfiguracja (`SecurityConfig`)

- dwa łańcuchy filtrów: `/api/auth/login` (Basic) i pozostałe ścieżki (JWT),
- bez sesji (`STATELESS`), CSRF wyłączony (API bez ciasteczek),
- bez logowania dostępne: `POST /api/users`, Swagger,
- CORS: `http://localhost:3000`, `http://localhost:5173`.

### Kontrola dostępu do danych

- listy ogrodów są filtrowane po zalogowanym użytkowniku,
- operacje na konkretnym ogrodzie, roślinie lub pracy są chronione adnotacją `@PreAuthorize`, która wywołuje metody `isOwnedByCurrentUser(...)` w serwisach (`GardenServiceImpl`, `PlantServiceImpl`, `GardeningTaskServiceImpl`),
- bieżącego użytkownika dostarcza `SecurityContextUserProvider` (interfejs `UserProvider`).

## 7. Backend – główne klasy

| Pakiet | Klasy | Odpowiedzialność |
|---|---|---|
| `controller` | `UserController`, `GardenController`, `PlantController`, `PlantTypeController`, `GardeningTaskController`, `GardeningTaskTypeController` | przyjmowanie żądań HTTP, walidacja (`@Valid`), autoryzacja (`@PreAuthorize`) |
| `controller` | `ApplicationExceptionHandler` | zamiana wyjątków na odpowiedzi `400 {message}` |
| `service` | `*Service` + `*ServiceImpl` | logika: tworzenie, pobieranie i usuwanie ogrodów, roślin i prac, sprawdzanie właściciela, mapowanie encji na DTO |
| `repository` | `*Repository` | dostęp do bazy (Spring Data JPA) |
| `model` | `User`, `Garden`, `Plant`, `PlantType`, `GardeningTask`, `GardeningTaskType`, `Category` | encje JPA |
| `dto` | `*Request`, `*Response` | kontrakt API |
| `exception` | `ApplicationException` i pochodne | błędy biznesowe, np. `GardenAlreadyExistsException` |
| `security` | `SecurityConfig`, `JwtService(Impl)`, `JwtAuthenticationFilter`, `AuthController`, `UserDetailsServiceImpl`, `AppUserDetailsService`, `SecurityContextUserProvider` | uwierzytelnianie i autoryzacja |

## 8. Frontend

### Routing (`app/App.tsx`)

| Ścieżka | Strona | Dostęp |
|---|---|---|
| `/` | `LandingPage` | publiczny |
| `/register` | `RegisterPage` | publiczny |
| `/login` | `LoginPage` | publiczny |
| `/garden` | `GardenPage` | tylko zalogowani (`RequireAuth`) |

### Warstwa API (`lib/api`)

| Plik | Odpowiedzialność |
|---|---|
| `shared/client.ts` | funkcja `request()` – wywołanie `fetch`, serializacja JSON, zamiana błędów HTTP na `ApiError` |
| `shared/error.ts` | klasa `ApiError` z rodzajem błędu (`network`, `unauthenticated`, `forbidden`, `validation`, `server` …) |
| `shared/helpers.ts` | `toBase64()` – kodowanie danych logowania (UTF-8) |
| `auth-api.ts` | `login`, `register`, `getCurrentUser`, `logout`; `apiFetch()` dołącza token do zapytań; przy `401` usuwa token i wysyła zdarzenie wygaśnięcia sesji |
| `shared/types.ts` | typ `User` |
| `garden-api.ts` | typy danych i funkcje dla wszystkich endpointów: ogrody (`getGardens`, `createGarden`, `deleteGarden`), rośliny (`getPlants`, `createPlant`, `deletePlant`, `getPlantTypes`), prace (`getGardeningTasks`, `createGardeningTask`, `deleteGardeningTask`, `getGardeningTaskTypes`) |

Token JWT jest przechowywany w `localStorage` pod kluczem `garden-tracker-token`.

### Hooki danych (`hooks/data`)

| Folder | Hooki | Opis |
|---|---|---|
| `gardens/` | `useGardens`, `useDeleteGarden` | lista ogrodów, usuwanie ogrodu |
| `plants/` | `usePlants(gardenId)`, `usePlantTypes(enabled)`, `useCreatePlant`, `useDeletePlant` | rośliny ogrodu, słownik gatunków, dodawanie i usuwanie |
| `tasks/` | `useGardeningTasks(gardenId)`, `useGardeningTaskTypes(enabled)`, `useCreateGardeningTask`, `useDeleteGardeningTask` | prace ogrodu, słownik typów prac, dodawanie i usuwanie |

Hooki pobierające dane przechowują stan ładowania i błędu oraz udostępniają `reload()`. Hooki zmieniające dane zwracają funkcję wykonującą operację i flagę `pending` (blokada przycisków w trakcie zapytania).

### Komponenty

| Komponent | Opis |
|---|---|
| `RequireAuth` | sprawdza zalogowanie (`GET /api/users`), przekazuje użytkownika do stron (`useOutletContext`), przekierowuje na `/login` |
| `Navbar` | górny pasek |
| `GardenPage` | panel boczny z ogrodami (dodawanie, wybór, usuwanie z potwierdzeniem) i trzy bloki: kalendarz, prace, rośliny; wybrany ogród w parametrze `?garden=` |
| `GardenBlock` | wspólna ramka bloku (karta z nagłówkiem i przyciskiem akcji) |
| `GardenCalendar` | kalendarz ogrodu; dni z zaległymi i nadchodzącymi pracami, lista prac dnia w podpowiedzi |
| `TaskList` | lista prac posortowana po dacie (stan Overdue/Upcoming, kategoria, rośliny), usuwanie z potwierdzeniem |
| `AddGardenDialog` | formularz dodawania ogrodu |
| `AddPlantButton`, `AddPlantForm` | formularz dodawania rośliny (gatunek, ilość, opis) |
| `AddTaskDialog`, `AddTaskForm` | formularz dodawania pracy; wybór roślin tylko dla typów z `interactsWithPlants`; może działać dla jednej, z góry wybranej rośliny |
| `PlantsBlock/PlantItem`, `PlantIcon` | kafelek rośliny z ikoną zależną od gatunku i stanem prac (kolorowa kropka) |
| `PlantDetailsDialog` | szczegóły rośliny: prace, kalendarz z filtrowaniem po dniu, usuwanie rośliny i prac |
| `Toaster` / `message` | komunikaty w rogu ekranu po operacjach (np. „Garden deleted”) |
