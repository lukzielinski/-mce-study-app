# Setup: Integrations, Setup Home, Extension Products – notatki MCE Admin

Nov 18, 2026 · @Lukasz

Dział: Setup (38%). Business Units, Users, Roles i Security są w osobnej notatce „Setup: Business Units, Users, Roles, Security”. „➕ Dodatek ode mnie” oznacza treść spoza materiału K2U.

## 📌 TL;DR

- Marketing Cloud Connect łączy jedno konto Engagement z jednym lub wieloma orgami Sales/Service Cloud. Wymaga dwóch licencji, 4 custom tabs, włączonego Subscriber Key i dwóch system users. Dane z CRM wciągasz przez Synchronized Data Sources.
- REST API obejmuje wszystkie aplikacje MC (Journey, Contact, Content Builder, mobile). SOAP API służy głównie Email Studio i istniejącym integracjom. Oba używają OAuth 2.0 z Client ID i Secret z Installed Package (komponent API Integration).
- Setup Home to centrum admina: metryki (userzy, treści, shared assets), Setup Assistant i zasoby (Trailhead, release notes, status systemu).
- Extension Products rozszerzają platformę: tracking (Web Analytics Connector, Google Analytics, Parameter Manager), AI (Einstein Email/Web Recommendations), wysyłki partnerów (Distributed Marketing) i SQL (Query Studio).

## 🔌 Integrations: wstęp

Cel lekcji: Given a scenario, determine how to configure integrations.

- Marketing Cloud Engagement można zintegrować z orgami Salesforce i aplikacjami zewnętrznymi: dzielić się danymi i korzystać z narzędzi do zarządzania danymi, kampaniami i segmentacji.
- Marketing Cloud Connect to łącznik między Marketing Cloud Engagement a Sales Cloud albo Service Cloud.
- Taka integracja ma wymagania wstępne: licencje, subscriber keys, custom tabs.
- Synchronized Data Sources synchronizują rekordy obiektów z podłączonego orga.
- Do integracji służą też REST API (funkcje we wszystkich aplikacjach MC) i SOAP API (nowe funkcje w Email Studio albo istniejąca integracja).

| Integracja | Po ludzku |
| --- | --- |
| Marketing Cloud Connect | Integracja z orgiem Sales albo Service Cloud: wymiana danych i dostęp do narzędzi engagement |
| REST & SOAP APIs | REST = funkcje we wszystkich aplikacjach MC. SOAP = nowe funkcje w Email Studio albo istniejąca integracja |
| Installed Packages | Integrację API dla aplikacji zewnętrznej robisz, tworząc installed package w Setup. Do pakietu musisz dodać komponent API Integration |

## 🔗 Marketing Cloud Connect

MC Connect łączy Marketing Cloud Engagement z narzędziami zarządzania danymi, segmentacji i zarządzania kampaniami w Sales albo Service Cloud. Data Sharing & Access: wymiana danych między chmurami + dostęp do narzędzi engagement bezpośrednio w Sales albo Service Cloud.

Installation: 6 kroków 🎯

- Review prerequisites: sprawdź wymagania wstępne
- Install the managed package: zainstaluj pakiet zarządzany
- Configure CRM settings: skonfiguruj ustawienia po stronie CRM
- Configure setup in Marketing Cloud Engagement: skonfiguruj po stronie Marketing Cloud
- Finalize configuration: zakończ konfigurację
- Test the connection: przetestuj połączenie

Prerequisites

| Wymaganie | Po ludzku |
| --- | --- |
| Relationship | Relacja między jednym kontem Engagement a jednym lub wieloma orgami Salesforce CRM |
| Licenses | Userzy potrzebują licencji Marketing Cloud Engagement oraz licencji Sales Cloud albo Service Cloud |
| Custom Tabs | W orgu Salesforce muszą być dostępne 4 custom tabs. Funkcje są dostępne w Salesforce Classic UI |
| Subscriber Key | Wymagany. Jeśli nie jest włączony, najpierw Subscriber Key migration, dopiero potem łączenie |
| Users | Dwóch system users: Marketing Cloud Connect API user i CRM API user. Inne typy: Marketing Cloud Connect admin, Integrated users, CRM user, Marketing Cloud Engagement user |
| Managed Package | Zawiera komponenty i aplikacje, dzięki którym połączenie CRM ↔ Marketing Cloud działa |

