# Data Quality & Data Import – notatki MCE Admin

Nov 29, 2026 · @Lukasz

Dział: Data Management (18%) ⚠️ przypisanie do sprawdzenia z Exam Guide. „➕ Dodatek ode mnie” oznacza treść spoza materiału K2U.

## 1️⃣ Wstęp i jakość danych

Wysoka jakość danych daje lepszą segmentację, personalizację, optymalizację kampanii i raportowanie. Składają się na nią właściwe źródła, spójny model danych oraz dobre praktyki importu i retencji. Integralność danych zapewniają contact keys, standardowe nazewnictwo i data labels. Import może być ręczny albo zautomatyzowany (Import Definition, Automation Studio).

| Krok | Po ludzku |
| --- | --- |
| Data Identification | Przed przeniesieniem danych wypisz wszystkie źródła: formularze WWW, analityka WWW, preference centers, systemy kasowe (POS), social media |
| Data Selection | Bierz tylko dane potrzebne do segmentacji i personalizacji. Dane wrażliwe (np. data urodzenia) tylko wtedy, gdy są niezbędne do segmentacji albo wiadomości transakcyjnych |
| Database of Record (DBOR) | Jedno źródło prawdy o statusie zgody (opt-in) i ogólnych danych subskrybenta |
| Data Labels | Oznacz dane typami pól SFMC: Text, Number, Date, Boolean, Email, Phone, Decimal, Locale. Oznacz klucze: foreign, contact, primary |
| Contact Keys | Unikalny identyfikator kontaktu, łączy go z wieloma kanałami |
| Marketing Cloud Connect | Jako Contact Key używaj Contact ID albo Lead ID z CRM, żeby dane automatycznie synchronizowały się z Sales i Service Cloud |
| Data Model | Zmapuj dane subskrybentów do modelu kontaktu przed importem, żeby primary key subskrybenta = primary key kontaktu |
| Naming Convention | Te same nazwy pól na wszystkich platformach, np. zawsze EmailAddress |
| Data Import Considerations | Przed importem zdeduplikuj dane i uruchom weryfikację i walidację adresów email |
| Data Retention | Czyść nieaktywne dane. Row-based retention = w Data Retention Policy wybierasz Individual Records |

🖱️ Contact Builder → Data Extensions → Create → typy pól (data labels) oraz krok Data Retention Policy → Individual Records.

## 2️⃣ Konto SFTP i metody importu

Dane kontaktowe importujesz dopiero po skonfigurowaniu bezpiecznego konta FTP (SFTP).

- FTP Account: konfigurujesz przed jakimikolwiek importami. Możliwe: jeden SFTP na konto Enterprise albo osobne SFTP dla każdego child account / MID.
- SFTP Setup: Setup → Data Management → Add FTP User. Username domyślnie = MID konta. Ustawiasz hasło do folderu SFTP.

➕ Dodatek ode mnie: w lekcji Setup było „do 10 kont SFTP na MID” i zmiana hasła przez Reset Password w FTP Accounts. Zamiast hasła można użyć klucza SSH z Key Management.

| Metoda | Gdzie | Po ludzku |
| --- | --- | --- |
| Manual Import | Email Studio → DE → zakładka Records → Import | Jednorazowe wrzucenie pliku |
| Import Definition | Contact Builder | Wielokrotnego użytku „przepis na import”, do użycia w automatyzacji albo przez API |
| Import Activity (Data Copy or Import) | Automation Studio | Automatyzuje import przy użyciu import definition, można go zaplanować |

🖱️ Setup → Data Management → FTP Accounts. Contact Builder → Imports. Email Studio → Subscribers → Data Extensions → DE → Records → Import.

## 3️⃣ Automatyzacja importu, File Transfer i Safehouse

| Starting Source | Kiedy się uruchamia | Szczegóły z materiału |
| --- | --- | --- |
| Schedule | Według harmonogramu | Jednorazowo albo cyklicznie, od minut do raz w roku |
| File Drop | Gdy plik pojawi się w wybranym folderze FTP | Może ruszać tylko dla plików pasujących do wzorca nazwy |
| Trigger | Gdy plik pojawi się w lokalizacji zewnętrznej | Amazon S3, Google Cloud Storage, Microsoft Azure albo inne SFTP |

⚠️ W klasycznym Automation Studio znam głównie Schedule i File Drop. Trigger z lokalizacjami zewnętrznymi może być nowszą funkcją albo nazwą z K2U. Na egzamin zapamiętaj wersję z materiału.

File Transfer activity jest wymagana przy pliku zaszyfrowanym albo spakowanym (zip). Działa w dwóch krokach: przenosi plik do Safehouse, a potem go odszyfrowuje albo rozpakowuje przed importem.

Safehouse to tymczasowe, bezpieczne miejsce na odszyfrowane i rozpakowane pliki. Pliki są usuwane z SFTP i z Safehouse po 21 dniach 🎯.

Data Copy or Import przenosi dane z pliku zewnętrznego albo z innej DE przy użyciu Import Definition.

Plik .pgp / .zip na SFTP        │        ▼File Transfer activity ──► Safehouse (odszyfrowany / rozpakowany plik)        │        ▼Data Copy or Import activity (Import Definition) ──► Data Extension

