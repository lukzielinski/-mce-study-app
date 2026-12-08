# Contact Model cz. 3 – DE, relacje, retencja, Contact Delete, segmentacja

Nov 15, 2026 · @Lukasz

Dział: Data Management (18%) ⚠️ przypisanie do sprawdzenia z Exam Guide. Ta część domyka Contact Model: typy DE, relacje, klucze, retencję, usuwanie kontaktów i segmentację.

## 1️⃣ Templates i Populations

- Templates: gotowe attribute groups z predefiniowanymi atrybutami i relacjami. Bierzesz szablon i dopasowujesz go do siebie zamiast budować od zera.
- Populations: odrębne podgrupy kontaktów, które potrzebują innych danych i innej treści. Przykład: szpital ma trzy populacje, czyli pacjentów, lekarzy i ubezpieczycieli.

🎯 Relacja one-to-one z materiału: kontakt może być tylko w jednej populacji.

## 2️⃣ Trzy typy Data Extensions 🎯

| Typ | Po ludzku | Przykład |
| --- | --- | --- |
| Standard | Własny zestaw pól, budujesz tabelę od zera | DE z danymi klientów |
| Filtered | Podzbiór (segment) istniejącej DE, tworzony data filtrem | „Klienci z Gdańska” z głównej DE klientów |
| Random | Losowy wybór subskrybentów z DE źródłowej | 10% losowych osób jako grupa testowa albo kontrolna |

## 3️⃣ Relacje i klucze

Przy łączeniu DE w attribute group wybierasz liczebność relacji (cardinality):

| Relacja | Po ludzku | Przykład z materiału |
| --- | --- | --- |
| One-to-one | Jeden rekord ↔ jeden rekord, wspólny klucz główny | Kontakt ↔ jedna populacja |
| One-to-many | Jeden rekord ↔ wiele rekordów w drugiej DE | Klient ↔ wiele zamówień |
| Many-to-many | Wiele ↔ wiele | Produkt w wielu porzuconych koszykach, a koszyk z wieloma produktami |

Trzy typy kluczy:

| Klucz | Po ludzku | Przykład |
| --- | --- | --- |
| Primary Key | Unikalne pole w DE, które jednoznacznie identyfikuje rekord. Zwykle Contact Key, ale nie musi | SKU w katalogu produktów |
| Foreign Key | Pole, które łączy dwie tabele, bo oznacza to samo | Customer ID w DE klientów ↔ Purchaser ID w danych POS (kasy sklepowej) |
| Contact Key | Unikalny ID kontaktu w całym koncie | CUST-000123 |

🎯 Dobra praktyka: Subscriber Key z Email Studio = Contact Key w Contact Builder. Ta sama wartość, żeby dane były spójne.

Tworzenie attribute group: budujesz nową DE albo linkujesz istniejące. Przy linkowaniu wybierasz unikalny identyfikator z każdej DE i cardinality.

## 4️⃣ Data Retention Policy 🗑️

Ustawiasz ją przy tworzeniu DE. Dane po przekroczeniu limitu są trwale usuwane.

Co usuwać (Delete option)

| Opcja | DE zostaje? | Co znika |
| --- | --- | --- |
| Individual Records | ✅ Tak | Pojedyncze rekordy, każdy po swoim czasie od dodania |
| All Records | ✅ Tak | Wszystkie rekordy naraz, pusta DE zostaje |
| All Records and Data Extensions | ❌ Nie | Cała DE razem z rekordami |

Kiedy usuwać

- Retention Period: po X dniach, tygodniach, miesiącach albo latach,
- albo konkretna data,
- Reset period on import: nowy import przesuwa datę retencji, czyli licznik zaczyna się od nowa.

Skojarzenie: Individual = rekord po rekordzie, All Records = czyścimy tabelę, All Records and DE = wyrzucamy całą tabelę.

## 5️⃣ Contact Delete 🧹

- Najpierw włącz Contact Delete w Contact Builder → Contacts Configuration.
- Usuwa wszystko o kontakcie, także cały jego tracking. Powód może być dowolny, np. compliance (RODO/GDPR: „prawo do bycia zapomnianym”).

Jak usuwać

