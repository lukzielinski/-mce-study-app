# Channel Management: Mobile Studio, Email Studio, Advertising – notatki MCE Admin

Nov 29, 2026 · @Lukasz

Dział: Channel Management (16%). „➕ Dodatek ode mnie” oznacza treść spoza materiału K2U, 🖱️ to miejsce do przeklikania w Marketing Cloud.

## 📱 Mobile Studio

Mobile Studio = GroupConnect + MobileConnect + MobilePush. Pozwala dotrzeć do klienta na dowolnym urządzeniu mobilnym ze spersonalizowanymi wiadomościami.

| Narzędzie | Kanał | Najważniejsze z materiału |
| --- | --- | --- |
| GroupConnect | LINE i Facebook Messenger | Tworzenie i wysyłka wiadomości, subskrypcje, przegląd aktywności. Kanał LINE rejestrujesz w Setup → Chat Messaging → LINE. Messenger działa tylko przez GroupConnect API |
| MobileConnect | SMS i MMS | Tworzenie, wysyłka, odbiór i tracking. Alerty i wiadomości transakcyjne z szablonów (drag & drop), automatyczne odpowiedzi, keywords |
| MobilePush | Push, inbox, geofence, beacon | Powiadomienia zachęcające do używania aplikacji. Dane z wielu kanałów do targetowania, łączenie z kampaniami email, SMS i social |

### GroupConnect

- Kontakty: dodajesz do LINE Address ID przez Contact Import (Contact Builder) albo Contacts API. Możesz zrobić przefiltrowaną listę według demografii.
- Typy wiadomości: Follow, Outbound, Response, Carousel, Multi-Content.

➕ Follow = powitanie po zaobserwowaniu konta, Outbound = z inicjatywy firmy, Response = odpowiedź na wiadomość usera, Carousel = przewijane karty, Multi-Content = kilka elementów naraz ⚠️ (materiał tego nie opisuje).

### MobileConnect

- Administration (ustawienia konta w Setup): send blockout, From name, headers i footers, subscription information, keywords, short i long codes.
- Contacts: ręcznie albo import .csv do standard list lub all contacts. Filtrowana lista według demografii albo zainteresowań.
- Messages: z szablonów (np. Outbound). Wysyłka od razu, zaplanowana, przez API, przez Automation Studio albo z Journey Builder.
- Codes & Keywords: wysyłki opierają się na codes i keywords. Keywords z poziomu BU są dostępne tylko w tym BU.

➕ Short code = krótki numer do masowych kampanii, long code = zwykły numer telefonu, keyword = słowo wysyłane SMS-em (np. JOIN, STOP, HELP), send blockout = okno ciszy, np. w nocy.

### MobilePush

- Integracja: aplikacja łączy się przez MobilePush SDK. Wymaga aplikacji utworzonej w MobilePush → Administration.
- Kontakty: tworzą się automatycznie, gdy user pobierze i otworzy aplikację z SDK. Można też importować .csv. Filtrowana lista według kryteriów.
- Wiadomości: push i inbox od razu, o wybranej godzinie, przez API, Automation Studio albo Journey Builder.
- Geofence: wiadomość przy wejściu albo wyjściu z okrągłego obszaru wokół punktu na mapie. Beacon: nadajnik ustawiony w konkretnym miejscu.

### Super Messages

Jednostka zużycia dla email, SMS, MMS i MobilePush. Przy SMS/MMS zużycie zależy od mnożnika kraju odbiorcy (koszty, regulacje, złożoność sieci). Przykład z materiału: Australia 14.3, Francja 42.

### Scenariusze

| # | Problem | Rozwiązanie |
| --- | --- | --- |
| 1 | Keyword INSPIRE jest niedostępny przy konfiguracji | Keyword jest już używany w innym BU tego konta |
| 2 | Międzynarodowa kampania SMS zużyła 80% rocznych Super Messages w 3 miesiące | Mnożnik kraju odbiorcy dla SMS/MMS |

🖱️ Mobile Studio → MobileConnect → Administration (keywords, codes, blockout). MobilePush → Administration (aplikacje). Setup → Chat Messaging (LINE).

## ✉️ Email Studio

Email Studio buduje i wysyła spersonalizowane maile: promotional, transactional i triggered.

### Zakładki

| Zakładka | Co tam jest |
| --- | --- |
| Overview | Ostatnie elementy (maile, szablony, DE), przeszłe i zaplanowane wysyłki. Email jako strona startowa: Cloud Preferences → Email (Default Login Preference) |
| Content | Content Builder: bloki wielokrotnego użytku (tekst, HTML, obrazy, przyciski, dynamic content, A/B testing) |
| Subscribers | Listy i DE, Subscriber Key, każdy odbiorca musi mieć poprawny email, profile i preference attributes |
| Interactions | Aktywności (Import, Report, Server-Side JavaScript) i wysyłki (user-initiated albo triggered) |
| A/B Testing | Test maili, subject lines, content blocks, dat i godzin wysyłki, from names, preheaders na 2 grupach. Zwycięzca wg unique open rate albo click-through rate idzie do reszty |
| Tracking | Otwarcia, kliknięcia, niedostarczone. Raporty tutaj nie są już aktualizowane, używaj Analytics Builder |
| Admin | Domyślny header i footer, file locations, keys, sender profiles, delivery profiles |

