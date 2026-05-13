# Aplikacja "Worklog" - dokumentacja

### Opis
Aplikacja przedstawia sobą system zarządzania czasowego zadaniami. Umożliwia tworzenie nowych użytkowników oraz, z poziomu użytkownika, tworzenie nowych zadań (logów).

### Wykorzystane mechanizmy
<ul>
    <li>Node.js</li>
    <li>Express</li>
    <li>Ejs</li>
    <li>MongoDB</li>
    <li>Mongoose</li>
</ul>

<b>Dodatkowe mechanizmy użyte w aplikacji:</b> 
<ul>
    <li>Layouts - dla ułatwienia budowy stron aplikacji.</li>
    <li>Sessions - dla uwierzytelnienia użytkowników.</li>
</ul>

## Instrukcja uruchomienia
1. W terminalu przejdź do katalogu, gdzie chcesz sklonować projekt:
    ```
    cd /place/to/clone/your/project
    ```

2. Sklonuj projekt na swój komputer:
    ```
    git clone <repo-url>
    ```

3. Przejdź do katalogu właśnie zainstalowanego projektu:
    ```
    cd <project-name>
    ```

4. Utwórz plik ```.env``` za pomocą następnego polecenia:
    ```
    cp .env.example .env
    ```

5. Uruchom aplikację:
    ```
    docker compose up
    ```

<b>Ważne!</b> Jeżeli chcesz zatrzymać aplikację, należy albo wcisnąć ```Ctrl+C``` <b>jeden</b> lub <b>dwa</b> razy LUB wykonać w terminalu polecenie: ```docker compose down```. Uruchomienie ponowne aplikacji można wykonać za pomocą komendy opisanej w pkt. 4 instrucji uruchomienia.

## Ścieżki aplikacji

### Ścieżki autoryzacji (```/auth/...```)
| Ścieżka | Metoda | Przeznaczenie |
|---------|--------|---------------|
| ```/login``` | GET | Strona do logowania |
| ```/login``` | POST | Proces logowania |
| ```/logout``` | GET | Wylogowywanie użytkownika |

### Ścieżki zarządzania użytkownikami (```/admin/...```)
| Ścieżka | Metoda | Przeznaczenie |
|---------|--------|---------------|
| ```/``` | GET | Strona zarządzania użytkownikami wraz z wyświeltanymi aktywnymi logami |
| ```/add``` | POST | Proces dodawania nowego użytkownika |
| ```/delete``` | POST | Proces usuwania użytkownika |


### Ścieżki aktywnych logów (```/dashboard/...```)
| Ścieżka | Metoda | Przeznaczenie |
|---------|--------|---------------|
| ```/``` | GET | Strona wszystkich aktywnych logów |


### Ścieżki zarządzania logami (```/worklogs/...```)
| Ścieżka | Metoda | Przeznaczenie |
|---------|--------|---------------|
| ```/``` | GET | Strona zarządzaniem logami |
| ```/start``` | POST | Proces rozpoczęcia logu |
| ```/close``` | POST | Proces zamknięcia logu |
| ```/history``` | GET | Strona historii zakończonych logów |

## Konfiguracja

### Zmienne środowiskowe

Zmienne środowiskowe potrzebne do uruchomienia aplikacji:
<ul>
    <li>PORT</li>
    <li>APP_NAME</li>
    <li>SESSION_SECRET</li>
    <li>MONGO_URI</li>
</ul>

## Licencja

Licencja zawarta jest w pliku [LICENSE](LICENSE)