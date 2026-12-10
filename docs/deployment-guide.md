# Garden Tracker – dokumentacja wdrożeniowa

## 1. Opis systemu

Garden Tracker składa się z trzech części:

| Część | Technologia | Port | Folder w repozytorium |
|---|---|---|---|
| Baza danych | PostgreSQL 16 (Docker) | 5432 | – |
| Backend (REST API) | Java 17, Spring Boot 4.1 | 8080 | `garden-tracker-backend` |
| Frontend | React 19, TypeScript, Vite 8 | 5173 | `garden-tracker-ui/app` |

Frontend przekazuje wszystkie zapytania `/api/...` do backendu (proxy w `vite.config.ts`). Backend łączy się z bazą i przy starcie sam tworzy tabele (migracje Flyway).

Repozytorium: https://github.com/YuriiLevchuk/garden-tracker

## 2. Wymagania

| Program | Wersja | Do czego |
|---|---|---|
| Git | dowolna | pobranie kodu |
| Docker Desktop | aktualna | baza danych i backend |
| Node.js | 20 lub nowszy | frontend |
| JDK | 17 lub nowszy | tylko przy uruchamianiu backendu bez Dockera i do testów |

Wolne porty: **5432**, **8080**, **5173**.

## 3. Pobranie kodu

```bash
git clone https://github.com/YuriiLevchuk/garden-tracker.git
cd garden-tracker
```

## 4. Konfiguracja – plik `.env`

W folderze `garden-tracker-backend` należy utworzyć plik `.env`:

```env
POSTGRES_DB=garden_tracker
POSTGRES_USER=garden
POSTGRES_PASSWORD=<hasło do bazy>
JWT_SECRET=<losowy tekst, co najmniej 32 znaki>
JWT_EXPIRATION=1h
```

| Zmienna | Opis |
|---|---|
| `POSTGRES_DB` | nazwa bazy danych |
| `POSTGRES_USER` | użytkownik bazy |
| `POSTGRES_PASSWORD` | hasło użytkownika bazy |
| `JWT_SECRET` | klucz do podpisywania tokenów logowania; **co najmniej 32 znaki** (256 bitów) |
| `JWT_EXPIRATION` | czas ważności tokenu, np. `1h`, `30m` |

## 5. Uruchomienie backendu i bazy (Docker)

1. Uruchom Docker Desktop.
2. W folderze `garden-tracker-backend`:

```bash
docker compose up -d --build
```

Uruchamiają się dwa kontenery:

| Kontener | Opis |
|---|---|
| `postgres-db` | baza PostgreSQL, dane w wolumenie `postgres_data` |
| `spring-boot-app` | backend; startuje, gdy baza jest gotowa |

Backend jest dostępny pod adresem http://localhost:8080.
Dokumentacja API (Swagger): http://localhost:8080/swagger-ui.html

### Zatrzymanie

```bash
docker compose down
```

Dane w bazie zostają zachowane. Polecenie `docker compose down -v` usuwa także bazę.

## 6. Uruchomienie frontendu

W folderze `garden-tracker-ui/app`:

```bash
npm install
npm run dev
```

Aplikacja: **http://localhost:5173**

Backend przyjmuje zapytania z adresów `http://localhost:5173` i `http://localhost:3000` (CORS), dlatego frontend uruchamiamy na jednym z tych portów.

### Wersja produkcyjna frontendu

```bash
npm run build
```

Gotowe pliki trafiają do folderu `dist/`. Podgląd zbudowanej wersji: `npm run preview`.

## 7. Uruchomienie backendu bez Dockera (opcjonalnie)

Potrzebna jest działająca baza PostgreSQL na `localhost:5432` (np. sam kontener bazy: `docker compose up -d postgres`) oraz plik `.env`. W folderze `garden-tracker-backend`:

```bash
sh mvnw spring-boot:run
```

Można też uruchomić klasę `GardenTrackerBackendApplication` z IntelliJ IDEA – plik `.env` jest wczytywany automatycznie.

## 8. Testy

Testy backendu (wymagają działającego Dockera – testy integracyjne uruchamiają własną bazę przez Testcontainers):

```bash
cd garden-tracker-backend
sh mvnw test
```

Backend posiada 155 testów automatycznych (kontrolery, serwisy, repozytoria, bezpieczeństwo i walidacja).

## 9. Baza danych i migracje

Tabele tworzą skrypty Flyway w `garden-tracker-backend/src/main/resources/db/migration` (`V1__...sql` – `V10__...sql`). Uruchamiają się automatycznie przy starcie backendu. Migracje wypełniają też słowniki: 15 kategorii prac, 50 gatunków roślin i 75 typów prac.

Podgląd bazy:

```bash
docker exec -it postgres-db sh -c 'psql -U $POSTGRES_USER -d $POSTGRES_DB'
```