➕ Dodatek ode mnie: po włączeniu MC Connect Subscriber Key = 18-znakowy ID Contact / Lead / User z CRM. Firma, która używała emaila jako klucza, musi zaplanować migrację.

Synchronized Data Sources

| Punkt | Po ludzku |
| --- | --- |
| Synchronized Data Sources | Synchronizują rekordy obiektów (np. leads, contacts) z Sales/Service Cloud do segmentacji, personalizacji i automatyzacji. Ścieżka: Contact Builder → Data Sources → Synchronized |
| Synchronization | Obiekt synchronizujesz przyciskiem Set Up Object |
| Filter Options | All records / All records with an email address / All records created since the specified date / All records with the selected Boolean value of an attribute |
| Boolean Filter | Atrybut Boolean (True/False) filtruje synchronizowane rekordy |
| Po synchronizacji | Dane można odpytywać i używać w data extensions |

➕ Dodatek ode mnie: zsynchronizowane dane trafiają do Synchronized Data Extensions, które w MC są tylko do odczytu. ⚠️ Domyślna częstotliwość synchronizacji to według mojej wiedzy co 15 minut, do sprawdzenia.

Permissions, Multiple Orgs, Troubleshooting

| Punkt | Po ludzku |
| --- | --- |
| Marketing Cloud for AppExchange User | User CRM ma dostęp do interfejsu MC Connect (zakładka Marketing Cloud) i może wysyłać |
| Marketing Cloud for AppExchange Admin | Admin widzi wszystkie dane i wysyła do dowolnego contact, lead, campaign albo report |
| Multiple Orgs | Multi-org jest wspierany z zastrzeżeniami: Standard Profile Center nie działa, potrzebne są Custom Profile Centers (CPCs) |
| Troubleshooting | Dokumentacja opisuje rozwiązywanie problemów, np. z trackingiem wysyłek email |
| Wysyłki z CRM | Userzy po onboardingu wysyłają jednorazowe maile do lead, contact, person account oraz do list przez campaigns i reports |

## 🧩 APIs, OAuth i Installed Packages

|  | REST API | SOAP API |
| --- | --- | --- |
| Zasięg | Funkcje we wszystkich aplikacjach MC | Głównie Email Studio |
| Aplikacje / obszary | Contact Builder, Content Builder, GroupConnect, Journey Builder, MobileConnect, MobilePush, Personalization Builder | Automatyzacje, tworzenie treści, subscribers i lists, tracking, triggered sends, inne działania email |
| Dodatkowo | Wysyłka transactional (triggered) messages, zarządzanie kampaniami, obsługa event notifications | Budowanie nowych funkcji w Email Studio albo praca z istniejącą integracją |

Skojarzenie: REST = „Reszta” platformy (wszystkie aplikacje). SOAP = „Stary” Email Studio i istniejące integracje.

OAuth

- REST i SOAP używają tego samego uwierzytelniania: OAuth 2.0.
- Do obu API potrzebujesz Client ID i Client Secret.
- Dostęp do Marketing Cloud wymaga tokenu OAuth.

Aplikacja zewnętrzna   │  Client ID + Client Secret   ▼Endpoint autoryzacji (tenant-specific) ──► OAuth access token   │   ▼Wywołania REST / SOAP API z tokenem w nagłówku Authorization

Installed Packages

| Punkt | Po ludzku |
| --- | --- |
| Po co | Uwierzytelnianie userów i zapytań API |
| Gdzie | Setup → Apps → Installed Packages |
| Komponent | Musisz dodać komponent API Integration |
| Integration types | Public app, web app, server-to-server |

➕ Dodatek ode mnie, kiedy który typ (⚠️ szczegółów nie ma w materiale):

