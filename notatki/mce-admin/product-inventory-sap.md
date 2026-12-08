# Product Inventory & SAP – notatki MCE Admin

Nov 5, 2026 · @Lukasz

## 📌 Temat i TL;DR

Dział: Digital Marketing Proficiency – 13%. Podtemat: Describe Marketing Cloud product inventory and product offerings. SAP pojawia się też w Setup (38%).

TL;DR

- Marketing Cloud Engagement to zestaw Studios (kanały: Email, Mobile, Web, Advertising) i Builders (narzędzia: Journey, Content, Contact, Audience, Analytics). Egzamin pyta: „klient chce X – które narzędzie?”.
- Do tego Einstein (AI), Package Manager (przenoszenie rozwiązań między środowiskami) i AppExchange (np. Query Studio).
- SAP (Sender Authentication Package) ma 5 elementów: Account Branding, Private Domain, Custom Domain for CloudPages, Dedicated IP, Reply Mail Management. Account Branding jest dostępny wyłącznie w SAP.
- SAP jest wymagany powyżej 250 000 maili/mies. Dedicated IP potrzebuje ≥ 100 000/mies., żeby utrzymać reputację.
- 1 Business Unit = 1 SAP do brandingu, ale może mieć wiele Private Domains jako adresy „From”. Zmiana domeny SAP = zakup nowego SAP.

## 📖 Kluczowe pojęcia

### Produkty

| Termin | Co to jest | Kiedy / po co |
| --- | --- | --- |
| Email Studio | Tworzenie i wysyłka maili: promotional, transactional, triggered | Newslettery, maile 1:1. Interactions → Messages → Email: User-Initiated, Triggered Sends, Journey Builder Sends |
| Journey Builder | Automatyczne, cross-channel ścieżki klienta | Welcome series, porzucony koszyk, onboarding |
| Mobile Studio | SMS/MMS, chat w komunikatorach, push | Kanały mobilne (MobileConnect, MobilePush, GroupConnect) |
| MobileConnect | Tworzenie, wysyłka, odbiór i tracking SMS/MMS | Kody rabatowe, przypomnienia SMS |
| MobilePush | Push notifications w aplikacji firmy | Zachęta do używania apki |
| GroupConnect | Wiadomości przez LINE i Facebook Messenger | Komunikacja w czatach |
| Advertising Studio (Marketing Cloud Advertising) | Reklamy 1:1 oparte na CRM: Google, Facebook, LinkedIn, Twitter/X, Pinterest, Display | Retargeting, kampanie reklamowe |
| Web Studio | Zbieranie danych do personalizacji WWW + treści dla landing pages, microsites, forms, mobile apps | Strony i formularze w SFMC |
| CloudPages | Landing pages, microsites, dynamiczne treści, gate content przez AMPscript | Preference center, strona zapisu |
| Smart Capture | Formularz drag & drop na CloudPage, dane do Data Extension | Ankieta, zapis do newslettera bez kodowania |
| Content Builder | Cross-channel biblioteka treści: obrazy, dokumenty, content | Jedno miejsce na wszystkie treści konta |
| Contact Builder | Zarządzanie, konsolidacja, organizacja i łączenie danych z aplikacji SFMC i źródeł zewnętrznych | Model danych (Data Designer), relacje DE |
| Audience Builder | Dynamiczne segmenty na podstawie atrybutów i zachowań | Zaawansowana segmentacja |
| Analytics Builder | Standardowe raporty o zachowaniach i zainteresowaniach kontaktów | Analiza kampanii cross-channel |
| Marketing Cloud Intelligence (dawniej Datorama) | Łączenie danych marketingowych z wielu platform, wglądy AI, raporty | ROI, analiza cross-platform |
| Marketing Cloud Personalization (dawniej Interaction Studio) | Real-time interaction management | Personalizacja w czasie rzeczywistym, np. na stronie |
| Data 360 | Jeden, spójny widok klienta | Unifikacja danych |
| Google Analytics 360 | Integracja z GA360 | Wglądy cross-channel |
| Distributed Marketing | Kampanie centrali wysyłane spójnie przez partnerów | Franczyzy, doradcy, agenci, resellerzy |
| Einstein | Aplikacje AI do analizy, automatyzacji i optymalizacji treści | Np. Send Time Optimization, Engagement Scoring |
| Package Manager | Pakowanie rozwiązań i deploy między środowiskami | Przeniesienie journey z BU testowego na produkcję |
| AppExchange | Aplikacje Salesforce i firm trzecich | Np. Query Studio – szybki SQL |

### Elementy SAP

