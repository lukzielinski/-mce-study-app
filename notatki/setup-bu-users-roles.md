# Setup: Business Units, Users, Roles, Security – notatki MCE Admin

Nov 17, 2026 · @Lukasz

Dział: Setup (38%). Cel lekcji: Given a scenario, implement the configuration of business units, users/permissions, and security/passwords. „➕ Dodatek ode mnie” oznacza treść spoza materiału K2U.

## 📌 Wstęp i cztery obszary Setup

- Konfiguracja business units, users, permissions i security settings utrzymuje konto w porządku i bezpieczne.
- Business units tworzysz, żeby rozdzielić i kontrolować dostęp dla różnych marek albo oddziałów. Treści i dane zostają tam, gdzie powinny.
- Roles i permissions dają userom dostęp do funkcji według ich stanowiska.
- Admin zarządza userami: dodaje i wyłącza userów, resetuje hasła, zmienia uprawnienia i przypisane BU.
- Admin konfiguruje też konta SFTP do bezpiecznego przesyłania danych.
- Session timeout, polityki haseł i MFA chronią przed nieautoryzowanym dostępem.
- Całość umożliwia sprawną współpracę, bezpieczną pracę i zgodność z polityką firmy.

| Obszar | Co obejmuje |
| --- | --- |
| Business Units | BU dla marek lub oddziałów, kontrola dostępu do treści przez role i uprawnienia. Do BU przypisujesz userów i role |
| Users & Passwords | Dodawanie userów, zmiana uprawnień i ustawień, zmiana i reset haseł, wyłączanie userów, przypisywanie BU. Do tego konta SFTP |
| Security | Session timeout, konwencje username i haseł, ustawienia logowania, MFA |
| Roles & Permissions | Dostęp do obszarów i funkcji według stanowiska. Shared Items do współdzielenia brandingu, treści i obrazów |

## 1️⃣ Business Units

BU kontrolują dostęp do informacji i ich współdzielenie. Są dostępne w kontach Enterprise 2.0.

| Punkt z materiału | Po ludzku |
| --- | --- |
| Using Business Units | Firma z kilkoma oddziałami lub markami tworzy BU dla każdej. Userzy w BU widzą swoje treści. Role i permissions decydują, co mogą robić w danym BU |
| Access & Sharing | User w BU ma dostęp do wszystkich elementów utworzonych w tym BU. Żeby udostępnić coś innym BU, wrzucasz to do folderu shared items w sekcjach Content i Subscribers |
| Organizing Business Units | Strukturę BU dopasowujesz do potrzeb: może odwzorowywać procesy pracy, dane demograficzne lub behawioralne subskrybentów albo strukturę organizacyjną firmy |
| Creating Business Units | Setup → Business Units → Create. Pola: Name, Description, Time Zone, Date Format, Business Unit Parent, Email Display Name, Email Reply Address, Physical Address, Unsubscribe Settings |
| Adding Users | Setup → Users → wybierz usera → Manage Business Units. Wybierasz domyślny BU usera i powiązane BU |
| Assigning a Role | Setup → Business Units → wybierz BU → Manage Roles. Rola trafia do wszystkich userów w tym BU. Force inheritance przypisuje ją też wszystkim child BU |

➕ Dodatek ode mnie, powiązania z poprzednimi lekcjami:

- Unsubscribe Settings przy tworzeniu BU to to samo ustawienie, które decyduje, czy Unsubscribe from All wypisuje z jednego BU, czy z całego Enterprise (lekcja o Profile & Preference Centers).
- Nowy BU dziedziczy security settings od rodzica, dopóki nie zmienisz w nim żadnego ustawienia (notatki „Security deep dive”).

## 2️⃣ Subscriber Filters

Subscriber Filters w koncie Enterprise 2.0 dają BU dostęp do komunikacji z określonymi subskrybentami.

| Punkt | Po ludzku |
| --- | --- |
| Creating a Filter | Setup → Business Units → wybierz BU → Define Subscriber Filter. Kryteria budujesz z warunków i grupowań |
| Considerations | User, który definiuje filtr, musi być w parent BU i mieć uprawnienie Define Subscriber Filter. Każdy child BU, który ma wysyłać do All Subscribers, musi mieć zdefiniowany filtr |
| Example | Firma działa w kilku regionach, a każdy region to osobny BU. Filtr po atrybucie region sprawia, że BU „Polska” widzi tylko subskrybentów z Polski |