| Typ | Kiedy |
| --- | --- |
| Server-to-server | Backend łączy się z MC bez udziału usera, np. nocny skrypt |
| Web app | Aplikacja webowa z serwerem, w której user loguje się kontem MC |
| Public app | Aplikacja bez bezpiecznego serwera (mobilna, SPA), która nie może trzymać Client Secret |

➕ Dodatek ode mnie, powiązanie z security: na serwerze tylko refresh token, access token w pamięci i w nagłówku Authorization, uprawnienia pakietu według least privilege.

## 🎬 Integrations: Scenarios & Solutions

| # | Problem | Rozwiązanie z materiału |
| --- | --- | --- |
| 1 | Cosmic Technologies: w zakładce Marketing Cloud w Sales Cloud błąd „Insufficient User Permissions. You have not been designated as an Integrated Marketing Cloud user.” | Nadaj Marketing Cloud for AppExchange User: dostęp do zakładki Marketing Cloud i możliwość wysyłania |
| 2 | Cosmic Learning Solutions: aplikacja zewnętrzna ma używać REST API, trzeba skonfigurować uwierzytelnianie | Utwórz installed package na stronie Installed Packages w Setup i dodaj komponent API Integration |
| 3 | Cosmic Computing: individual email results nie wracają do Salesforce dla jednej wysyłki, a MC Connect działa | DE użyta do wysyłki musi być w folderze Salesforce Data Extensions. Tracking pojedynczych wyników wraca do CRM tylko przy wysyłce z Salesforce Data Extension (SFDE) |
| 4 | Cosmic Electronics: MC Connect w trybie multi-org, poprawne profile centers dla BU | Custom Profile Centers (CPCs), bo Standard Profile Center nie jest wspierany. Jeden CPC na BU, ale nie jest wymagany w każdym BU |
| 5 | Synchronizować z Sales Cloud tylko wybrane kontakty | Filtr Boolean w Synchronized Data Source: atrybut ustawiony na True albo False |
| 6 | Cosmic Solutions: segmentacja na podstawie kontaktów z Sales Cloud, trzeba zsynchronizować obiekt Contact | Contact Builder → Data Sources → zakładka Synchronized → źródło połączone przez account integration → Set Up Object |

⚠️ Scenariusz 4: zdanie „one CPC per BU, but it is not required” rozumiem tak, że limit to jeden CPC na BU, a jego posiadanie w każdym BU jest opcjonalne. Wymagane jest tylko to, żeby przy multi-org nie używać standardowego Profile Center.

## 🏠 Setup Home

Cel lekcji: Describe the features in Setup Home. Setup Home to centralne miejsce pracy admina.

| Element | Po ludzku |
| --- | --- |
| Metrics | Łączna liczba userów, łączna liczba elementów treści (content pieces), w tym suma zasobów współdzielonych (shared assets). Pomagają śledzić wykorzystanie konta i zarządzać współdzielonymi zasobami |
| Setup Assistant | Konfiguruje nowe konto. Guidance: prowadzi przez konfigurację, wdrożenie struktury danych, tworzenie treści zgodnych z celami, ustawienie wysyłek i śledzenie wyników w analityce |
| Resources | Dostęp do Trailhead, najnowszych release notes i informacji w czasie rzeczywistym o wydajności systemu i bezpieczeństwie |

Skojarzenie: kroki Setup Assistant to „Dane → Treść → Wysyłka → Analityka”.

➕ Dodatek ode mnie: publiczny status systemów Salesforce znajdziesz na status.salesforce.com. ⚠️ Nie mam pewności, czy Setup Home linkuje właśnie tam.

## 🧩 Extension Products

Produkty rozszerzające podstawowe możliwości Marketing Cloud Engagement.

