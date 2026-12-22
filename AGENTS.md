# Powrót do Esencji · Beata Bartecka

Pierwsza wersja desktopowa PL i EN. Pracuj samodzielnie jako jeden agent. Użytkownik ceni zwięzły kod, mało zależności i zachowanie autorskich tekstów. Aktualizuj ten plik po zmianach architektury lub ustaleń.

## Stan po ostatnim przeglądzie

Użytkownik zaakceptował obecny wygląd desktopowy. Przy pracy nad mobile zachowaj go jako punkt odniesienia. W sekcji „Esencja” pozostaje `las.webp` (1880) zamiast paproci. Duży ślimak po spirali to `muszla.webp` (8128), a ślimak w „Ucz siebie” to `kwiat.webp` (2997). W tym drugim zachowaj ostatni, luźniejszy kadr przy niezmienionym rozmiarze ramki. Z oryginału `od klienta/Hero Page/untitled-2997-Edit kopia.jpg` wycięto 2390 × 3568 px od lewego górnego rogu i przeskalowano do szerokości 1350 px (WebP, jakość 88). CSS centruje zdjęcie. Skrypt budowania nie przetwarza grafik.

Ruch ma być subtelnym dodatkiem. W pierwszym widoku tekst i nawigacja są od razu dostępne. CSS przez 1,4 s animuje dwa płatki wyodrębnione z `esencja.webp`, po czym wyświetla cały oryginalny kolaż. Przy zmianie grafiki sprawdź proporcje 880 × 1324 i maski `clip-path` w `.collage`. W `site.js` dwa obserwatory `IntersectionObserver` sterują wejściami treści na głównej i w bio. Nagłówek, zdjęcie i tekst „Esencji” pojawiają się kolejno. Efekt można powtórzyć po przewinięciu w górę, gdy element znajdzie się co najmniej 80 px poniżej okna. Nie uzależniaj ich czasu od prędkości przewijania. Zachowaj czytelność bez JS i przy ograniczonym ruchu. Spirala ma osobne zachowanie.

## Start

- Uruchom `node build.mjs` z katalogu projektu. Wystarczy Node 22 lub nowszy, bez instalowania pakietów. Gotowe pliki HTML są już w katalogu projektu.
- Otwórz `public/index.html` bezpośrednio lub uruchom `python3 -m http.server 8000 --bind 127.0.0.1 --directory public`. Strony są pod `/`, `/en/`, `/o-mnie/` i `/en/about/`. Kontakt ma osobne strony `/kontakt/` i `/en/contact/`. Na głównej zostaje cytat z ODT i podpis po lewej oraz link Kontakt → po prawej. Na podstronie kontaktu formularz jest wyśrodkowany w pionie między złotymi liniami. Justuj akapity i zachowaj twarde spacje po jednoliterowych słowach dodawane przy budowaniu.
- Zmieniaj teksty w `src/pl.json` i `src/en.json`, wspólne szablony w `build.mjs`. Po zmianie przebuduj HTML. Pliki `public/style.css` i `public/site.js` edytuj bezpośrednio. Wygenerowane `index.html` zostaną nadpisane przy budowaniu.
- [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) przy wdrożeniu z Git wymaga wskazania katalogu wynikowego. Tu wybierz `public`, polecenie `node build.mjs`, bez presetu frameworka. Można też wgrać sam gotowy katalog `public`. Nigdy nie publikuj katalogu głównego z oryginałami klientki. Domena docelowa `beatabartecka.com` nie jest jeszcze podłączona.

## Kierunek i źródła

