# Contact Model cz. 1–2 – notatki MCE Admin

Nov 29, 2026 · @Lukasz

Dział: Data Management (18%) ⚠️ przypisanie do sprawdzenia z Exam Guide. Część 3 (typy DE, relacje, retencja, Contact Delete, segmentacja) jest w osobnej notatce „Contact Model cz. 3”. „➕ Dodatek ode mnie” oznacza treść spoza materiału K2U.

## 1️⃣ Contact vs Subscriber, contact record, All Contacts

Contact model to sposób, w jaki SFMC organizuje dane o klientach: kto jest kontaktem, jakie ma atrybuty i jak dane z różnych tabel są połączone. Konfigurujesz go w Contact Builder. Porównanie dla programisty: to schemat bazy (ERD) całego konta, z tabelami (DE), kluczami i relacjami.

|  | Contact | Subscriber |
| --- | --- | --- |
| Kto to | Każda osoba, która dostaje wiadomości w dowolnym kanale | Kontakt, który zapisał się albo należy do konkretnego kanału |
| Gdzie żyje | All Contacts w Contact Builder | W konkretnym studio, np. subscriber w Email Studio to ktoś, do kogo wysyłasz maile |
| Przykład | Zaimportowany albo zsynchronizowany z CRM, jeszcze bez wysyłki | Dostał maila, więc trafił do All Subscribers |

Złota zasada: ✅ każdy subscriber jest kontaktem, ❌ nie każdy kontakt jest subscriberem.

Import / synchronizacja z CRM            │            ▼   ALL CONTACTS (Contact Builder)  ◄── kontakt, do którego jeszcze nic nie wysłano            │  pierwsza wysyłka maila            ▼   ALL SUBSCRIBERS (Email Studio)  ◄── teraz jest też subscriberem w kanale email

Contact record to pojedynczy widok klienta (single view): dane (email, numer telefonu), historia interakcji i aktywności, journeys, relacje, kanały subskrypcji.

Contact Builder służy do dostępu, zarządzania, organizacji, łączenia i przeglądania danych kontaktów ze wszystkich aplikacji i kanałów. Sekcja All Contacts pokazuje wszystkie rekordy.

Ekran All Contacts (obok zakładka Mobile Lists):

- filtry: Populations, Last Modified (Today, Last 7 Days, Last 30 Days), Source (Import, Manual, Web Collect, Mobile Opt-In, Facebook API, Integration), Channel (MobileConnect, MobilePush, Email, GroupConnect, WhatsApp),
- kolumny: Contact Key, Mobile Number, Email Address, Device ID, OTT Name, Source, Modified,
- karta kontaktu: zakładki Engagement / Memberships / Attributes. W Attributes są System Data (Contact ID, Contact Key, adresy email, HTML Enabled) i dane CRM (np. Lead_Salesforce z MC Connect).

🖱️ Contact Builder → All Contacts → kliknij dowolny kontakt → zakładka Attributes → System Data.

## 2️⃣ Contact Key vs Contact ID

|  | Contact Key | Contact ID |
| --- | --- | --- |
| Kto nadaje | Ty (firma) | System (Salesforce, backend) |
| Po co | Unikalny identyfikator kontaktu w koncie, łączy kontakt w wielu kanałach | Wewnętrzna identyfikacja kontaktu w kanałach |
| Przykład | CUST-000123 albo ID z CRM | Na screenie z K2U numeryczny, np. 40532542 |

Ten sam człowiek ma w Email Studio adres email, a w Mobile Studio numer telefonu. Contact Key łączy oba kanały w jedną osobę:

Contact Key: CUST-000123             ┌──────────┴──────────┐   Email Studio                 Mobile Studio   jan@firma.pl                 +48 600 000 000