| Produkt | Po ludzku |
| --- | --- |
| Web Analytics Connector (WAC) | Rozszerza narzędzie analityki WWW, np. Google, WebTrends, Coremetrics, żeby śledziło dane z wysyłek MC. Automatycznie dodaje zmienne do docelowych URL-i w mailach. Poziomy: Account, Email, Subscriber, Link (np. utm_campaign na poziomie Email) |
| Google Analytics Integration | Śledzenie i analiza aktywności w journeys przez konto Google Analytics |
| Parameter Manager | Automatycznie dokleja parametry śledzące do linków. Setup → Data Management → Parameter Management. Działa dla wszystkich wiadomości z BU. Dokleja UTM: utm_source, utm_medium, utm_campaign przekazywane do Google Analytics |
| Einstein Email Recommendations | Obserwuje zachowania, buduje profile preferencji i podsuwa next-best content or product w mailach |
| Einstein Web Recommendations | To samo na stronie WWW. Recommendations code = JavaScript wywołujący rekomendację + placeholder HTML strefy rekomendacji. Collect Tracking Code = JavaScript zbierający dane o zachowaniu, które trafiają do data extensions |
| Distributed Marketing | Łączy marketing korporacyjny, pracowników, partnerów i markę. Business userzy uruchamiają gotowe wysyłki z Journey Builder. Userzy Sales Cloud wysyłają do contact, lead, person account bez dostępu do MC, do grup przez campaigns i uruchamiają multi-message journeys |
| Query Studio | Aplikacja z AppExchange do zapytań SQL (jak SQL Server Studio albo MySQL Workbench). Licencje: Setup → Installed Packages → Query Studio → Licenses |

Przykład linku z parametrami UTM:

https://sklep.pl/promocja?utm_source=marketingcloud&utm_medium=email&utm_campaign=black_friday

🎯 Dwa kody Einstein Web Recommendations: Collect Tracking Code zbiera dane (wejście), a Einstein Web Recommendations code wyświetla rekomendacje (wyjście).

🎯 Distributed Marketing vs MC Connect: Distributed Marketing = gotowe wiadomości i journeys przygotowane przez centralę. MC Connect = jednorazowe maile i wysyłki do list (campaigns, reports) z CRM.

➕ Dodatek ode mnie: Parameter Manager działa na cały BU, a WAC pozwala ustawiać dane na 4 poziomach. Funkcje Einstein Recommendations były dawniej znane jako Predictive Intelligence.

⚠️ Ścieżka do Query Studio w materiale to „Setup → Installed Packages”, a w lekcji o integracjach „Setup → Apps → Installed Packages”. Najpewniej to samo miejsce.

## 🎯 Pułapki egzaminacyjne

- MC Connect: jedno konto Engagement ↔ jeden lub wiele orgów CRM.
- Userzy potrzebują dwóch licencji: Marketing Cloud i Sales/Service Cloud.
- Subscriber Key wymagany, bez niego najpierw migracja.
- Dwóch system users: Marketing Cloud Connect API user + CRM API user. 4 custom tabs (Classic UI).
- Błąd „not designated as an Integrated Marketing Cloud user” → Marketing Cloud for AppExchange User.
- AppExchange User = wysyłka. AppExchange Admin = wszystkie dane i wysyłka do wszystkiego.
- Individual email results nie wracają do CRM → wysyłka z DE w folderze Salesforce Data Extensions (SFDE).
- Multi-org → Custom Profile Center (max jeden na BU).
- Tylko wybrane rekordy z CRM → filtr Boolean. Synchronizacja obiektu → Contact Builder → Data Sources → Synchronized → Set Up Object.
- REST = wszystkie aplikacje + transactional + event notifications. SOAP = Email Studio + istniejące integracje.
- Oba API: OAuth 2.0, Client ID i Secret, token.
- Aplikacja zewnętrzna → Setup → Apps → Installed Packages + komponent API Integration (public app, web app, server-to-server).
- Łączna liczba userów i treści (z shared assets) → Setup Home – Metrics. Przewodnik po konfiguracji nowego konta → Setup Assistant.
- UTM automatycznie we wszystkich mailach z BU → Parameter Manager (Setup → Data Management → Parameter Management).
- WAC: Google, WebTrends, Coremetrics. Poziomy: Account, Email, Subscriber, Link.
- Collect Tracking Code zbiera dane. Einstein Web Recommendations code wyświetla rekomendacje.
- Wysyłki partnerów bez dostępu do MC → Distributed Marketing.
- User nie widzi Query Studio → przypisz licencję (zakładka Licenses).