### Konfiguracja

| Funkcja | Po ludzku |
| --- | --- |
| From Address Management | W Setup: dodajesz adresy do wysyłek, nowy adres trzeba zweryfikować, lista zweryfikowanych |
| Reply Mail Management (RMM) | Odpowiedzi przetwarza automatycznie, a te wymagające człowieka przekazuje dalej |
| Prebuild Burst Sending | Bardzo szybka wysyłka: audience zamrożony, maile budowane przy ustawieniu harmonogramu. Flash sales, komunikaty awaryjne |
| Subject & Preheader Validation | Ostrzeżenie o testowych słowach w temacie i preheaderze (domyślna lista słów) |

### Considerations

- Send Log: send logging trzeba włączyć przed wysyłką, także A/B testem (opcja Enable send logging to a data extension).
- Bounces: subskrybent Bounced, który kliknie link → Active, bounce count = 0.
- Header & Footer: domyślne HTML i text w Setup → Account Settings (CAN-SPAM).

### IP Warming

- Każdy nowy dedicated IP trzeba rozgrzać, bo MBPs nie ufają IP bez historii.
- Małe wolumeny, potem stopniowo więcej. Cel: 30 dni dobrej historii.
- Czas zależy od wielkości listy, jakości listy i zaangażowania.
- Monitoruj hard bounces, bo mocno szkodzą reputacji na starcie.

### Scenariusze

| # | Problem | Rozwiązanie |
| --- | --- | --- |
| 1 | Migracja na MC, nowy IP: od czego zależy czas warmingu? | Wielkość listy, jakość listy, zaangażowanie (open, CTR) |
| 2 | Przegląd wszystkich zweryfikowanych adresów | From Address Management w Setup |
| 3 | Monitorowanie reputacji podczas warmingu | Hard bounces (jakość listy) |
| 4 | Bounced subskrybent klika link | Active, bounce count = 0 |
| 5 | Dedicated IP w SAP współdzielony między kontami | Wystarczający, regularny wolumen. Przerwa > 1 tydzień → zmniejsz i odbuduj wolumen. Przerwa ≥ 3 tygodnie → warming od nowa |
| 6 | Send Log nie zapisał danych z A/B testu | Włącz send logging przed każdą wysyłką A/B |

🖱️ Setup → From Address Management, Reply Mail Management, Account Settings (header i footer). Email Studio → Interactions → wysyłka → opcja send logging.

## 📣 Marketing Cloud Advertising

Marketing Cloud Advertising = dawniej Advertising Studio. Reklamy do klientów i potencjalnych klientów na wielu platformach, koordynacja kampanii w social, mobile, sprzedaży i obsłudze klienta.

- Capabilities: aktywacja danych z CRM do reklam, kampanie reklamowe w Journey Builder, leady z reklam Facebook i Google do DE w MC albo do Lead w Sales Cloud w czasie rzeczywistym.
- Konta reklamowe: Facebook, X (Twitter), Google, LinkedIn, Pinterest, Snapchat. Dodawanie, reauthorize i usuwanie w zakładce Administration w Advertising Audiences.
- Advertising Audiences: targetowanie na Facebook, Instagram, Google Ads, LinkedIn, X, Pinterest, Snapchat.

Use cases: dotarcie do obecnych klientów z konkretnym przekazem, pozyskanie nowych przez seed audiences rozszerzane w lookalike, wykluczenie obecnych klientów z kampanii akwizycyjnych, ponowne zaangażowanie niereagujących subskrybentów email.

### Typy audiences (z listy albo DE)

| Typ | Definicja | Przykłady |
| --- | --- | --- |
| Suppression | Wykluczeni z kampanii, żeby uniknąć zbędnych komunikatów | Niezadowoleni klienci, już zaangażowani w email albo SMS, niedawny rzadki zakup (samochód, dom) |
| Targeted | Grupy wybrane według cech albo zachowań | Niedawni kupujący, rocznice, brak reakcji na ważny mail |
| Lookalike | Nowi klienci podobni do seed audience | VIP i lojalnościowi, największe wydatki, kupujący sezonowo |

🎯 Lookalike w MC Advertising tylko dla Facebooka. Dla Google i X tworzysz je bezpośrednio w tych platformach.

### Zarządzanie, Journey Builder, Lead Capture