⚠️ 18 znaków: K2U pisze, że Contact ID ma 18 znaków, ale na screenie Contact ID jest 8-cyfrowy. 18 znaków mają ID rekordów Sales Cloud (Contact, Lead, User), które MC Connect zamienia na Subscriber Key. Na egzaminie, przy pytaniu „czego Salesforce używa na backendzie”, odpowiedź to Contact ID.

➕ Dodatek ode mnie: w Email Studio Contact Key = Subscriber Key (ta sama wartość). Nie używaj adresu email jako klucza, bo zmiana maila tworzy duplikat.

## 3️⃣ Subscriber Key i pierwszeństwo All Subscribers

Subscriber Key to pole tekstowe, które unikalnie identyfikuje subskrybenta. Limit: 254 znaki (angielskie).

Do czego SFMC używa Subscriber Key 🎯

- Czy tworzony lub importowany subskrybent już istnieje.
- Czy subskrybent występuje kilka razy na liście, w grupie albo w DE.
- Który rekord zaktualizować, gdy ktoś wchodzi do Profile Center / Subscription Center.
- Który rekord wypisać (unsubscribe).

Co umożliwia

| Sytuacja | Przykład |
| --- | --- |
| Kilka zestawów atrybutów dla jednego adresu email | Rodzina z jednym mailem: tata, mama i córka mają osobne Subscriber Keys i osobne dane |
| Ten sam email kilka razy na liście | Klient ma 3 samochody i dostaje 3 osobne maile, po jednym na produkt |

Zasady 🎯

- Nie używaj emaila jako Subscriber Key.
- Ale każdy subscriber musi mieć adres email, bo skargi na spam są przypisane do adresu email.
- Każda sendable DE musi zawierać Subscriber Key.

All Subscribers wygrywa z DE 🎯🎯

Przy wysyłce do Data Extension SFMC bierze adres email z All Subscribers, a nie z DE.

All Subscribers:  SubscriberKey = 001  →  jan.stary@wp.plDE_Newsletter:    SubscriberKey = 001  →  jan.nowy@gmail.comWysyłka do DE_Newsletter  →  mail idzie na: jan.stary@wp.pl

Scenariusz: klient zmienił email, DE jest zaktualizowana, a maile dalej idą na stary adres → zaktualizuj adres w All Subscribers.

🖱️ Email Studio → Subscribers → All Subscribers → kolumna Subscriber Key, otwórz rekord i sprawdź adres email.

## 4️⃣ Contacts Counts i Marketing Cloud Connect

- Contacts Counts to raport w Analytics Builder: liczba unikalnych kontaktów we wszystkich kanałach. Kontakt obecny w kilku kanałach liczony jest raz.
- Marketing Cloud Connect integruje dane subskrybentów z Sales albo Service Cloud. Rekord w orgu Salesforce rozpoznaje po Subscriber Key: Contact ID, Lead ID i User ID z CRM stają się 18-znakowymi Subscriber Keys używanymi przy wysyłkach.

🎯 Firma wdraża MC Connect, a dotąd Subscriber Key = email → trzeba zaplanować migrację kluczy, inaczej ta sama osoba będzie dwa razy (pod emailem i pod ID z CRM).

🖱️ Analytics Builder → Reports → Contacts Count. Kontakt z MC Connect: All Contacts → kontakt → Attributes → sekcja CRM.

## 5️⃣ Contact Builder: narzędzia, Data Designer, attributes, DE, attribute groups

5 narzędzi Contact Builder: Contacts Configuration, Data Designer, Data Extensions, Imports, Data Sources.

Data Designer służy do definiowania, organizowania i łączenia informacji o kontaktach:

- Attributes: pojedyncze informacje o kontakcie,
- Attribute Groups: grupy DE z relacjami,
- Populations: podgrupy kontaktów (np. klienci, pracownicy, partnerzy).

Attributes: dwa rodzaje

|  | Profile attributes | Behavioral attributes |
| --- | --- | --- |
| Opisują | Kim jest kontakt | Co robi kontakt |
| Źródło | Często podaje je sam subskrybent | Jego działania |
| Przykład | Email, płeć, zainteresowania | Kliknięcie linku w newsletterze |

