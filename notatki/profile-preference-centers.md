# Profile & Preference Centers – notatki MCE Admin

Nov 17, 2026 · @Lukasz

Dział: ⚠️ prawdopodobnie Setup (38%) albo Channel Management, przypisanie do sprawdzenia z Exam Guide. „➕ Dodatek ode mnie” oznacza treść spoza materiału K2U.

## 📌 Wstęp i przegląd pojęć

- Zarządzanie profilem i preferencjami każdego subskrybenta jest kluczowe dla skutecznej komunikacji.
- Profile Center i Subscription Center pozwalają subskrybentom kontrolować swoje dane i preferencje komunikacji.
- Profile attributes przechowują dane osoby, np. datę urodzenia i adres email.
- Preference attributes mówią, jak subskrybent chce otrzymywać komunikację.
- Publication lists i suppression lists pomagają przestrzegać preferencji subskrybentów i ułatwiają wypis albo zarządzanie subskrypcjami.
- BrandBuilder i CloudPages pozwalają dopasować Profile i Subscription Center do brandingu firmy.
- One-click unsubscribe i automatic unsubscribes upraszczają zarządzanie preferencjami, budują zaufanie i poprawiają doświadczenie użytkownika.

| Pojęcie | Po ludzku |
| --- | --- |
| Lists | Zbiór subskrybentów: audience wysyłki albo mechanizm do przechwytywania wypisów |
| Profile & Preference Attributes | Profile = cechy subskrybenta. Preference = jak woli dostawać maile |
| Profile Center | Strona WWW, na której subskrybent wpisuje i aktualizuje swoje dane (np. data urodzenia, email) |
| Considerations | Różne zasady użycia centrów, np. opcja wypisu ze wszystkiego |
| Subscription Center | Strona WWW do zarządzania subskrypcjami. Pokazuje publication i suppression lists ustawione jako public |

## 1️⃣ Lists

Lista to zbiór subskrybentów, którzy dostają komunikację od firmy.

| Punkt z materiału | Po ludzku |
| --- | --- |
| Using Lists | Zależnie od typu lista może być audience wysyłki albo mechanizmem do przechwytywania wypisów przy wysyłce, której audience to Data Extension |
| Subscriber Lists | Listy do segmentacji, np. osobna lista na miesięczny newsletter, cotygodniowe kupony, specjalne ogłoszenia |
| Adding Subscribers | Dodajesz ich pojedynczo albo importem pliku |
| All Subscribers | Specjalna lista z każdym subskrybentem. To master list rekordów w Email Studio |
| Joining All Subscribers | Dodanie do dowolnej listy = od razu dodanie do All Subscribers. Subskrybent z DE trafia do All Subscribers przy pierwszej wysyłce do niego |
| Unsubscribes | Wypis z All Subscribers = wypis ze wszystkich list i grup. Ale przywrócenie statusu Active w All Subscribers nie zapisuje go z powrotem na inne listy: musi osobno zrobić opt-in na każdą listę i grupę |

🎯 Pułapka: „Admin przywrócił subskrybentowi status Active w All Subscribers, a ten dalej nie dostaje newslettera.” → przywrócenie w All Subscribers nie przywraca subskrypcji na listach. Trzeba osobnego opt-in na listę newslettera.

## 2️⃣ Publication, Suppression i Exclusion Lists 🎯

| Lista | Po ludzku | Przykład z materiału |
| --- | --- | --- |
| Publication List | Zarządza tym, jak subskrybent dostaje różne kategorie maili lub SMS-ów (newslettery, promocje, alerty o wyprzedażach). Obsługuje wypisy / opt-out z danej kategorii | Wysyłkę newslettera przypisujesz do publication list „Newsletter”. Wypis z tego maila = wypis tylko z newslettera |
| Suppression List | Lista osób, które nie chcą dostawać komunikacji z danej kategorii | Lista hard bounce’ów, zbudowana zapytaniem do Bounce Data View w Automation Studio |
| Exclusion List | Dowolna lista, grupa albo DE wybrana w momencie wysyłki, żeby kogoś z niej wykluczyć. Używana razem z publication albo suppression list | Osoby, które już dostały ten mail wcześniej |

➕ Dodatek ode mnie, skojarzenie: Publication = „na co jestem zapisany” (kategoria), Suppression = „czego nie chcę / do kogo nigdy nie wysyłać”, Exclusion = „tym razem pomiń te osoby” (jednorazowo, przy konkretnej wysyłce).

## 3️⃣ Profile & Preference Attributes (Email Studio)

Profile Attributes

- Przechowują cechy subskrybenta, np. data urodzenia, email.
- Domyślne: Full Name, Email, UserDefined. UserDefined to ogólny atrybut do dowolnego użycia.

Preference Attributes

- Mówią, jak subskrybent woli dostawać maile.
- Mają postać tak / nie na stwierdzenie, np. „Wolę maile w HTML”.
- Każde konto ma domyślny preference attribute HTML Email = Yes.

Creating Attributes: Email Studio → Subscribers → Profile Management albo Preference Management.

Attribute Properties

| Właściwość | Profile attribute | Preference attribute |
| --- | --- | --- |
| Display Order | ✅ | ✅ |
| Attributes | ✅ | ✅ |
| Default Value | ✅ | ✅ |
| Data Type | ✅ | ❌ |
| Minimum Length | ✅ | ❌ |
| Maximum Length | ✅ | ❌ |