| Termin | Co to jest | Kiedy / po co |
| --- | --- | --- |
| Account Branding | View as a Web Page, link tracking i image tracking na domenie SAP | Usunięcie odniesień do Salesforce. Tylko w SAP |
| Private Domain | Domena do wysyłki (adres „From”), uwierzytelniona przez SPF, Sender ID, DKIM | Lepsza dostarczalność. Można kupić osobno |
| Custom Domain for CloudPages | CloudPages na Twojej domenie | Spójny branding stron |
| Dedicated IP | Własny IP do wszystkich wysyłek konta | Własna reputacja. Można kupić osobno |
| Reply Mail Management (RMM) | Kontrola odpowiedzi subskrybentów. Filtry na out-of-office i ręczne prośby o wypis | Obsługa odpowiedzi. Można kupić osobno |
| Zone (subdomain) delegation | Przekazanie subdomeny na serwery nazw SFMC | Konfiguracja DNS dla SAP |

## ⚙️ Jak to działa

### Mapa produktów wg obszaru

| Obszar | Produkty |
| --- | --- |
| Kanały | Email Studio, Mobile Studio (MobileConnect, MobilePush, GroupConnect), Advertising Studio, Web Studio |
| Automatyzacja | Journey Builder |
| Treść i strony | Content Builder, CloudPages, Smart Capture |
| Dane | Contact Builder, Audience Builder, Data 360 |
| Branding i deliverability | SAP |
| Analityka | Analytics Builder, Marketing Cloud Intelligence, Google Analytics 360 |
| Personalizacja i AI | Marketing Cloud Personalization, Einstein |
| Platforma | Package Manager, AppExchange (Query Studio), Distributed Marketing |

Nie musisz kupować wszystkiego. Firma może zacząć od jednego lub dwóch kanałów (np. Email Studio + Mobile Studio). SFMC wysyła ponad 1,5 mld maili dziennie.

### SAP – wolumen i dedicated IP

- > 250 000 maili/mies. → SAP jest wymagany (dokumentacja). K2U pisze łagodniej: „can be considered”.
- ≥ 100 000/mies. → dedicated IP utrzyma reputację.
- < 100 000/mies. → możesz mieć uwierzytelnianie SAP i poprosić o shared IP (albo zwolnienie IP w strukturze konta). Napisz to w zgłoszeniu SAP, inaczej konto dostanie dedicated IP.

### SAP – licencje

- Każda edycja ma min. 1 licencję SAP: Corporate i Pro = 1, Enterprise = 5. Kolejne to add-on (account executive).
- Każda domena potrzebuje licencji SSL: SAP = 4 licencje SSL, każda dodatkowa CloudPages = 1.
- Private Domain, Dedicated IP i RMM można kupić osobno, a Account Branding tylko w SAP.
- Wyszarzone opcje brandingu domen i URL-i = brak licencji SAP, Private Domain albo SSL.

### SAP – kto co robi i SSL

- Klient kupuje domenę. Salesforce wprowadza tylko potrzebne zmiany DNS.
- Domeny SAP i CloudPages są domyślnie chronione certyfikatem SSL od Salesforce, zakładanym automatycznie.
- Wybierasz własny certyfikat? Masz 30 dni na zabezpieczenie domen. Potem Salesforce sam założy swój (na własny możesz przejść później).
- Niezabezpieczona domena obrazów SAP → Content Builder używa domeny Salesforce dla obrazów (unikanie mixed content). Trzeba natychmiast dodać SSL.

### SAP a Business Units

- 1 BU = 1 SAP do brandingu. View as a Web Page i obrazy wskazują jedną domenę.
- 1 BU może mieć wiele Private Domains jako adresy „From” i wiele domen dla CloudPages.
- Przy kilku „From” linki i obrazy i tak prowadzą do jednej domeny SAP.
- Zwolnienie domeny SAP dla wielu EID w szczególnych przypadkach: zgłoszenie do supportu z MID-ami (i numerem pierwotnego zgłoszenia SAP).

### Zmiany, DNS, Hyperforce

- Zmiana domeny SAP = zakup nowego SAP. Dedicated IP możesz zachować. Możesz też dokupić więcej dedicated IP do swojej domeny SAP.
- DNS: hostujesz sam albo delegujesz na serwery nazw SFMC. Zwykle deleguje się subdomenę (zone delegation), np. email.firma.pl.
- Polityka wymaga proxy / WAF → hostuj DNS sam i skieruj proxy na endpoint domeny (DSE), żeby Salesforce mógł wystawiać i odnawiać SSL.
- Konto na Hyperforce, zmiana domeny istniejącego SAP, dodatkowe CloudPages → kontakt z account managerem.

## ⚖️ Porównania: co się myli

### Kanały mobilne