Data Extensions

- DE to tabela z atrybutami i wartościami. Może być standalone albo powiązana z innymi DE.
- Do czego: segmentacja, filtrowanie, targetowanie w emailu, social i mobile. Może trzymać dane z zewnętrznych źródeł.

|  | Sendable DE | Non-sendable DE |
| --- | --- | --- |
| Co zawiera | Odbiorców wiadomości | Dane referencyjne do personalizacji |
| Konfiguracja | Checkbox Sendable + Send Relationship (pole DE ↔ subscriber) | Bez send relationship |
| Przykład | Lista uczestników kampanii | Pogoda, kody lotnisk, zamówienia, katalog produktów |

🎯 DE nie da się wybrać jako audience wysyłki → brak Sendable albo Send Relationship.

Attribute Groups

- Attribute Group to data source, który łączy kilka DE w jedną całość do pracy z danymi kontaktu.
- Każda DE w grupie ma wiele atrybutów. DE można podpiąć do contact record albo do innych DE, także z innych grup.
- Przykład: DE z danymi klientów + DE z zakupami, połączone np. polem historii zakupów.

🖱️ Contact Builder → Data Designer (koło z attribute groups wokół „Contacts”) → kliknij grupę i zobacz relacje. Contact Builder → Data Extensions → Create → checkbox Sendable i Send Relationship.

## 🎯 Pułapki

- Kontakt jest w All Contacts, ale nie w All Subscribers → nie dostał jeszcze maila.
- Ta sama osoba w emailu i SMS → wspólny Contact Key.
- Maile idą na stary adres mimo aktualizacji DE → All Subscribers ma pierwszeństwo.
- Rodzina z jednym mailem chce osobnych preferencji → osobne Subscriber Keys.
- Wypisał się zły rekord → identyfikacja jest po Subscriber Key, sprawdź duplikaty.
- DE nie pojawia się jako audience → brak Sendable albo Send Relationship.
- Ile unikalnych osób we wszystkich kanałach → Contacts Counts w Analytics Builder.
- Subscriber Key po MC Connect → 18-znakowy ID Contact / Lead / User z CRM.
- Subscriber Key: 254 znaki, typ tekstowy.

## ✅ Checklista pokrycia

Część 1

- ☒ Contact model w Contact Builder, kontakt = osoba odbierająca wiadomości w dowolnym kanale
- ☒ Contact record (dane, interakcje, aktywności, journeys, relacje, kanały, email, telefon)
- ☒ Contact Builder i All Contacts
- ☒ Subscriber (w konkretnym studio) i Contacts & Subscribers (synchronizowane i importowane kontakty, All Subscribers po pierwszej wysyłce)
- ☒ Contact Key (łączenie kanałów) i Contact ID (backend, 18 znaków wg materiału)

Część 2

- ☒ Ekran All Contacts (filtry, kolumny), karta kontaktu (Contact ID, Contact Key, CRM)
- ☒ Subscriber Key: tekst, 254 znaki, 4 zastosowania
- ☒ Subscriber attributes (rodzina) i Subscribers on a list (kilka produktów)
- ☒ Considerations: nie email jako klucz, każdy subscriber z emailem (spam complaints), Subscriber Key w każdej sendable DE
- ☒ All Subscribers ma pierwszeństwo przy wysyłce do DE
- ☒ Contacts Counts (unikalne kontakty)
- ☒ Marketing Cloud Connect (18-znakowe Subscriber Keys z Contact, Lead, User ID)
- ☒ Contact Builder Tools (5) i Data Designer (attributes, attribute groups, populations)
- ☒ Data Extension (standalone albo powiązana), Using DE, Sendable DE, Non-sendable DE
- ☒ Attributes: profile vs behavioral
- ☒ Attribute Groups: definicja, DE w grupach, przykład
