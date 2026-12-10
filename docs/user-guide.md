# Garden Tracker – dokumentacja użytkowa

## 1. Do czego służy aplikacja

Garden Tracker (Dziennik ogrodu) to aplikacja internetowa do planowania i prowadzenia prac w ogrodzie. Pozwala:

- założyć konto i się zalogować,
- prowadzić jeden lub kilka ogrodów,
- zapisać, jakie rośliny i w jakiej ilości rosną w każdym ogrodzie,
- planować prace ogrodnicze (np. przycinanie, podlewanie, koszenie) dla całego ogrodu lub wybranych roślin,
- śledzić prace w kalendarzu i na liście – z podziałem na zaległe i nadchodzące,
- usuwać ogrody, rośliny i prace.

Każdy użytkownik widzi tylko swoje ogrody, rośliny i prace.

Aplikację otwiera się w przeglądarce – przy uruchomieniu lokalnym pod adresem http://localhost:5173.

## 2. Strona główna i rejestracja

Strona główna przedstawia aplikację. Aby zacząć, kliknij **Get Started!** w prawym górnym rogu.

![Strona główna](screenshots/01-landing-page.webp)

Rejestracja:

1. Wpisz adres e-mail i hasło (**co najmniej 8 znaków**).
2. Kliknij **Register**. Przycisk **Reset** czyści formularz, a **Go Back** wraca na stronę główną.

![Rejestracja](screenshots/02-register.webp)

Po rejestracji zostajesz od razu zalogowany i przechodzisz do swoich ogrodów.

## 3. Logowanie i wylogowanie

1. Na stronie rejestracji kliknij **Login** pod napisem „Already have an account?” (albo wejdź na `/login`).
2. Wpisz e-mail i hasło, kliknij **Login**.

Przy błędnych danych pojawi się komunikat **„Wrong email or password.”**

Sesja jest ważna przez określony czas (domyślnie 1 godzinę). Po jej wygaśnięciu aplikacja sama przeniesie Cię do strony logowania.

Wylogowanie: przycisk **Log Out** w prawym górnym rogu albo **Log out** pod adresem e-mail w panelu bocznym.

## 4. Ekran ogrodu

Nowe konto nie ma jeszcze ogrodów – aplikacja proponuje utworzenie pierwszego:

![Brak ogrodów](screenshots/03-no-gardens.png)

Gdy masz już ogród, ekran wygląda tak:

![Ekran ogrodu](screenshots/05-garden-screen.png)

| Element | Opis |
|---|---|
| **Panel boczny** (po lewej) | Twój e-mail, lista ogrodów, przycisk **+** do dodania ogrodu. Panel można zwinąć ikoną obok logo. |
| **Calendar** | kalendarz prac wybranego ogrodu |
| **Tasks** | lista prac z ich liczbą i przyciskiem **Add task** |
| **Plants** | rośliny w ogrodzie |
| **Przycisk +** w prawym dolnym rogu | dodawanie rośliny |

## 5. Dodawanie ogrodu

1. Kliknij **Add garden** (na pustym ekranie) albo **+** obok napisu **Gardens** w panelu bocznym.
2. Wpisz nazwę ogrodu (maksymalnie 20 znaków).
3. Kliknij **Add garden**.

![Dodawanie ogrodu](screenshots/04-add-garden.png)

Nowy ogród pojawi się w panelu bocznym i zostanie od razu wybrany. Nazwy ogrodów jednego użytkownika nie mogą się powtarzać – przy próbie dodania drugiego ogrodu o tej samej nazwie pojawi się komunikat `Garden with name ... already exists`.

## 6. Wybór ogrodu

Kliknij nazwę ogrodu w panelu bocznym. Wybrany ogród jest wyróżniony pogrubieniem, a jego numer zapisuje się w adresie strony (`/garden?garden=1`), więc po odświeżeniu strony zostaje wybrany ten sam ogród. Po zalogowaniu wybierany jest pierwszy ogród z listy.

## 7. Usuwanie ogrodu

1. Najedź myszą na nazwę ogrodu w panelu bocznym – obok pojawi się ikona kosza.
2. Kliknij kosz.
3. Potwierdź przyciskiem **Delete garden** (albo zrezygnuj przyciskiem **Cancel**).

![Usuwanie ogrodu](screenshots/10-delete-garden.png)