|  | MobileConnect | MobilePush | GroupConnect |
| --- | --- | --- | --- |
| Kanał | SMS / MMS | Push w aplikacji firmy | Czat: LINE, Facebook Messenger |
| Wymaga | Numeru telefonu | Aplikacji mobilnej firmy | Konta w komunikatorze |

### Builders

| Builder | Buduje |
| --- | --- |
| Journey Builder | Ścieżki klienta (automatyzacja kampanii) |
| Content Builder | Treść (maile, bloki, obrazy) |
| Contact Builder | Model danych i kontakty |
| Audience Builder | Segmenty odbiorców |
| Analytics Builder | Raporty |

### Stare vs nowe nazwy

| Dawniej | Teraz |
| --- | --- |
| Datorama | Marketing Cloud Intelligence |
| Interaction Studio | Marketing Cloud Personalization |

### Analityka i personalizacja

| Narzędzie | Kiedy |
| --- | --- |
| Analytics Builder | Standardowe raporty o kontaktach w SFMC |
| Marketing Cloud Intelligence | Dane z wielu platform marketingowych, ROI, wglądy AI |
| Marketing Cloud Personalization | Reakcja w czasie rzeczywistym na zachowanie klienta |
| Einstein | AI wewnątrz SFMC: scoring, pora wysyłki, optymalizacja treści |

### Elementy SAP: co można kupić osobno

| Element | Osobno? | Co daje |
| --- | --- | --- |
| Account Branding | Nie, tylko w SAP | Linki i obrazy na Twojej domenie |
| Private Domain | Tak | Uwierzytelniony adres „From” (SPF, Sender ID, DKIM) |
| Custom Domain for CloudPages | — | CloudPages na Twojej domenie |
| Dedicated IP | Tak | Własna reputacja |
| Reply Mail Management | Tak | Obsługa odpowiedzi |

### Jedno vs wiele w Business Unit

| W jednym BU | Ile |
| --- | --- |
| SAP do brandingu (View as a Web Page, obrazy) | Tylko 1 |
| Private Domains jako „From” | Wiele |
| Domeny dla CloudPages | Wiele |

## 🔢 Liczby do zapamiętania

| Liczba | Dotyczy |
| --- | --- |
| > 250 000 maili/mies. | SAP wymagany |
| ≥ 100 000 maili/mies. | Minimum do utrzymania reputacji dedicated IP |
| 1 | Licencja SAP w Corporate i Pro Edition. SAP do brandingu na 1 BU |
| 5 | Licencji SAP w Enterprise Edition |
| 4 | Licencje SSL na jeden SAP |
| 1 | Licencja SSL na każdą dodatkową CloudPages |
| 30 dni | Na zabezpieczenie domen własnym certyfikatem SSL |
| 5 | Elementów SAP |
| 1,5 mld | Maili wysyłanych przez SFMC dziennie |

## 🎯 Pułapki egzaminacyjne

- „Linki View as a Web Page i tracking pokazują domenę Salesforce” → potrzebny SAP (Account Branding). Sama Private Domain tego nie załatwi.
- „Firma wysyła 60 000 maili/mies. i chce SAP” → można, ale w zgłoszeniu SAP poproś o shared IP, bo < 100k nie utrzyma reputacji dedicated IP.
- „Firma wysyła 400 000 maili/mies.” → SAP wymagany (> 250k).
- „Dwie marki w jednym BU chcą różnych domen w linkach View as a Web Page” → niemożliwe, bo 1 BU = 1 SAP do brandingu. Rozwiązanie: osobne BU. Różne adresy „From” w jednym BU są OK.
- „Firma zmienia nazwę i chce nowej domeny SAP” → nowy SAP. Dedicated IP może zostać.
- „Obrazy w mailach nagle ładują się z domeny Salesforce” → domena obrazów SAP bez SSL.
- „Opcje brandingu domen są wyszarzone” → brak licencji SAP, Private Domain albo SSL.
- „Kto kupuje domenę do SAP?” → klient. Salesforce robi tylko zmiany DNS.
- „Firma wymaga WAF / proxy dla wszystkich domen” → hostuje DNS sama i kieruje proxy na endpoint domeny.
- SMS vs push → SMS = MobileConnect, push w aplikacji = MobilePush, LINE / Messenger = GroupConnect.
- „Formularz bez kodowania zapisujący do DE” → Smart Capture na CloudPage.
- „Przenieść rozwiązanie między środowiskami” → Package Manager, nie AppExchange.
- „Szybki SQL bez budowania automatyzacji” → Query Studio z AppExchange.
- „Franczyzobiorcy wysyłają lokalnie kampanie centrali” → Distributed Marketing.
- „Personalizacja strony w czasie rzeczywistym” → Marketing Cloud Personalization (dawniej Interaction Studio), nie Einstein ani CloudPages.

## 🛠️ Mini-scenariusze z życia admina

