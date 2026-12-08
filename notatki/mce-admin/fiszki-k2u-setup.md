# Fiszki K2U – Setup

Nov 18, 2026 · @Lukasz

16 fiszek z K2U z działu Setup (Business Units, Users, Roles, Security, Integrations, Setup Home, Extension Products). Zasłoń kolumnę „Odpowiedź” i sprawdź się.

| # | Pytanie (EN) | Odpowiedź | Dlaczego |
| --- | --- | --- | --- |
| 1 | Which permission in a role prevents access to a feature, no matter what other roles grant access to that feature? | Deny | Deny wygrywa z każdym Allow. Rozwiązanie: usuń rolę z Deny (np. Marketing Cloud Viewer) |
| 2 | In Marketing Cloud Engagement, which standard roles should be assigned to a user to grant full administrator permissions? | Administrator and Marketing Cloud Administrator | Administrator = całe Email Studio, Marketing Cloud Administrator = reszta platformy |
| 3 | Which permission provides access to the Marketing Cloud Connect interface in Sales Cloud? | Marketing Cloud for AppExchange User Permission | Daje dostęp do zakładki Marketing Cloud w CRM i możliwość wysyłania |
| 4 | When using Marketing Cloud Connect, which type of profile center is not supported in a multi-org configuration? | Standard Profile Center | Przy multi-org potrzebne są Custom Profile Centers (max jeden na BU) |
| 5 | Where can a Marketing Cloud admin view metrics such as the total number of users in the account? | Setup Home | Metrics: userzy, elementy treści, shared assets |
| 6 | Which tool in Setup Home can be used by a Marketing Cloud admin to set up the data structure? | Setup Assistant | Prowadzi przez konfigurację nowego konta, łącznie ze strukturą danych |
| 7 | What can be used to set up or edit tracking parameters that are automatically appended to links in the emails sent from Marketing Cloud Engagement? | Parameter Manager | Setup → Data Management → Parameter Management, działa dla całego BU (np. UTM) |
| 8 | Which extension product enables business users to initiate pre-configured sends created in Journey Builder? | Distributed Marketing | Userzy Sales Cloud i partnerzy wysyłają gotowe wiadomości bez dostępu do MC |
| 9 | Which feature can be utilized to ensure that exported data can only be received by specific email addresses? | Export Email Allowlist | Eksporty tylko na wskazane adresy i domeny (np. domena firmy) |
| 10 | Which folder can be used to share data extensions across business units? | Shared Data Extensions | Uprawnienia per folder decydują, które BU mogą przeglądać albo aktualizować DE |
| 11 | Where can REST or SOAP API integrations be configured in Marketing Cloud Engagement? | Setup → Apps → Installed Packages | Installed package z komponentem API Integration (public app, web app, server-to-server) |
| 12 | After setting up Marketing Cloud Connect, what can be created in Contact Builder to sync contact data? | Synchronized Data Source | Contact Builder → Data Sources → Synchronized → Set Up Object |
| 13 | Which tool guides an admin through the process of configuring a Marketing Cloud Engagement account? | Setup Assistant | Konfiguracja, struktura danych, treść, wysyłki, analityka |
| 14 | Where can a Marketing Cloud admin access resources such as Trailhead and release notes? | Setup Home | Resources: Trailhead, release notes, wydajność i bezpieczeństwo systemu |
| 15 | Which code is used by Einstein Web Recommendations to gather behavioral data and pass it to Marketing Cloud Engagement? | Collect Tracking Code | Zbiera dane o zachowaniu (wejście). Rekomendacje wyświetla Einstein Web Recommendations code |
| 16 | Where can a Marketing Cloud admin assign licenses to users who require access to Query Studio for Marketing Cloud? | Setup → Installed Packages → Query Studio | Zakładka Licenses w pakiecie Query Studio |