## ❓ 5 pytań kontrolnych

1. An administrator is preparing to install Marketing Cloud Connect, but Subscriber Key is not enabled in the Marketing Cloud Engagement account. What should the administrator do first?

- A. Install the managed package and enable Subscriber Key later
- B. Complete a Subscriber Key migration
- C. Create a Synchronized Data Source for contacts
- D. Assign the Marketing Cloud for AppExchange Admin permission

2. Individual email results are not appearing in Sales Cloud for a specific send, although Marketing Cloud Connect is working correctly. What should the administrator check?

- A. Whether the sending data extension is stored in the Salesforce Data Extensions folder
- B. Whether the Standard Profile Center is enabled
- C. Whether the installed package uses the server-to-server integration type
- D. Whether Parameter Manager is configured for the business unit

3. A developer needs to build an integration that adds contacts to a journey and sends push notifications. Which API and setup should be used? (Choose 2)

- A. REST API
- B. SOAP API
- C. An installed package with an API Integration component
- D. A Synchronized Data Source

4. A company wants UTM parameters to be automatically appended to links in all emails sent from a business unit. Which feature should the administrator configure?

- A. Einstein Email Recommendations
- B. Collect Tracking Code
- C. Parameter Manager
- D. Distributed Marketing

5. A Sales Cloud user receives the error “You have not been designated as an Integrated Marketing Cloud user” on the Marketing Cloud tab. What should the administrator do?

- A. Add the user to the Login IP Allowlist
- B. Assign the Marketing Cloud for AppExchange User permission
- C. Create a Custom Profile Center
- D. Assign a Query Studio license

Odpowiedzi (przewiń dopiero po rozwiązaniu)

- B – Subscriber Key jest wymagany przed połączeniem, więc najpierw migracja.
- A – individual email results wracają do CRM tylko przy wysyłce z SFDE.
- A, C – Journey Builder i MobilePush to REST, a aplikacja zewnętrzna łączy się przez installed package z komponentem API Integration.
- C – Parameter Manager dokleja parametry do linków we wszystkich mailach z BU.
- B – to uprawnienie daje dostęp do zakładki Marketing Cloud i wysyłek.

## ✅ Checklista pokrycia

Integrations cz. 1

- ☒ Wstęp (orgi Salesforce + aplikacje zewnętrzne, MC Connect, prerequisites, Synchronized Data Sources, REST vs SOAP)
- ☒ Przegląd: MC Connect, REST & SOAP APIs, Installed Packages (API Integration component)
- ☒ Data Sharing & Access, Installation (6 kroków)
- ☒ Prerequisites: Relationship, Licenses, Custom Tabs, Subscriber Key, Users, Managed Package
- ☒ Synchronized Data Sources, Set Up Object, Filter Options (4), Boolean Filter
- ☒ Permissions (AppExchange User / Admin), Multiple Orgs (CPC), Troubleshooting
- ☒ REST API (7 aplikacji + transactional, kampanie, event notifications), SOAP API

Integrations cz. 2

- ☒ OAuth (OAuth 2.0, Client ID i Secret, token)
- ☒ Installed Packages (Setup → Apps → Installed Packages, API Integration, public app / web app / server-to-server)
- ☒ Scenariusze 1–6

Setup Home

- ☒ Metrics (userzy, treści, shared assets)
- ☒ Setup Assistant + Guidance (struktura danych, treść, wysyłki, analityka)
- ☒ Resources (Trailhead, release notes, wydajność i bezpieczeństwo)

Extension Products

- ☒ Web Analytics Connector (narzędzia, tagowanie linków, 4 poziomy)
- ☒ Google Analytics Integration (journeys)
- ☒ Parameter Manager (ścieżka, cały BU, UTM)
- ☒ Einstein Email Recommendations, Einstein Web Recommendations (Recommendations code, Collect Tracking Code)
- ☒ Distributed Marketing, MC Connect (wysyłki z CRM), Synchronized Data Sources
- ☒ Query Studio (AppExchange) + Licenses