🖱️ Automation Studio → New Automation → Starting Source (Schedule / File Drop) → przeciągnij File Transfer i Import File. W File Transfer zobacz opcję Manage File → Safehouse.

## 4️⃣ Import Definition: tryby, opcje, powiadomienia

Import Processing 🎯

| Tryb | Co robi (➕ opis ode mnie) |
| --- | --- |
| Add Only | Dodaje tylko nowe rekordy, istniejących nie rusza |
| Update | Tylko aktualizuje istniejące, nowych nie dodaje |
| Add and Update | Dodaje nowe i aktualizuje istniejące (upsert) |
| Overwrite | Zastępuje całą zawartość DE. Nie wymaga primary key (z materiału), np. do nadpisania non-sendable DE |

➕ Update i Add and Update potrzebują primary key, bo muszą wiedzieć, który wiersz zaktualizować.

Import Options

- pomiń wiersze z błędnymi danymi (skip rows with bad data),
- traktuj wartości w cudzysłowach jako tekst (np. "001234" nie straci zer z przodu),
- normalizuj liczby według locale (np. 1,5 vs 1.5).

Notifications: w import definition podajesz email, a mail przychodzi przy każdym uruchomieniu. Adres do powiadomień możesz też podać w aktywności Data Copy or Import w Automation Studio.

List Detective: własna baza Marketing Cloud ze złymi adresami email (np. admin@example.com). Każdy import do DE i list jest z nią porównywany, a złe adresy są odsiewane.

%%FILENAME_FROM_TRIGGER%%: substitution string w polu File Naming Pattern aktywności File Transfer albo Data Copy or Import. Używa ponownie pliku, który uruchomił automatyzację file drop, więc nie musisz znać jego nazwy.

🖱️ Contact Builder → Imports → nowa definicja → krok z trybem importu, opcjami i polem Notification Email.

## 🎬 Scenariusze 1–6

| # | Problem | Rozwiązanie z materiału |
| --- | --- | --- |
| 1 | Zaszyfrowany plik na SFTP, File Transfer go odszyfrowuje. Gdzie trafi odszyfrowany plik? | Do Safehouse (tymczasowe miejsce na pliki zaszyfrowane i odszyfrowane) |
| 2 | Automatyzacja File Transfer → Data Copy or Import failuje po zmianach IT. Admin chce szczegółów o złych wierszach CSV | Email w Import Definition: szczegółowe komunikaty o złych wierszach przy każdym uruchomieniu |
| 3 | Nieaktywne dane mają się same usuwać po 12 miesiącach | Row-based retention przy tworzeniu DE: Individual Records, Retention Period = 12 Months |
| 4 | Model danych pod przyszłe SMS i Push obok Email, spójna identyfikacja | Contact Keys łączące kontakt we wszystkich kanałach |
| 5 | Codzienny import CSV przez SFTP, a maile dostaje dużo mniej osób. Monitoring, czy wszystkie rekordy trafiły do DE | Email w aktywności Data Copy or Import: powiadomienia o sukcesie albo porażce |
| 6 | Wszystkie pliki na SFTP są szyfrowane. Czym je odszyfrować przed importem? | File Transfer activity w Automation Studio |

🎯 Scenariusz 2 vs 5: szczegóły złych wierszy → email w Import Definition. Monitoring sukcesu lub porażki → email w Data Copy or Import.

## 🎯 Pułapki

- DBOR = jedno źródło prawdy o opt-in.
- Data urodzenia i inne dane wrażliwe tylko, gdy są niezbędne.
- Przy MC Connect: Contact Key = Contact ID albo Lead ID z CRM.
- Mapowanie do modelu kontaktu przed importem.
- Row-based retention = Individual Records.
- SFTP: jeden na Enterprise albo osobny per child / MID, username = MID.
- Zaszyfrowany albo spakowany plik → File Transfer, plik ląduje w Safehouse, pliki znikają po 21 dniach.
- Overwrite nie wymaga primary key.
- Szczegóły złych wierszy → email w Import Definition.
- Brakuje rekordów z adresami typu admin@ → List Detective.
- Zmienna nazwa pliku w file drop → %%FILENAME_FROM_TRIGGER%%.

## ✅ Checklista pokrycia

- ☒ Wstęp (źródła, model, import, retencja, identyfikatory, nazewnictwo, labels, Import Definition, Automation Studio)
- ☒ Ensuring High Data Quality, Data Import Methods, Data Import Considerations (przegląd)
- ☒ Data Identification, Data Selection, Database of Record, Data Labels
- ☒ Contact Keys, Marketing Cloud Connect, Data Model, Naming Convention
- ☒ Data Import Considerations (deduplikacja, walidacja emaili), Data Retention (row-based)
- ☒ FTP Account, SFTP Setup, Creating an FTP Account
- ☒ Manual Import, Import Definition, Import Activity
- ☒ Automation: Schedule, File Drop, Trigger
- ☒ File Transfer, Safehouse (21 dni), Data Copy or Import
- ☒ Import Processing (4 tryby), Import Options (3), Notifications, Overwrite bez primary key
- ☒ List Detective, %%FILENAME_FROM_TRIGGER%%
- ☒ Scenariusze 1–6