🎯 „Child BU nie może wysłać do All Subscribers.” → brakuje Subscriber Filter dla tego BU.

## 3️⃣ Users

Admin zarządza userami na stronie Users w Setup.

| Punkt | Po ludzku |
| --- | --- |
| User Management | Dodawanie userów, zmiana uprawnień i ustawień, zmiana i reset haseł, wyłączanie userów, przypisywanie BU |
| User Information Fields | Przy tworzeniu usera: Name, Reply Email Address, Add to From Name Dropdown, Notification Email Address, Username, External Key, Time Zone, Culture Code, API User, Temporary Password |
| Disabling Users | Wyłączasz usera, żeby zwolnić licencję dla kogoś innego. Jego security record zostaje w koncie, więc można go później włączyć ponownie. ❗ Wyłączenie nie zatrzymuje automatyzacji ani wysyłek, które ten user utworzył |
| Password | Admin może zmienić albo zresetować hasło usera. Hasło: maksymalnie 30 znaków + zgodność z konwencjami z Security Settings |
| User Permissions | Uprawnienia decydują, co user może robić. Każde uprawnienie możesz włączyć albo wyłączyć dla pojedynczego usera |
| SFTP Users | Do 10 kont SFTP na jeden MID. Ścieżka: Setup → Data Management → FTP Accounts. Domyślny username = MID konta |
| SFTP User Password | Każde konto SFTP wymaga hasła. Później zmieniasz je opcją Reset Password |

⚠️ W notatkach z Trailhead było, że całe konto ma jedno hasło FTP. Tutaj materiał mówi o do 10 kontach SFTP na MID, każde z własnym hasłem. Możliwe, że Trailhead upraszczał albo opisywał starszy stan. Na egzaminie przy pytaniu o liczbę kont SFTP wybierz 10 na MID.

## 4️⃣ Roles & Permissions

Role i uprawnienia dają userom dostęp do obszarów i funkcji potrzebnych na ich stanowisku.

Role Assignment: Setup → Users → wybierz usera → Manage Roles. Rolę przypisujesz bezpośrednio userowi albo w kontekście konkretnego BU.

Standardowe role 🎯

| Standard Marketing Cloud Roles (5) | Standard Email Studio Roles (4) |
| --- | --- |
| Marketing Cloud Administrator | Administrator |
| Marketing Cloud Viewer | Content Creator |
| Marketing Cloud Channel Manager | Data Manager |
| Marketing Cloud Security Administrator | Analyst |
| Marketing Cloud Content Editor/Publisher | — |

| Punkt | Po ludzku |
| --- | --- |
| Custom Roles | Własna rola, lepiej dopasowana do potrzeb firmy. Tworzysz ją na stronie Roles w Setup → Create |
| Example | User, który ma dodawać userów, konfigurować funkcje, sprawdzać contact counts i przeglądać kampanie w Journey Builder, dostaje role Administrator + Marketing Cloud Administrator |
| Administrator Roles | Administrator i Marketing Cloud Administrator dają dostęp do większości funkcji. Salesforce zaleca ograniczać liczbę userów z tymi rolami (minimum potrzebnych uprawnień) |
| Deny Permission | Deny blokuje funkcję niezależnie od tego, co dają inne role |
| Permissions in roles | W rolach zaznaczasz uprawnienia do funkcji i obszarów. Role standardowe mają domyślne uprawnienia |

Ze scenariusza 3 w materiale:

- Marketing Cloud Administrator dotyczy głównie wszystkich funkcji Engagement poza Email Studio.
- Administrator (rola Email Studio) daje dostęp do wszystkiego w Email Studio: setup, tworzenie maili, tworzenie DE.

🎯 Skojarzenie: „Marketing Cloud …” = cała platforma poza Email Studio, rola bez prefiksu = Email Studio.

## 5️⃣ Shared Items