**Uwaga:** usunięcie ogrodu usuwa na stałe także wszystkie jego rośliny i prace. Po usunięciu w rogu ekranu pojawi się komunikat „Garden deleted”.

## 8. Dodawanie rośliny

1. Wybierz ogród.
2. Kliknij **+** w prawym dolnym rogu.
3. Wypełnij formularz:
   - **Plant type** – gatunek z listy (50 gatunków, np. Rose, Tomato, Apple Tree, Lavender, Basil),
   - **Quantity** – liczba sztuk (co najmniej 1),
   - **Description** – opis, pole nieobowiązkowe.
4. Kliknij **Add plant**.

![Dodawanie rośliny](screenshots/06-add-plant.png)

Roślina od razu pojawi się w bloku **Plants** jako kafelek. Kafelek zawiera:

- ikonę zależną od rodzaju rośliny (kwiat, drzewo owocowe, warzywo, zioło itd.),
- nazwę gatunku,
- informację o pracach i kolorową kropkę:

| Kropka | Napis | Znaczenie |
|---|---|---|
| czerwona | `1 overdue task` | roślina ma zaległe prace |
| żółta | `2 upcoming tasks` | roślina ma zaplanowane prace |
| zielona | `No scheduled tasks` | brak prac |

## 9. Szczegóły i usuwanie rośliny

Kliknij kafelek rośliny. Otworzy się okno z:

- **Tasks** – listą prac dotyczących tej rośliny (z datą i stanem: Overdue / Upcoming) oraz przyciskiem **Add task**, który dodaje pracę od razu dla tej rośliny,
- **Schedule** – kalendarzem z zaznaczonymi dniami prac. Kliknięcie dnia pokazuje na liście tylko prace z tego dnia, a przycisk **Show all** przywraca pełną listę.

![Szczegóły rośliny](screenshots/07-plant-details.png)

**Usuwanie rośliny:** kliknij ikonę kosza obok nazwy rośliny, a następnie **Delete** (lub **Cancel**, aby zrezygnować).

Okno zamyka się krzyżykiem, klawiszem Esc albo kliknięciem obok.

## 10. Planowanie prac

1. W bloku **Tasks** kliknij **Add task**.
2. Wypełnij formularz:
   - **Task type** – rodzaj pracy; do wyboru 75 rodzajów w 15 kategoriach (kategoria jest podana w nawiasie, np. „Prune roses (Pruning and Shaping)”),
   - **Scheduled date and time** – data i godzina wykonania,
   - **Plants** – rośliny, których dotyczy praca. To pole pojawia się tylko dla prac wykonywanych przy roślinach (np. przycinanie, zbiór warzyw). Należy zaznaczyć co najmniej jedną roślinę. Prace dotyczące całego ogrodu (np. koszenie trawnika, podlewanie rabat) nie wymagają wyboru roślin.
3. Kliknij **Add task**.

![Dodawanie pracy](screenshots/11-add-task.png)

Nowa praca od razu pojawi się na liście prac, w kalendarzu i na kafelkach roślin, których dotyczy.

Pracę dla konkretnej rośliny można też dodać z okna szczegółów rośliny – wtedy roślina jest wybrana automatycznie, a lista zawiera tylko prace wykonywane przy roślinach.

## 11. Lista prac i kalendarz

### Lista prac

Blok **Tasks** pokazuje wszystkie prace wybranego ogrodu, posortowane według daty. Przy każdej pracy widać:

- nazwę pracy,
- kategorię oraz rośliny, których dotyczy (albo **Garden task** – praca dla całego ogrodu),
- stan: **Overdue** (termin minął, kolor czerwony) albo **Upcoming** (zaplanowana),
- datę.

**Usuwanie pracy:** kliknij ikonę kosza przy pracy, a następnie **Delete** (lub **Cancel**).

![Usuwanie pracy](screenshots/09-delete-task.png)

### Kalendarz

Blok **Calendar** pokazuje miesiąc z zaznaczonymi pracami:

- **czerwona kropka** – dzień z zaległymi pracami,
- **żółta kropka** – dzień z zaplanowanymi pracami,
- dzisiejsza data jest wyróżniona szarym tłem.

Po najechaniu myszą na dzień pojawia się podpowiedź z nazwami prac i godzinami. Strzałki obok nazwy miesiąca przełączają miesiące.

![Podpowiedź w kalendarzu](screenshots/08-calendar-tooltip.png)