Scenariusz 1: dwie marki w jednym BU

- Problem: firma ma marki „SportX” i „KidsX” w jednym BU. Marketing chce, żeby maile KidsX miały linki i obrazy na kidsx.pl, ale wszystko prowadzi na email.sportx.pl.
- Przyczyna: BU obsługuje tylko jeden SAP do brandingu. Dodatkowe Private Domains zmieniają tylko adres „From”.
- Rozwiązanie: utwórz osobny BU dla KidsX z własnym SAP (Enterprise Edition ma 5 licencji SAP).

Scenariusz 2: obrazy z domeny Salesforce

- Problem: po wdrożeniu SAP obrazy w mailach dalej ładują się z domeny Salesforce.
- Przyczyna: klient wybrał własny certyfikat SSL i nie zabezpieczył domeny obrazów. Content Builder używa wtedy domeny Salesforce, żeby uniknąć mixed content.
- Rozwiązanie: natychmiast zabezpiecz domenę obrazów certyfikatem. Jeśli upłynęło 30 dni, Salesforce założy swój certyfikat automatycznie.

Scenariusz 3: mały nadawca z dedicated IP

- Problem: firma wysyłająca 40 000 maili/mies. po wdrożeniu SAP ma coraz gorszą dostarczalność.
- Przyczyna: konto dostało dedicated IP, a wolumen poniżej 100 000/mies. nie utrzymuje jego reputacji. W zgłoszeniu SAP nikt nie poprosił o shared IP.
- Rozwiązanie: zachowaj uwierzytelnianie SAP, ale wróć na shared IP (zgłoszenie do Salesforce).

## ❓ 5 pytań kontrolnych

1. A company wants the view-as-a-webpage, link tracking, and image tracking URLs in its emails to use its own domain instead of a Salesforce domain. What should the administrator recommend?

- A. Purchase a Private Domain only
- B. Purchase a Dedicated IP address
- C. Purchase the Sender Authentication Package
- D. Configure Reply Mail Management

2. A customer sends approximately 50,000 emails per month and is purchasing SAP. What should the administrator do to protect deliverability?

- A. Request in the SAP case to continue using shared IP addresses
- B. Purchase two additional dedicated IP addresses
- C. Send at least 250,000 emails in the first month
- D. Disable DKIM authentication

3. Two brands in the same business unit need different domains for their view-as-a-webpage links and images. What should the administrator do?

- A. Add a second Private Domain to the business unit
- B. Create a separate business unit for the second brand with its own SAP
- C. Configure two SAPs in the same business unit
- D. Use a different From address for each brand

4. Which TWO features are included in the Sender Authentication Package? (Choose 2)

- A. Reply Mail Management
- B. Package Manager
- C. Account Branding
- D. Smart Capture

5. A marketer wants to send SMS messages with discount codes and receive replies from subscribers. Which product should be used?

- A. MobilePush
- B. GroupConnect
- C. MobileConnect
- D. Advertising Studio

Odpowiedzi (przewiń dopiero po rozwiązaniu)

- C – Account Branding jest dostępny tylko w SAP. Private Domain zmienia tylko adres „From”.
- A – poniżej 100 000/mies. dedicated IP nie utrzyma reputacji, więc w zgłoszeniu SAP prosisz o shared IP.
- B – 1 BU = 1 SAP do brandingu. A i D zmieniają tylko adres „From”.
- A, C – elementy SAP: Account Branding, Private Domain, Custom Domain for CloudPages, Dedicated IP, Reply Mail Management.
- C – MobileConnect wysyła i odbiera SMS/MMS.

## 🧠 Mnemotechniki

- Studio vs Builder: Studio = kanał albo miejsce pracy (Email, Mobile, Web, Advertising). Builder = narzędzie, które coś buduje (Journey, Content, Contact, Audience, Analytics).
- Mobile: Connect = telefon (SMS), Push = apka, Group = czat (LINE, Messenger).
- 5 elementów SAP – „B-P-C-I-R”: Branding, Private domain, CloudPages domain, IP (dedicated), Reply Mail Management. Zdanie: „Bardzo Pewny Człowiek Ignoruje Reklamy”.
- Tylko w SAP = Branding: resztę kupisz osobno, brandingu nie.
- „250 musi, 100 utrzyma”: > 250k/mies. = SAP wymagany, ≥ 100k/mies. = dedicated IP utrzyma reputację.
- Licencje „1-5-4”: Corporate/Pro = 1 SAP, Enterprise = 5 SAP, 1 SAP = 4 licencje SSL.
- 1 BU = 1 twarz (branding), ale wiele głosów (adresów „From”).
- Nowe nazwy: Datorama → Intelligence (dane i ROI), Interaction Studio → Personalization (real-time).