Ustawienia profile attributes

| Ustawienie | Co robi |
| --- | --- |
| Data Type | Ogranicza typ danych: Text, Numeric, Date |
| Hidden | Atrybut nie wyświetla się w Profile Center. Subskrybent nie widzi i nie edytuje go |
| Required | Atrybut wymagany przy tworzeniu albo imporcie subskrybentów |
| Read-Only | Atrybut widoczny, ale nieedytowalny w Profile Center |

🎯 Hidden vs Read-Only: Hidden = niewidoczny i nieedytowalny. Read-Only = widoczny, ale nieedytowalny.

Subscriber Data: wartości profile i preference attributes uzupełniają się, gdy subskrybentów tworzysz w UI, dodajesz importem albo przez API.

Data Collection: subskrybenci mogą sami podawać dane przez landing pages Marketing Cloud z formularzami Smart Capture albo przez klasyczne HTML obsługiwane AMPscriptem lub Server-Side JavaScript.

## 4️⃣ Profile Center

Strona WWW, na której subskrybent wpisuje i aktualizuje swoje dane osobowe. Standardowy Profile Center jest w każdym koncie.

| Punkt | Po ludzku |
| --- | --- |
| Attributes | Pozwala aktualizować profile i preference attributes. Wyświetla tylko niehidden i pozwala edytować tylko nie read-only |
| Link | Link do Profile Center jest wymagany w commercial email sends. Jest domyślnie w mailach ze standardowych szablonów. Kod: %%profile_center_url%% |
| Updates | Zmiany z Profile Center zapisują się w All Subscribers. Zapisywanie ich w DE nie jest wspierane. Każdy subskrybent ma jeden zestaw wartości przypisany do Subscriber Key |

⚠️ Według mojej wiedzy SFMC przy commercial send akceptuje kilka linków: %%profile_center_url%%, %%subscription_center_url%% albo %%unsub_center_url%%. Na egzaminie trzymaj się materiału: Profile Center link = required.

🎯 „Subskrybent zmienił dane w Profile Center, ale DE ich nie pokazuje.” → tak ma być: zmiany idą do All Subscribers, a nie do DE.

## 5️⃣ Subscription Center

Strona WWW do zarządzania subskrypcjami. Standardowy Subscription Center jest w każdym koncie.

| Punkt | Po ludzku |
| --- | --- |
| Subscriptions | Subskrybent może zmieniać subskrypcje list ustawionych jako public, niezależnie od tego, czy jest na nich teraz zapisany |
| Link | Link jest zalecany (nie wymagany) w commercial sends. Kod: %%subscription_center_url%% |
| Options | Może się zapisać lub wypisać z każdej listy w sekcji Available Publications. Opcja Unsubscribe from All wypisuje go ze wszystkich publikacji |

🎯 Profile Center link = required, Subscription Center link = recommended (wg materiału).

## 6️⃣ Considerations: zasady użycia centrów

| Punkt | Po ludzku |
| --- | --- |
| CloudPages | Możesz zbudować kolekcję landing pages jako własny (custom) profile albo preference center |
| Customization | BrandBuilder (w Setup) zmienia kolorystykę Profile i Subscription Center na podstawie kolorów z logo. Nowoczesny, responsywny UX wymaga jednak custom preference management |
| Passing Information | Funkcja AMPscript CloudPagesURL() bezpiecznie przekazuje dane z maila subskrybenta na landing page preference center w CloudPages, np. adres email |
| Universal Opt-Out | Unsubscribe From All wypisuje subskrybenta z danego BU albo z całego konta, zależnie od Unsubscribe Setting we właściwościach BU |
| Publication Lists | Pozwalają tworzyć własne statusy subskrypcji w Subscription Center, np. Monthly Newsletter, Weekly Offers |
| Suppression Lists | Jeśli subskrybent wybierze w Subscription Center opcję odpowiadającą suppression list, to jest wypisany (opt-out). Dobra praktyka: używaj albo publication, albo suppression lists do zarządzania preferencjami, nie obu naraz |
| One-Click Unsubscribe | Kliknięcie Unsubscribe w mailu wypisuje od razu z listy użytej do wysyłki, bez wchodzenia do Subscription Center. Kod: %%unsub_center_url%% |
| Automatic Unsubscribes | Subskrybent odpisuje na maila „usuńcie mnie z listy”? Ustaw Unsubscribe Manual Requests = Yes na stronie Reply Mail Management (Email Studio albo Setup), a SFMC wypisze go automatycznie |
| Unsubscribe Setting | Ustawienie we właściwościach BU: czy wypis działa tylko w tym BU, czy we wszystkich BU w Enterprise |

➕ Dodatek ode mnie: CloudPagesURL() szyfruje parametry w linku, więc nie przekazujesz Subscriber Key jawnie. To ta sama zasada co przy MicrositeURL() z notatek o security.

➕ Dodatek ode mnie, przypomnienie z SAP: Reply Mail Management to jeden z 5 elementów SAP. Tu widzisz jego praktyczne użycie.

Ściągawka: trzy linki w mailu

| Kod | Prowadzi do | Wg materiału |
| --- | --- | --- |
| %%profile_center_url%% | Profile Center (dane osobowe) | Wymagany w commercial sends |
| %%subscription_center_url%% | Subscription Center (listy, publikacje) | Zalecany |
| %%unsub_center_url%% | One-click unsubscribe z listy wysyłki | Opcjonalny, wygodny |