| Sposób | Szczegóły |
| --- | --- |
| UI | Pojedynczy kontakt w All Contacts → Delete. Można też usuwać kontakty z sendable DE albo mobile list |
| REST API | Podajesz Contact IDs, Contact Keys albo DE. Możesz sprawdzić status żądania usunięcia |

Co zostaje po usunięciu: Send Log zachowuje zagregowane dane, np. łączną liczbę wysyłek łącznie z wysyłkami do usuniętych kontaktów. Nie da się jednak zobaczyć, że dany mail trafił do tej konkretnej, usuniętej osoby.

⚠️ Według mojej wiedzy przed ostatecznym usunięciem jest jeszcze okres zawieszenia (suppression period, domyślnie ok. 14 dni), w którym kontakt jest już niedostępny, ale fizycznie nieusunięty. W materiale tego nie ma, do sprawdzenia.

## 6️⃣ Audience Segmentation 🎯

Po co? Właściwa wiadomość do właściwej osoby we właściwym czasie. Efekty: wyższe CTR i konwersje, lepsza deliverability, mniej wypisów, lepsza analityka.

Kryteria: wiek, płeć, lokalizacja, zainteresowania, zachowanie, historia zakupów, preferencje komunikacji, status subskrybenta.

Lista vs DE: List to zbiór subskrybentów, którzy dostają komunikację. DE trzyma dane sendable albo relacyjne (produkty, zakupy).

Narzędzia segmentacji: co segmentuje co 🎯🎯

| Narzędzie | Lists | Data Extensions | Po ludzku |
| --- | --- | --- | --- |
| Groups | ✅ | ❌ | Podzbiór subskrybentów z listy, filtrowany po profile i preference attributes |
| Data Filters | ✅ | ✅ | Zestaw kryteriów drag & drop, bez SQL. Tworzysz w Email Studio z Profile Attributes albo z DE |
| SQL Queries | ❌ | ✅ | SQL Query Activity w Automation Studio: wynik trafia do docelowej DE |

Skojarzenie: „Grupy dla list, Query dla DE, Filtr dla wszystkich.”

## 7️⃣ Scenariusze z materiału

| # | Problem | Odpowiedź | Dlaczego |
| --- | --- | --- | --- |
| 1 | Jakie dane trackingowe zostają po Contact Delete? | Zagregowane dane w Send Log (np. „wysłano do 20 osób”) | Nie widać, że mail trafił do usuniętej osoby, bo jej dane zniknęły |
| 2 | Send Log DE rośnie w nieskończoność | Data Retention Policy na Send Log DE. Zalecane: 10 dni | Ograniczasz rozmiar i nie psujesz wydajności |
| 3 | Contacts Counts = 700 000, a suma kanałów = 800 000 | Kontakt w kilku kanałach liczony jest raz | Raport liczy unikalne kontakty |
| 4 | Jak znaleźć kontakt z Salesforce w All Subscribers? | Szukaj po 18-znakowym Subscriber Key (Contact ID z CRM) | MC Connect używa ID Contact/Lead/User jako Subscriber Key |
| 5 | Jak połączyć nową DE z zakupami z kontaktami w Data Designer? | Przez Foreign Key (np. Customer ID) ↔ Contact Key po stronie kontaktu | Contact Key pełni rolę klucza głównego kontaktu, a pole w DE z zakupami to klucz obcy |
| 6 | Złożony segment: zachowanie + zaangażowanie w 30 dni + 25 mil od sklepu, bez SQL | Data Filter | Drag & drop, bez znajomości SQL |

🎯 Scenariusz 6 to częsty wzorzec: jeśli w pytaniu jest „bez SQL” / „user-friendly”, odpowiedzią jest Data Filter. Jeśli jest „złożone łączenie wielu DE, joiny, agregacje”, odpowiedzią jest SQL Query Activity.

## 🎯 Najważniejsze pułapki

- Groups działają tylko na listach, Queries tylko na DE, a Data Filters na obu.
- Filtered DE = segment istniejącej DE. Random DE = losowa próbka.
- „All Records” zostawia pustą DE. „All Records and Data Extensions” usuwa wszystko.
- Reset period on import przedłuża retencję po każdym imporcie.
- Contact Delete wymaga włączenia w Contacts Configuration, a potem kasuje cały tracking kontaktu. W Send Log zostają tylko agregaty.
- Send Log DE: retencja 10 dni.
- Subscriber Key = Contact Key to dobra praktyka.
