# Fiszki K2U – Contact Model, Data Import, Profile & Preference Centers

Nov 17, 2026 · @Lukasz

12 fiszek z K2U do szybkiej powtórki. Zasłoń kolumnę „Odpowiedź” i sprawdź się.

| # | Pytanie (EN) | Odpowiedź | Dlaczego |
| --- | --- | --- | --- |
| 1 | Which data remains intact in the Send Log data extension after a Contact Delete request? | General tracking data at the job level | Zostają tylko agregaty wysyłki (np. „wysłano do 20 osób”), bez danych usuniętej osoby |
| 2 | Which report shows the total number of unique contacts across all marketing channels? | Contacts Counts | Raport w Analytics Builder. Kontakt w kilku kanałach liczony jest raz |
| 3 | Where is a decrypted file stored once a File Transfer activity completes in Automation Studio? | Safehouse | Tymczasowe, bezpieczne miejsce na pliki odszyfrowane i rozpakowane (usuwane po 21 dniach) |
| 4 | Which keys should be used to manage and relate contacts to ensure consistent identification of subscribers across multiple channels? | Contact Keys | Jeden identyfikator łączy kontakt w Email, SMS i Push |
| 5 | Which type of list contains subscribers who don't want to receive communications of a particular category? | Suppression List | Np. lista hard bounce’ów z Bounce Data View |
| 6 | Which AMPscript function can be used to securely pass information from a subscriber's email to a landing page? | CloudPagesURL() | Bezpiecznie przekazuje dane (np. email) na CloudPage preference center |
| 7 | Which policy can be configured for a data extension to permanently delete the stored records after a specific time period? | Data Retention Policy | Ustawiana przy tworzeniu DE: okres albo konkretna data |
| 8 | Which key should be used to connect the data in a data extension to existing contact records based on a common field? | Foreign Key | Wspólne pole (np. Customer ID) łączy DE z Contact Key w Data Designer |
| 9 | Which data retention policy should be utilized to prevent retention of stagnant data? | Row-Based Data Retention Policy | Delete option = Individual Records, każdy wiersz usuwany po swoim okresie |
| 10 | Which activity can be used to decrypt files in Automation Studio? | File Transfer | Przenosi plik do Safehouse i go odszyfrowuje albo rozpakowuje przed importem |
| 11 | Which attributes can be created to store information about subscribers' characteristics and preferences? | Profile and Preference Attributes | Profile = cechy (np. data urodzenia), Preference = jak woli dostawać maile (tak/nie) |
| 12 | Where can automatic unsubscribes be enabled in Marketing Cloud Engagement? | Reply Mail Management | Ustawienie Unsubscribe Manual Requests = Yes (Email Studio albo Setup) |