Shared Items służą do współdzielenia brandingu, treści i obrazów dla maili, landing pages i stron między BU w koncie Enterprise 2.0.

| Punkt | Po ludzku |
| --- | --- |
| Shared Item | Może to być email, template, portfolio, data extension albo content area w folderze shared items. Dostęp kontrolujesz rolami i uprawnieniami |
| Data Extensions | DE udostępniasz, przenosząc je do folderu Shared Data Extensions (albo jego podfolderu). Uprawnienia per folder decydują, które BU mogą DE przeglądać albo aktualizować |
| Folders | Foldery można współdzielić między BU w tym samym koncie Enterprise 2.0. Elementy w shared folders widzą wszyscy userzy w BU z odpowiednimi uprawnieniami |
| Shared Data Extensions | DE można udostępniać konkretnym BU i ustawiać różne uprawnienia |

## 6️⃣ Security

Setup → Security → Security Settings. Sekcje: Session Settings, Username and Logins, Password Policies, Single Sign-On Settings, Data Export Settings, Connection Security, Audit Trail.

| Punkt | Po ludzku |
| --- | --- |
| Session Timeout | Po ilu minutach bezczynności system wyloguje usera. Zalecane: 20 minut |
| Username and Login | Np. Minimum Username Length i IP Allowlist. Enable Username and Password for Web Services = No sprawia, że userzy nie wejdą do API swoim loginem i hasłem do Marketing Cloud |
| Password Policies | Minimum Password Length, Password Complexity, Enforce Password History, User Passwords Expire In |
| Data Export Settings | Enforce Export Email Allowlist: eksporty tylko na wskazane adresy i domeny. Adresy i domeny dodajesz na stronie Export Email Allowlist w Setup |
| Login IP Allowlist | Blokuje dostęp z nieautoryzowanych IP przez UI i przez API. Zakresy IP dodajesz na stronie Login IP Allowlist w Setup |
| MFA | Dodatkowa warstwa ochrony przed phishingiem, credential stuffing i przejęciem konta |
| Audit Trail | Security admin widzi rekordy dostępu i aktywności. Włączasz: Setup → Security → Security Settings → Enable Audit Logging Data Collection |

⚠️ Nazwa checkboxa: tu „Enable Audit Logging Data Collection”, a w Trailhead było „Enable Audit Trail Data Collection”. Na egzaminie rozpoznasz je po słowach „Audit” i „Data Collection”.

Export Email Allowlist w dwóch krokach (z materiału):

- Wymuszasz go w Setup → Security → Security Settings (Enforce Export Email Allowlist).
- Dodajesz adresy i domeny na stronie Export Email Allowlist w Setup.

## 🎬 Scenarios & Solutions (wszystkie 6 z materiału)

| # | Problem | Rozwiązanie z materiału |
| --- | --- | --- |
| 1 | Cosmic Solutions: user nie może wysyłać maili. Ma role Content Creator, Data Manager i Marketing Cloud Viewer | Usuń rolę Marketing Cloud Viewer. To zwykle najbardziej restrykcyjna rola: ma Deny m.in. na Email Send Wizard, a Deny wygrywa z uprawnieniami z innych ról |
| 2 | Cosmic Retail: eksport danych trackingowych mailem tylko na adresy z domeny cosmicretail.com, ale userzy mają dalej widzieć dane w koncie | Export Email Allowlist: dodaj domenę cosmicretail.com w Setup → Security → Export Email Allowlist. Dotyczy subscriber exports i eksportów z tracking pages |
| 3 | Cosmic Financial: mało licencji, campaign manager idzie na długi urlop rodzicielski, a zastępca potrzebuje pełnych uprawnień admina | Wyłącz konto campaign managera (zwalnia licencję), utwórz nowego usera dla zastępcy i daj mu role Administrator + Marketing Cloud Administrator |
| 4 | Cosmic Outfitters: nowi userzy w BU, a jeden BU ma widzieć i edytować DE kampanii B2C, ale nie B2B | Userów dodajesz przez Setup → Users → Manage Business Units. DE B2C i B2B trzymasz w osobnych folderach w Shared Data Extensions z uprawnieniami per folder |
| 5 | Cosmic Solutions: userzy nie mogą wchodzić do API swoimi danymi logowania + trzeba zmienić hasło głównego konta SFTP | Enable Username and Password for Web Services = No w Security Settings. Hasło SFTP: Setup → Data Management → FTP Accounts → Reset Password |
| 6 | Cosmic Solutions: skrócenie session timeout z 4 godzin do 20 minut | Setup → Security → Security Settings → Session Timeout = 20 min. Krótszy czas bezczynności zmniejsza ryzyko przejęcia porzuconej sesji |