Punktem wyjścia jest [Julia Veela](https://www.juliaveela.com/) i jej [BIO](https://www.juliaveela.com/ber-6) w proporcji około 75%, reszta to [Apple](https://www.apple.com/). Wspólny motyw to duże zdjęcie, przestrzeń i oszczędna nawigacja. U Julii w nagłówku widać pismo proste i kursywę Orpheus Pro, a w biografii asymetrię obrazu i tekstu. Tu kursywa Cormorant Garamond wyróżnia osobistą część zdania, np. „poczuć siebie.”. Od Apple pochodzi pomysł jednego działania na widok i stopniowego odsłaniania treści. Zachowaj biel, ciemny tekst, botaniczną zieleń, róż w fotografiach i cienkie złote linie. Motyw muszli łączy kolaż, spiralę SVG i zdjęcie ślimaka. Beżowe makiety są wskazówką treściową.

- Materiały leżą lokalnie w `od klienta/`, pominiętym w Git. W `Hero Page/` są `Tekst hero page.odt` i `text hero page ENG.odt`. Obie wersje są autorskie i miejscami się różnią. Zachowaj słowa, interpunkcję i kolejność. Pominięto notatki dla projektanta, zdublowany tytuł spirali i znaki robocze. Przy rozbieżnościach tekst ODT ma pierwszeństwo przed makietą. `heading` dzieli zdanie na trzy wiersze.
- `O mnie/O mnie.odt` jest źródłem polskiego bio. Angielskie bio i kontakt są tłumaczeniami roboczymi. `bio` zawiera siedem bloków w kolejności czytania. Przy zmianach sprawdź podział w `biography()`. Kontakt z `kontkatk/Kontakt.png` ma nagłówek z briefu „Od spotkania wszystko się zaczyna”. Cytat końcowy pochodzi z ODT.
- `public/images/` zawiera zoptymalizowane kopie. Logo i ikony PNG pochodzą z `Hero Page/4.jpg`. Kolaż to przezroczysty PNG z 17 września odpowiadający motywowi z makiety z 21 września. Na stronie głównej są zdjęcia 1880 (z O mnie), 8128, 2997 i „Hero page o mnie.jpg”. Bio korzysta z 2643, 1979, serii 1–6 w tej kolejności i 3839. Fonty WOFF2 z polskimi znakami i licencja OFL są lokalne.
- Spirala ma sześć etapów i finał w centrum. Sekcja przewija się swobodnie w obu kierunkach. Przy wejściu obraca się tylko rysunek muszli SVG. Numery, strzałki i środek zmieniają etap w miejscu, bez przesuwania dokumentu. Wybrany etap pozostaje po przewinięciu. Bez JS teksty są listą. Poniżej 900 px koło i opis układają się pionowo. Zachowaj obsługę ograniczonego ruchu. Praktyka używa natywnego `details`. Lewa kolumna pozostaje widoczna przy przewijaniu strony, bez osobnego przewijania po prawej.

## Przed publikacją

1. Zaprojektować mobile osobno zgodnie z życzeniem użytkownika. Zweryfikować dłuższe teksty EN, menu, kadry, rozmiary zdjęć i sposób obsługi spirali dotykiem.
2. Uzyskać akceptację tłumaczeń. Instagram i Facebook otwierają się w nowych kartach. Formularz zawiera tylko imię, e-mail i wiadomość. Po walidacji pokazuje animowany dialog bez przesyłania danych. Przed publikacją uzależnić podziękowanie od udanej wysyłki. Docelowo podłączyć wysyłkę, obsługę błędów i zabezpieczenie przed spamem.
3. Doświadczenia i Galeria są celowo poza nawigacją. W `landing()` są nieaktywne elementy `template`. Po otrzymaniu treści przygotować obie sekcje, dodać linki i uruchomić zaproszenie z pola `experiences`.
4. Po podpięciu domeny sprawdzić adresy kanoniczne, hreflang, podglądy udostępniania, ikony na iOS i zachowanie formularza. Nic nie zostało opublikowane.

## Szybki test zmian

Uruchom `node build.mjs` i `node --check public/site.js`. W Chrome desktop sprawdź PL i EN przy 1280 × 720 i 1440 × 900. Pierwsze zdanie ma trzy wiersze. Przetestuj przewijanie, strzałki, bezpośredni wybór numeru i centrum, pięć pór praktyki, zmianę języka w bio oraz powrót z bio do kontaktu. Sprawdź Tab, Enter, ograniczony ruch i brak poziomego przewijania. Nie wysyłaj testowych wiadomości do artystki.