- Data Matching: każda platforma ma własne zasady dopasowania. Facebook i Instagram dopasowują po standardowych albo zaawansowanych punktach danych, a match rate rośnie z liczbą pasujących atrybutów.
- Overview tab: aktywności, status audiences, populacja, najlepsze audiences, kontakty, błędy. Przycisk Create Audience.
- Journey Builder: aktywność Ad Audience (dodaje osoby do grupy reklamowej) i Ad Campaign (tworzy kampanię).
- Lead Capture: formularz lead ads na Facebooku albo w Google importuje leady do Marketing Cloud albo do Lead w Sales Cloud.

### Scenariusze

| # | Problem | Rozwiązanie |
| --- | --- | --- |
| 1 | Reklamy na Facebooku, LinkedIn i X: pozyskać nowych i dotrzeć do obecnych klientów | Advertising Audiences: targetowany przekaz + seed audiences rozszerzane w lookalike |
| 2 | Lookalike dla Facebooka, Google i X w MC Advertising | W MC Advertising tylko Facebook, Google i X bezpośrednio w platformach |

🖱️ Menu Advertising → Advertising Audiences → zakładki Overview i Administration. Journey Builder → panel aktywności → Ad Audience i Ad Campaign (jeśli są w licencji).

## 🎯 Pułapki z Channel Management

- MobileConnect = SMS/MMS, MobilePush = push w aplikacji, GroupConnect = LINE i Messenger.
- Messenger tylko przez API. LINE rejestrujesz w Setup → Chat Messaging → LINE.
- Keywords z poziomu BU tylko w tym BU. Niedostępny keyword = zajęty w innym BU.
- Kontakty MobilePush tworzą się po pobraniu i otwarciu aplikacji z SDK.
- Geofence: wejście albo wyjście z obszaru.
- Super Messages: SMS/MMS z mnożnikiem kraju.
- Zwycięzca A/B: unique open rate albo CTR.
- Raporty w Tracking w Email Studio nie są aktualizowane → Analytics Builder.
- Send logging włączasz przed każdą wysyłką, także A/B.
- Bounced + kliknięcie = Active, bounce count 0.
- Domyślny header i footer → Setup → Account Settings.
- Flash sale → Prebuild Burst Sending. Testowy temat w produkcji → Subject/Preheader Validation.
- Warming: 30 dni historii, monitoruj hard bounces. Przerwa > 1 tydzień = zmniejsz wolumen, ≥ 3 tygodnie = od nowa.
- Advertising Studio = Marketing Cloud Advertising. Lookalike w MC Advertising tylko dla Facebooka.
- Konta reklamowe: dodawanie, reauthorize, usuwanie w zakładce Administration.

## 🃏 Fiszki

| # | Question (EN) | Answer |
| --- | --- | --- |
| 1 | Which Mobile Studio product sends SMS and MMS messages? | MobileConnect |
| 2 | Which Mobile Studio product sends messages through LINE and Facebook Messenger? | GroupConnect |
| 3 | How can Facebook Messenger be used with GroupConnect? | Only through the GroupConnect API |
| 4 | Where is a LINE channel registered for GroupConnect? | Setup → Chat Messaging → LINE |
| 5 | Which message types does GroupConnect support? | Follow, Outbound, Response, Carousel, Multi-Content |
| 6 | Why might an SMS keyword be unavailable during setup? | It is already used in another business unit |
| 7 | What is required to integrate a mobile app with MobilePush? | MobilePush SDK + an app created in MobilePush → Administration |
| 8 | When are MobilePush contacts created automatically? | When a user downloads and opens the app with the SDK |
| 9 | When is a geofence message sent? | When a device enters or exits a circular boundary around a point |
| 10 | Why can international SMS consume Super Messages quickly? | A destination-country multiplier applies to SMS/MMS |
| 11 | Which metrics can pick the winner of an A/B test? | Highest unique open rate or highest click-through rate |
| 12 | Which tool should be used for reports instead of Email Studio Tracking? | Analytics Builder |
| 13 | Where are verified From addresses managed? | Setup → From Address Management |
| 14 | Which feature sends emails very fast for flash sales? | Prebuild Burst Sending |
| 15 | Which feature warns about test words in the subject and preheader? | Subject/Preheader Validation |
| 16 | What must be done for an A/B test send to appear in the Send Log? | Enable send logging before the send |
| 17 | What happens when a Bounced subscriber clicks a link? | Status becomes Active and bounce count resets to zero |
| 18 | Where are default email headers and footers configured? | Setup → Account Settings |
| 19 | What is the goal of IP warming? | Build 30 days of positive sending history |
| 20 | What should be done after 3+ weeks without sending from a dedicated IP? | Restart warming from day one |
| 21 | What was Marketing Cloud Advertising formerly called? | Advertising Studio |
| 22 | For which platform can lookalike audiences be created in Marketing Cloud Advertising? | Facebook only |
| 23 | What are the three types of advertising audiences? | Suppression, targeted, lookalike |
| 24 | Which Journey Builder activities support advertising? | Ad Audience and Ad Campaign |
| 25 | Where are leads from Facebook or Google lead forms imported? | Marketing Cloud or the Lead object in Sales Cloud |
