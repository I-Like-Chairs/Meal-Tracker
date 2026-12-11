# 🌮 Meal Tracker

Aplikacja webowa w Reakcie do planowania posiłków. Pozwala przeglądać przepisy z publicznego API TheMealDB, tworzyć listę zakupów z ich składników i rozpisywać dania w kalendarzu.

🔗 **Działająca wersja:** [WSTAW LINK](https://github.com/I-Like-Chairs/Meal-Tracker/edit/master/README.md)

![Strona główna](docs/screenshots/home.png)

---

## Spis treści

1. [Funkcje](#funkcje)
2. [Zrzuty ekranu](#zrzuty-ekranu)
3. [Instalacja i uruchomienie](#instalacja-i-uruchomienie)
4. [Konfiguracja](#konfiguracja)
5. [Struktura folderów](#struktura-folderów)
6. [Użyte biblioteki i technologie](#użyte-biblioteki-i-technologie)
7. [Schemat komponentów](#schemat-komponentów)
8. [Najważniejsze komponenty](#najważniejsze-komponenty)
9. [Co było najtrudniejsze](#co-było-najtrudniejsze)
10. [Znane błędy i ograniczenia](#znane-błędy-i-ograniczenia)
11. [Plany na przyszłość](#plany-na-przyszłość)
12. [Autor](#autor)

---

## Funkcje

- **Strona główna**
  - kafelki z szybkim przejściem do przepisów, listy zakupów i kalendarza (kafelek listy zakupów pokazuje liczbę pozycji),
  - „Dish of the moment”: losowe danie z przyciskiem „Draw another”,
  - kalkulator BMI z walidacją (przyjmuje też przecinek, np. `70,5`).
- **Przepisy**
  - lista dań pobierana z API według kategorii,
  - wyszukiwarka po nazwie,
  - zapamiętywanie wybranej kategorii i wpisanej frazy w `sessionStorage` (po powrocie ze szczegółów filtry zostają).
- **Szczegóły przepisu**
  - zdjęcie, kategoria i kuchnia, instrukcja przygotowania,
  - składniki z miniaturami,
  - kliknięcie składnika dodaje go do listy zakupów (bez duplikatów).
- **Lista zakupów**
  - odhaczanie kupionych pozycji,
  - oznaczanie ważnych pozycji gwiazdką (trafiają na górę listy),
  - usuwanie pozycji,
  - miniatury składników.
- **Kalendarz posiłków**
  - widok miesiąca z tygodniem zaczynającym się w poniedziałek i podświetleniem dzisiejszego dnia,
  - dodawanie własnych posiłków ręcznie,
  - dodawanie przepisów z listy i ze strony głównej wraz ze zdjęciem i linkiem do szczegółów,
  - usuwanie wpisów.
- **Motyw jasny / ciemny**
  - przełącznik w nawigacji,
  - przy pierwszej wizycie używane jest ustawienie systemu, potem zapisany wybór.
- **Responsywność**: layout dostosowuje się do telefonów (np. w kalendarzu na wąskich ekranach znikają zdjęcia).

Dane użytkownika (lista zakupów, kalendarz, motyw) są zapisywane w `localStorage` przeglądarki, więc aplikacja nie wymaga backendu ani logowania.

---

## Zrzuty ekranu

| Przepisy                                  | Szczegóły przepisu                                |
| ----------------------------------------- | ------------------------------------------------- |
| ![Przepisy](docs/screenshots/recipes.png) | ![Szczegóły](docs/screenshots/recipe-details.png) |

| Lista zakupów                                        | Kalendarz                                   |
| ---------------------------------------------------- | ------------------------------------------- |
| ![Lista zakupów](docs/screenshots/shopping-list.png) | ![Kalendarz](docs/screenshots/calendar.png) |

---

## Instalacja i uruchomienie

### Wymagania

- [Node.js](https://nodejs.org/) (zalecana aktualna wersja LTS)
- npm (instalowany razem z Node.js)
- Git

### Kroki

```bash
# 1. Sklonuj repozytorium
git clone https://github.com/TWOJ-LOGIN/NAZWA-REPOZYTORIUM.git

# 2. Wejdź do folderu projektu
cd NAZWA-REPOZYTORIUM

# 3. Zainstaluj zależności
npm install

# 4. Uruchom serwer deweloperski
npm run dev
```

Po uruchomieniu otwórz w przeglądarce adres wyświetlony w terminalu (domyślnie `http://localhost:5173`).

### Inne komendy

```bash
npm run build     # build produkcyjny do folderu dist/
npm run preview   # podgląd zbudowanej wersji
```

---

## Konfiguracja

**Żadna konfiguracja nie jest potrzebna.** Aplikacja korzysta z darmowego API [TheMealDB](https://www.themealdb.com/api.php) w trybie testowym. Klucz `1` jest już wpisany w adresach zapytań, więc nie trzeba zakładać konta, tworzyć pliku `.env` ani podawać własnego klucza. Wymagane jest tylko połączenie z internetem.

Używane endpointy:

| Endpoint                   | Do czego służy                                    |
| -------------------------- | ------------------------------------------------- |
| `random.php`               | losowe danie na stronie głównej                   |
| `categories.php`           | lista kategorii w filtrach                        |
| `filter.php?c={kategoria}` | dania z wybranej kategorii                        |
| `lookup.php?i={id}`        | pełne dane jednego przepisu                       |
| `list.php?i=list`          | lista wszystkich znanych składników (do miniatur) |

---

## Struktura folderów

```text
src/
├── main.jsx                  # punkt wejścia, owija aplikację w ThemeProvider
├── App.jsx                   # definicja tras (React Router)
├── App.css                   # style globalne (m.in. main, .Link)
├── index.css                 # zmienne CSS, motyw jasny/ciemny, typografia
├── context/
│   └── ThemeContext.jsx      # kontekst motywu (jasny/ciemny)
├── components/
│   ├── Layout.jsx            # nawigacja + <Outlet /> + stopka
│   ├── NavigationBar.jsx     # pasek nawigacji
│   ├── ThemeToggle.jsx       # przycisk zmiany motywu
│   ├── Footer.jsx            # stopka
│   ├── AddToCalendar.jsx     # wybór daty + dodanie dania do kalendarza
│   ├── BmiCalculator.jsx     # kalkulator BMI
│   ├── MealForm.jsx          # formularz ręcznego dodania posiłku
│   ├── CalendarDay.jsx       # pojedynczy dzień w kalendarzu
│   ├── RecipesFilters.jsx    # wyszukiwarka i wybór kategorii
│   ├── RecipesCard.jsx       # karta przepisu na liście
│   ├── IngredientItem.jsx    # składnik na stronie przepisu
│   ├── IngredientImage.jsx   # miniatura składnika (z obsługą błędów)
│   └── ShoppingListItem.jsx  # pozycja listy zakupów
└── pages/
    ├── Home.jsx / Home.css
    ├── Recipes.jsx / Recipes.css
    ├── RecipesDetails.jsx / RecipesDetails.css
    ├── ShoppingList.jsx / ShoppingList.css
    ├── Calendar.jsx / Calendar.css
    ├── About.jsx             # szkielet, na razie ukryty w nawigacji
    └── Contact.jsx           # szkielet, na razie ukryty w nawigacji
```

---

## Użyte biblioteki i technologie

| Biblioteka / technologia              | Dlaczego                                                                                                          |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **React**                             | budowa interfejsu z komponentów i zarządzanie stanem (`useState`, `useEffect`, `useContext`)                      |
| **Vite**                              | szybki serwer deweloperski i prosty build projektu                                                                |
| **React Router (`react-router-dom`)** | routing między stronami, trasa z parametrem `/recipes/:id`, wspólny layout przez `<Outlet />`                     |
| **TheMealDB API**                     | darmowe źródło przepisów, zdjęć i składników, bez konieczności tworzenia własnego backendu                        |
| **Context API**                       | współdzielenie motywu między nawigacją, stopką i przełącznikiem bez przekazywania propsów                         |
| **`localStorage` / `sessionStorage`** | trwały zapis listy zakupów, kalendarza i motywu (`localStorage`) oraz tymczasowy zapis filtrów (`sessionStorage`) |
| **Czysty CSS (zmienne CSS)**          | motyw jasny/ciemny przez zmienne i atrybut `data-theme`, bez dodatkowych bibliotek stylów                         |
| **Google Fonts (Ga Maamli)**          | wyróżniający font w nazwie aplikacji                                                                              |

---

## Schemat komponentów

```mermaid
flowchart TD
    main["main.jsx"] --> TP["ThemeProvider"]
    TP --> App["App (RouterProvider)"]
    App --> Layout

    Layout --> Nav["NavigationBar"]
    Layout --> Outlet["Outlet (aktualna strona)"]
    Layout --> Footer
    Nav --> TT["ThemeToggle"]

    Outlet --> Home
    Outlet --> Recipes
    Outlet --> RD["RecipeDetails"]
    Outlet --> SL["ShoppingList"]
    Outlet --> Cal["Calendar"]
    Outlet --> About
    Outlet --> Contact

    Home --> ATC1["AddToCalendar"]
    Home --> BMI["BmiCalculator"]

    Recipes --> RF["RecipesFilters"]
    Recipes --> RC["RecipeCard"]
    RC --> ATC2["AddToCalendar"]

    RD --> ATC3["AddToCalendar"]
    RD --> II["IngredientItem"]
    II --> IMG1["IngredientImage"]

    SL --> SLI["ShoppingListItem"]
    SLI --> IMG2["IngredientImage"]

    Cal --> MF["MealForm"]
    Cal --> CD["CalendarDay"]
```

### Przepływ danych między stronami

```mermaid
flowchart LR
    API[("TheMealDB API")]
    LS[("localStorage")]

    API -- "przepisy, składniki" --> RD["RecipeDetails"]
    RD -- "klik w składnik → shoppingList" --> LS
    LS -- "shoppingList" --> SL["ShoppingList"]
    LS -- "shoppingList (liczba)" --> Home
    ATC["AddToCalendar"] -- "calendar" --> LS
    LS -- "calendar" --> Cal["Calendar"]
```

Strony nie przekazują sobie danych przez propsy, bo są osobnymi trasami. Wspólnym „magazynem” jest `localStorage`, a każda strona odczytuje go przy montowaniu.

---

## Najważniejsze komponenty

### `ThemeProvider` (`context/ThemeContext.jsx`)

Trzyma aktualny motyw i funkcję `toggleTheme`. Przy pierwszej wizycie sprawdza `prefers-color-scheme`, potem korzysta z zapisanego wyboru. Ustawia atrybut `data-theme` na `<html>`, a zmienne CSS w `index.css` robią resztę.

```jsx
// main.jsx
<ThemeProvider>
  <App />
</ThemeProvider>;

// dowolny komponent
const { theme, toggleTheme } = useContext(ThemeContext);
```

### `AddToCalendar` (`components/AddToCalendar.jsx`)

Pole daty i przycisk, które zapisują wybrane danie w kalendarzu (`localStorage`, klucz `calendar`). Użyty w trzech miejscach: na stronie głównej, na kartach przepisów i na stronie szczegółów, dzięki czemu logika dodawania jest w jednym miejscu.

```jsx
<AddToCalendar meal={meal} />
// meal: obiekt z API (strMeal, strMealThumb, idMeal)
```

### `IngredientImage` (`components/IngredientImage.jsx`)

Wyświetla miniaturę składnika albo emoji 🍽️, jeśli obrazka nie ma. To najbardziej złożony element projektu, opisany w sekcji [Co było najtrudniejsze](#co-było-najtrudniejsze).

```jsx
<IngredientImage name="Chicken Breast" allIngredients={allIngredients} />
```

### `IngredientItem` (`components/IngredientItem.jsx`)

Kafelek składnika na stronie przepisu z miarą, nazwą i miniaturą. Kliknięcie wywołuje `onAdd`, a po dodaniu pojawia się ✓ i zmienia się styl.

```jsx
<IngredientItem
  item={{ id: 1, name: "Butter", measure: "2 tbsp" }}
  allIngredients={allIngredients}
  isAdded={isInShoppingList(item)}
  onAdd={addToShoppingList}
/>
```

### `ShoppingListItem` (`components/ShoppingListItem.jsx`)

Pozycja listy zakupów z checkboxem, miniaturą, gwiazdką „ważne” i przyciskiem usuwania. Komponent jest „głupi”: cały stan jest w `ShoppingList.jsx`, a komponent dostaje tylko funkcje zwrotne.

```jsx
<ShoppingListItem
  item={item}
  allIngredients={allIngredients}
  onToggleDone={toggleDone}
  onToggleImportant={toggleImportant}
  onDelete={deleteItem}
/>
```

### `CalendarDay` i `Calendar`

`Calendar.jsx` oblicza, ile pustych komórek trzeba dodać przed pierwszym dniem miesiąca (tak, żeby tydzień zaczynał się w poniedziałek), i renderuje siatkę z `CalendarDay`. Posiłki są przypisane do dni przez klucz daty w formacie `YYYY-MM-DD`.

```jsx
<CalendarDay
  day={12}
  meals={meals.filter((m) => m.date === "2026-12-12")}
  isToday={false}
  onDelete={deleteMeal}
/>
```

### `RecipesFilters` + `RecipeCard`

`RecipesFilters` to komponent kontrolowany (wartości i handlery przychodzą z `Recipes.jsx`). `RecipeCard` pokazuje zdjęcie, nazwę i `AddToCalendar` dla jednego dania.

---

## Co było najtrudniejsze

Najtrudniejszy był komponent **`IngredientImage`** oraz przygotowanie danych z API tak, żeby dało się użyć wyniku jednego zapytania w drugim.

### Problem

API TheMealDB nie zwraca składników jako listy. Zapytanie `lookup.php?i={id}` oddaje jeden płaski obiekt z polami `strIngredient1 … strIngredient20` i `strMeasure1 … strMeasure20`, z których część jest pusta. Do tego odpowiedź w ogóle nie zawiera adresów zdjęć składników. Obrazki leżą pod osobnym adresem, a ich nazwy plików trzeba zbudować samodzielnie.

### Jak to rozwiązałem

1. **Zamiana płaskiego obiektu na tablicę.** W `RecipesDetails.jsx` pętla `for` od 1 do 20 składa pola `strIngredientN` i `strMeasureN` w tablicę obiektów `{ id, name, measure }` i pomija puste składniki.
2. **Drugie zapytanie o słownik składników.** Endpoint `list.php?i=list` zwraca wszystkie składniki znane API. Pobieram go osobno (`allIngredients`) i przekazuję w dół jako prop.
3. **Dopasowanie składnika z przepisu do słownika.** Nazwy z przepisu i ze słownika różnią się wielkością liter i spacjami, więc porównuję je po `trim()` i `toLowerCase()`. Używam też `?.` (`item.strIngredient?.toLowerCase()`), bo część rekordów ze słownika może mieć puste pole.
4. **Budowa adresu obrazka.** Z dopasowanej nazwy robię nazwę pliku: małe litery, spacje zamienione na `_` (`"Chicken Breast"` → `chicken_breast`), i składam URL `…/images/ingredients/chicken_breast.png`.
5. **Obsługa braków.** Jeśli składnika nie ma w słowniku, albo plik się nie wczyta (`onError`), komponent pokazuje emoji 🍽️ zamiast zepsutego obrazka. Zapytanie o obrazek wysyłam tylko dla składników, które API faktycznie zna.
6. **To samo na liście zakupów.** Na liście zakupów zapisuję tylko `name` i `measure`, bez adresu obrazka, więc `ShoppingList.jsx` pobiera słownik składników ponownie, a `IngredientImage` odtwarza miniaturę z samej nazwy. Dzięki temu jeden komponent obsługuje oba miejsca.

```jsx
const found = allIngredients.find(
  (item) => item.strIngredient?.toLowerCase() === name.trim().toLowerCase(),
);

if (found === undefined || imageFailed) {
  return <span className="ingredient-placeholder">🍽️</span>;
}

const fileName = found.strIngredient.toLowerCase().replaceAll(" ", "_");
```

### Czego się nauczyłem

- Dane z zewnętrznego API rzadko mają kształt wygodny dla interfejsu i trzeba je przekształcić.
- Trzeba zakładać, że dane mogą być puste lub niespójne (wielkość liter, brakujące pola, nieistniejące pliki).
- Wynik jednego zapytania można wykorzystać w drugim dopiero po normalizacji danych po obu stronach.

---

## Znane błędy i ograniczenia

- **Brak obsługi błędów sieci.** Żadne z zapytań `fetch` nie ma `.catch()`. Przy braku internetu aplikacja nie pokaże komunikatu.
- **Możliwy błąd przy pustej odpowiedzi API.** Gdy `filter.php` nie zwróci żadnych dań, `data.meals` ma wartość `null`, a wywołanie `meals.filter(...)` w `Recipes.jsx` może wtedy przerwać renderowanie.
- **Globalna reguła `h1`.** Plik `RecipesDetails.css` zawiera regułę `h1`, która przez brak scopowania CSS w Vite działa na wszystkich stronach.
- **Licznik na stronie głównej.** Liczba pozycji listy zakupów jest czytana z `localStorage` przy renderze, bez reagowania na zmiany w innych kartach przeglądarki.
- **Dostępność.** Składniki na stronie przepisu to `div` z `onClick`, więc nie obsługują nawigacji klawiaturą. Przyciski ✕, ★ i 🗑️ nie mają `aria-label`.
- **Dane tylko lokalnie.** Lista zakupów i kalendarz żyją w `localStorage`, więc nie synchronizują się między urządzeniami, a wyczyszczenie danych przeglądarki je usuwa.
- **Nieużywany kod.** W `Recipes.jsx` została funkcja `addToCalendar` (logika jest teraz w komponencie `AddToCalendar`), a w `App.css` i `index.css` zostały pozostałości szablonu Vite.
- **Strony About i Contact** to na razie szkielety i nie ma ich w nawigacji.
- **Kalkulator BMI** ma charakter orientacyjny i nie zastępuje porady lekarza lub dietetyka.
- **Zakres danych.** TheMealDB w trybie testowym ma ograniczony zestaw przepisów, a część składników nie ma miniatur (wtedy pojawia się emoji).

---

## Plany na przyszłość

- Obsługa błędów i stanów ładowania (komunikaty, „skeletony”, ponowienie zapytania).
- Przeniesienie powtarzającej się logiki `localStorage` do własnego hooka (`useLocalStorage`) lub kontekstu, żeby strony odświeżały się na bieżąco.
- Jednorazowe pobieranie listy składników i współdzielenie jej przez kontekst zamiast dwóch osobnych zapytań.
- Dodawanie wszystkich składników przepisu do listy zakupów jednym kliknięciem oraz łączenie takich samych pozycji.
- Konta użytkowników i zapis danych na serwerze (synchronizacja między urządzeniami).
- Ulubione przepisy oraz własne przepisy użytkownika.
- Informacje o kaloriach i wartościach odżywczych, powiązane z kalkulatorem BMI.
- Eksport listy zakupów (drukowanie, wysyłka e-mailem lub SMS-em).
- Przeciąganie posiłków między dniami w kalendarzu.
- Poprawa dostępności (obsługa klawiatury, `aria-label`, kontrast).
- Uzupełnienie stron About i Contact oraz testy automatyczne (np. Vitest + React Testing Library).

---

## Autor

**Piotr Huras**, 2026
Dane o przepisach: [TheMealDB](https://www.themealdb.com/)