➕ Dodatek ode mnie do scenariusza 3: wyłączony user zostaje w koncie, więc po powrocie z urlopu możesz go włączyć ponownie (najpierw wyłączając konto zastępcy, żeby zwolnić licencję). Jego automatyzacje przez cały czas działają normalnie.

## 🎯 Pułapki z tej lekcji

- BU są dostępne w Enterprise 2.0.
- Rola z Manage Roles na poziomie BU trafia do wszystkich userów tego BU. Force inheritance = także do child BU.
- Child BU bez Subscriber Filter nie wyśle do All Subscribers. Filtr definiuje user z parent BU z uprawnieniem Define Subscriber Filter.
- Wyłączenie usera zwalnia licencję, ale nie zatrzymuje jego automatyzacji i wysyłek.
- Hasło usera: max 30 znaków.
- SFTP: do 10 kont na MID, username domyślnie = MID, zmiana hasła = Reset Password.
- Deny wygrywa zawsze. Typowy winowajca to Marketing Cloud Viewer.
- Administrator = Email Studio. Marketing Cloud Administrator = reszta platformy. Pełny admin potrzebuje obu. Liczba adminów powinna być ograniczona.
- DE dla wybranych BU → Shared Data Extensions + uprawnienia per folder.
- Brak dostępu do API loginem i hasłem → Enable Username and Password for Web Services = No.
- Eksporty tylko do domeny firmy → Export Email Allowlist. Logowanie tylko z sieci firmy → Login IP Allowlist.

## ✅ Checklista pokrycia

- ☒ Wstęp (BU, role, zarządzanie userami, SFTP, session timeout, hasła, MFA)
- ☒ Przegląd: Business Units, Users & Passwords, Security, Roles & Permissions (+ Shared Items)
- ☒ Business Units: Enterprise 2.0, Using, Access & Sharing (shared folders w Content i Subscribers), Organizing
- ☒ Creating Business Units (Setup → Business Units → Create + 9 pól)
- ☒ Adding Users (Manage Business Units, default i powiązane BU)
- ☒ Assigning a Role (Manage Roles, force inheritance)
- ☒ Subscriber Filters: definicja, Creating (Define Subscriber Filter), Considerations (parent BU + uprawnienie, filtr dla child BU), Example (region)
- ☒ Users: User Management, User Information Fields (10 pól)
- ☒ Disabling Users (licencja, security record, automatyzacje działają)
- ☒ Password (max 30 znaków, zgodność z Security Settings)
- ☒ User Permissions (per user)
- ☒ SFTP Users (10 na MID, Setup → Data Management → FTP Accounts, username = MID), SFTP User Password (Reset Password)
- ☒ Role Assignment (Manage Roles, bezpośrednio albo w kontekście BU)
- ☒ Standard Marketing Cloud Roles (5), Standard Email Studio Roles (4)
- ☒ Custom Roles (Roles → Create), Example, Administrator Roles (ograniczać), Deny Permission, domyślne uprawnienia ról
- ☒ Shared Items: definicja, typy, Data Extensions (Shared Data Extensions + uprawnienia per folder), Folders, Shared Data Extensions
- ☒ Security Settings (7 sekcji)
- ☒ Session Timeout (20 min)
- ☒ Username and Login (Minimum Username Length, IP Allowlist, Web Services = No)
- ☒ Password Policies (4 ustawienia)
- ☒ Data Export Settings (Enforce Export Email Allowlist + strona Export Email Allowlist)
- ☒ Login IP Allowlist (UI + API)
- ☒ MFA
- ☒ Audit Trail (Enable Audit Logging Data Collection)
- ☒ Scenariusze 1–6
