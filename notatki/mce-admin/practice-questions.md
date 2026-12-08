# MCE Admin – Practice Questions (verified, printable)

Nov 27, 2026 · @Lukasz

68 practice questions for the Salesforce Certified Marketing Cloud Engagement Administrator exam, reworded from the original PDF and checked against the K2U study guide. Questions 1–55 and 68 have verified answers. Questions 56–67 carry the best available answer and are marked "(not fully confirmed)" in the answer key. The answer key is at the end.

## Questions 1–17

1. A company has an Enterprise 2.0 account with Contact Delete enabled. Where should a contact deletion request be performed?

- A. In the specific business unit
- B. Only in the top-level (parent) account
- C. In the top-level account and every business unit
- D. All of the above

2. A sister company will start sending email from a new domain. Which THREE options can be used to validate a new domain for sending? (Choose 3)

- A. Create a new sender or delivery profile
- B. Set up a new account
- C. Verify individual From addresses
- D. Register the domain using domain registration
- E. Use authenticated domains

3. Which feature lets sales users promote marketing campaigns from Sales Cloud without accessing Marketing Cloud directly?

- A. Marketing Engaged
- B. Distributed Marketing
- C. Cloud Connect
- D. Sales Connect

4. What does the Marketing Cloud and Google Analytics 360 integration provide?

- A. Analytics 360 reports and views in Marketing Cloud
- B. Easier access to Marketing Cloud email engagement data in Analytics 360
- C. Second- and third-party data in Marketing Cloud
- D. A and B
- E. B and C

5. True or false: a Contact Delete request removes contact data from sendable data extensions but does not affect data in non-sendable data extensions.

- A. True
- B. False

6. What is included in a Sender Authentication Package (SAP)?

- A. A shared IP address, link and image wrapping, and Reply Mail Management
- B. A domain and a dedicated IP address only
- C. A domain, a dedicated IP address, link and image wrapping, and Reply Mail Management
- D. SSL and DKIM authentication only

7. A company must prevent sensitive contact data from being stored in its Marketing Cloud database. What should it use?

- A. Encrypted sending
- B. PII encryption
- C. Data tokens
- D. Tokenized Sending

8. Where in Setup can an admin create a default header and footer for emails?

- A. Email Studio Settings
- B. Content Builder Settings
- C. Account Settings
- D. Campaign Settings

9. A company wants to pass a subscriber's email address from a promotional email to a landing page through a URL parameter. Which capability transmits it securely?

- A. The CloudPagesURL AMPscript function
- B. Web Analytics Connector
- C. Link wrapping

10. A nightly automation with a File Transfer and an Import activity started failing after an IT change. The admin suspects bad rows in the CSV file. How can the admin receive details about the bad rows?

- A. Add a notification email address to the import definition
- B. Add a notification email address for runtime errors in the automation
- C. Move the import into its own automation and add a notification email
- D. Move the File Transfer into its own automation and add a notification email

11. An admin needs the total number of emails sent across all business units in the last calendar year. Where should the admin look?

- A. Email Studio > Tracking > Sends
- B. Email Studio > Subscribers > All Subscribers
- C. Analytics Builder > Reports
- D. Contact Builder > All Contacts > Email

12. Which security setting prevents users from accessing the API with their Marketing Cloud user credentials?

- A. Select Enable Audit Trail Data Collection
- B. Deselect Exclude API Users From Password Expiration
- C. Select Identity Verification
- D. Deselect Enable Username and Password for Web Services

13. A company purchased one SAP to keep its branding on every marketing communication. What will the SAP achieve?

- A. The standard profile center will display the company's branding
- B. A different click domain can be used for each brand
- C. The dedicated IP is warmed up automatically
- D. Image URLs are wrapped with the brand's domain

14. Which report shows how a specific content area within a triggered send email is performing?

- A. Email Performance by Attribute
- B. Dynamic Content for Triggered Sends
- C. Impression Tracking for Triggered Sends
- D. Account Send Summary

15. An admin must automatically add four tracking parameters to all links in emails sent from Email Studio. Which solution should be used?

- A. Marketing Cloud Connect
- B. Google Analytics 360
- C. Web Analytics Connector
- D. AMPscript

16. What must be considered for profile and preference centers when enabling Marketing Cloud Connect multi-org?

- A. Branding is inherited from the default business unit
- B. Multi-org does not support the standard profile center
- C. Profile and preference centers are configured in Salesforce CRM settings
- D. Profile and preference centers are created automatically for each business unit

17. While setting up an SMS campaign, an admin finds that the desired keyword is unavailable. What is the most likely cause?

- A. The keyword has too many characters
- B. The keyword is a reserved word
- C. The keyword fails content standards
- D. The keyword is already used in another business unit

## Questions 18–34

18. A new admin wants to confirm that a Sender Authentication Package (SAP) is set up on the account. Which TWO observations would confirm it? (Choose 2)

- A. CloudPages URLs are served from the company's domain (for example, cloud.email.company.com)
- B. Users receive Marketing Cloud password reset emails from the company's domain
- C. Tracked links in received emails start with the company's domain (for example, click.email.company.com)
- D. The Marketing Cloud login page uses the company's domain and colors

19. When should an admin create separate business units for each of a company's brands?

- A. When multiple brand logos must fit in an email header
- B. When brand-specific private domains are needed to wrap images and links
- C. When SSL certificates are needed for Content Builder and Portfolio images
- D. When a new sender profile is needed for transactional emails

20. Employees are not receiving company marketing emails because spam filters block them. What should the admin do?

- A. Import employee addresses into All Subscribers with an Active status
- B. Make sure employees opted in to the test list or data extension
- C. Ask employees to use personal email addresses
- D. Give the IT team the relevant Marketing Cloud IP addresses to allowlist in the spam filter

21. A user reports that Sales Cloud data used in journeys through Marketing Cloud Connect is not up to date. Where should the admin start troubleshooting?

- A. Automation Studio > File Transfers
- B. Contact Builder > Data Sources
- C. Contact Builder > Synchronized Data Extensions
- D. Email Studio > Synchronized Data Extensions

22. A customer wants to automate three membership renewal emails: one month before, one week before, and on the renewal date. A master audience is updated in real time through the API. Which steps should the automation include?

- A. Three Filter activities followed by three Send activities to the filtered audiences
- B. An Import activity followed by three Send activities to the master data extension
- C. Three Send activities to the master data extension
- D. An Import activity, three Filter activities, and three Send activities

23. A governance team requires that users can view data in Marketing Cloud but cannot export it without approval. Which feature meets this requirement?

- A. Audit Trail
- B. Identity Verification
- C. IP Allowlist
- D. Export Email Allowlist

24. A company uses MobilePush and Email in the same account and wants to avoid duplicate contact records. How should the unique identifier be set up?

- A. Use a third-party system to identify and delete duplicate Contact Keys
- B. Control Contact Key values in Email and let Marketing Cloud tie MobilePush records automatically
- C. Use the keys auto-generated by Marketing Cloud for each channel
- D. Strategically control Contact Key values and tie records together across channels with this key

25. A File Drop automation fails on its Import activity. The import expects a fixed filename pattern, but the dropped files include seconds and milliseconds in the name. What should the admin do?

- A. Make sure the files are placed in the correct SFTP subfolder
- B. Make sure the team adds a date stamp to avoid duplication
- C. Use %%FILENAME_FROM_TRIGGER%% in the Import File activity
- D. Enter the exact filename used by the trigger in the Import File activity

26. Which functionality exists in Journey Builder but not in Automation Studio?

- A. Sending an email to a Salesforce audience
- B. Running Server-Side JavaScript natively
- C. Waiting for a duration or until a specific time
- D. Converting a qualified Lead to a Contact

27. Where in Setup can an admin update the Marketing Cloud SFTP password?

- A. Data Management
- B. Security
- C. Company Settings
- D. Feature Settings

28. A business unit uses the SAP domain de.company.com. The team wants CloudPages on a different domain, de-special.company.com. How can the admin meet this requirement?

- A. CloudPages must use the default pages domain
- B. CloudPages must use the SAP domain
- C. Purchase a new private domain for CloudPages
- D. Purchase a new SAP for the new domain

29. A subscriber with a Bounced status clicks a link in an email. What happens to the subscriber's status?

- A. The status stays Bounced until the next successful send
- B. The status changes to Active and the bounce count is reset to zero
- C. The status changes to Held
- D. The status changes to Unsubscribed

30. While configuring Marketing Cloud Connect, an admin opens the Marketing Cloud tab in Sales Cloud and sees: “You have not been designated as an Integrated Marketing Cloud user.” What should be done?

- A. Add the admin to the Login IP Allowlist
- B. Assign the Marketing Cloud for AppExchange User permission to the admin's Salesforce user
- C. Create a Custom Profile Center
- D. Enable Username and Password for Web Services

31. A company is setting up a Send Log data extension. What should be considered for its long-term success?

- A. Make it sendable so it can be used for resends
- B. Configure a data retention policy to limit how many records it keeps
- C. Share it with all business units
- D. Store every send attribute without limits for future reporting

32. Where can an admin view all verified email addresses used for sending?

- A. Setup > From Address Management
- B. Email Studio > Subscribers > All Subscribers
- C. Setup > Export Email Allowlist
- D. Contact Builder > All Contacts

33. A Contact Delete request was processed for some previously sent-to subscribers, but not for all contacts. Which TWO types of data still exist in the account? (Choose 2)

- A. Contact-specific data at the job level
- B. Contact data in non-sendable data extensions
- C. General tracking data at the job level
- D. Contact data in sendable data extensions

34. A scheduled daily query sometimes fails. How can the admin receive a notification when it fails?

- A. Add an email address in the automation's Runtime Error or Skipped Run notification settings
- B. Install the Marketing Cloud mobile app to receive push messages
- C. Add an email address in the Query Activity notifications field
- D. Configure the Event Notification Service in Setup

## Questions 35–51

35. A company purchased an SAP. The admin wants to make sure the private domain used as the From address is verified. What should the admin do?

- A. Nothing; the SAP private domain does not need to be verified
- B. Verify each From address on the domain individually with a verification email
- C. Import the addresses into a data extension and send a verification email to each
- D. Register the private domain using domain registration

36. Which Salesforce account type merges an account and a contact into a single view?

- A. Person Account
- B. Commercial Account
- C. User Account
- D. Consumer Account

37. Which statement about business units is true?

- A. A business unit can have multiple SAPs
- B. A business unit can have only one private domain
- C. A business unit cannot inherit an SAP from a parent business unit
- D. A business unit can have multiple private domains

38. Which TWO statements about All Contacts in Contact Builder are true? (Choose 2)

- A. All Contacts automatically links records across studios and channels
- B. All contacts are subscribers
- C. All Contacts functions at the parent level
- D. All Contacts functions across all channels in Marketing Cloud

39. What does Salesforce use on the back end to uniquely identify a contact throughout Marketing Cloud?

- A. Contact Key
- B. Subscriber Key
- C. Subscriber ID
- D. Contact ID

40. An admin wants the team to be notified when an automation errors. How should this be done?

- A. Configure a Notification activity in the Summary tab
- B. Configure a notification setting under Setup
- C. Configure it in the Workflow tab of the automation
- D. Add email addresses in the automation's notification settings

41. Which is considered a best practice for the contact deletion process?

- A. Move unengaged subscribers to a synchronized data extension
- B. Unsubscribe unengaged contacts from individual channels instead of deleting them
- C. Move unengaged subscribers to a separate data extension
- D. Delete unengaged subscribers to reduce cost

42. An admin must grant full administrator permissions to a new user. Which TWO standard roles should be assigned? (Choose 2)

- A. Administrator
- B. Marketing Cloud Security Administrator
- C. Marketing Cloud Administrator
- D. Data Manager

43. An email specialist wants to run quality checks with the Validate function before sending. Which THREE items does Validate check? (Choose 3)

- A. Grammar and spelling in the email text
- B. Words or phrases that may trigger spam filters
- C. Correct syntax of AMPscript in the email code
- D. That each content area specified in a dynamic content rule exists
- E. That personalization strings map to attributes or data extension fields

44. A company is warming a new dedicated IP address and monitoring deliverability across major ISPs. Which bounce type indicates the ISPs' view of the company's sending reputation?

- A. Block
- B. Hard
- C. Technical
- D. Soft

45. How does Einstein Content Selection use weather to customize content?

- A. It prioritizes emails to areas with bad weather
- B. It selects matching values for contacts based on forecasts
- C. It selects one primary weather event and one hero image for all contacts
- D. It stores weather data for each subscriber location

46. A user cannot send emails. The user has three roles: Content Creator, Data Manager, and Marketing Cloud Viewer. What should the admin do?

- A. Remove the Marketing Cloud Viewer role
- B. Edit permissions and deselect Deny for email sending
- C. Add the Marketing Cloud Channel Manager role
- D. Edit permissions and grant permission to send

47. An admin is creating new business units and needs to assign several users to them. How should the admin do this?

- A. Search for the user, select the name, and click Manage Business Units
- B. Search for the user, select the name, and click Edit Business Units
- C. Re-import the users to update their business units
- D. Give users permission at the top level to assign their own business units

48. The Contacts Count report shows 500,000 contacts. The account has 300,000 email subscribers, 200,000 synchronized contacts, and 75,000 mobile subscribers. Why is the total lower than the sum of all sources?

- A. Synchronized contacts are counted only after a send
- B. Only active email subscribers are counted
- C. Contacts overlap between channels and each unique contact is counted once
- D. Mobile subscribers are not counted as contacts

49. Three months after launching a global SMS program, a company has already used 75% of its annual Super Messages. What is the most likely reason?

- A. A multiplier is applied to each SMS message based on the destination country
- B. MobilePush was enabled by mistake and consumes Super Messages when unused
- C. Each email consumes five Super Messages below a certain threshold
- D. Most of the subscriber base is in the United States

50. A company sees reduced deliverability on large sends. Which part of deliverability is tied to hitting spam traps?

- A. Sender authentication
- B. List hygiene
- C. Content quality
- D. Send time optimization

51. A company placed an encrypted file on the Marketing Cloud SFTP and uses a File Transfer activity to decrypt it. Where is the decrypted file stored after the activity completes?

- A. The original SFTP folder
- B. The target data extension
- C. The Safehouse
- D. A selected SFTP folder

## Questions 52+

52. An administrator needs to identify which Marketing Cloud data stack (instance) their account is hosted on. Which identifier should they use?

- A. MID (Member ID)
- B. Node ID
- C. Org ID
- D. Database ID

53. How can an administrator find information about the current status of their Marketing Cloud instance?

- A. Hover over the account name and click the Instance # link
- B. Setup > Account Settings
- C. Go to status.salesforce.com and search by MID
- D. Click Status in the top Marketing Cloud menu

54. A manager wants to receive an email every week with the number of emails sent from the account. What should the administrator set up?

- A. An Automation Studio Report activity scheduled every 7 days
- B. Email Studio > Tracking > Reports: Account Send Summary with a schedule
- C. Analytics Builder > Reports: Account Send Summary with a weekly schedule
- D. A query on the _Sent data view followed by a send activity

55. Which report shows sends, deliveries, bounces, block bounces, opens, clicks, complaints and unsubscribes for each business unit?

- A. Campaign Email Tracking
- B. Email Send Report
- C. Email Performance Over Time
- D. Account Send Summary

56. An administrator configures a Send Blockout window in MobileConnect. Which TWO actions does the blockout prevent? (Choose 2)

- A. Scheduling sends that fall within the blockout window
- B. Manual (outbound) sends during the blockout window
- C. Sends triggered through the MobileConnect API
- D. Large sends that started before the blockout window

57. An administrator configures URL expiration according to best practices. What should they review?

- A. Redirect URL
- B. Setting source
- C. Expiration threshold
- D. A and C
- E. A, B and C

58. Which TWO requirements apply when setting up Social Studio? (Choose 2)

- A. A Facebook ad manager account
- B. A Bitly URL shortener account
- C. A Google URL shortener account
- D. Login credentials for each social media account

59. Marketing Cloud Connect is configured as Non-Scope by User. Which THREE statements are true? (Choose 3)

- A. Users can never send to report or campaign members they cannot see in the CRM
- B. Subscribers returned in Marketing Cloud are not limited to what the user can see
- C. Password policies do not apply and passwords do not expire
- D. Report and campaign lists are limited to what the user can see
- E. An administrator can create a user without a password

60. A company's firewall allows only approved Marketing Cloud domains. Which THREE domains should be added to the allowlist? (Choose 3)

- A. *.marketingcloudapps.com
- B. code.marketingcloud.com
- C. exacttarget.com
- D. bounce.exacttarget.com
- E. help.marketingcloud.com

61. An administrator wants to populate the Einstein Engagement Scoring dashboard. What should they do?

- A. Select the channels and click Activate
- B. Click Activate and wait for the confirmation email
- C. Select one of the predictive algorithms and click Deploy
- D. Click Deploy; results appear immediately

62. Five business units need to use the same SFTP directory. How should the administrator set this up?

- A. Use the SFTP user from the parent account in each child business unit
- B. Create a separate SFTP user in each child business unit
- C. Create multiple SFTP users in each business unit
- D. Create the SFTP user in one child business unit

63. What should an administrator keep in mind when creating custom roles?

- A. Only the creator of a role can edit it
- B. Custom roles are available across the entire Marketing Cloud account
- C. Custom roles override permissions set directly on a user
- D. Custom roles work only in the business unit where they were created

64. A subscriber replied "remove me" several times but still receives emails. Which THREE settings should the administrator check? (Choose 3)

- A. Reply Mail Management is configured
- B. RMM "Delete auto-replies and out-of-office replies" is set to No
- C. An address is entered in Routing Address for Remaining Replies
- D. RMM "Unsubscribe Manual Requests" is set to Yes
- E. The reply contained a standard word that qualifies for automatic unsubscribe

65. Which encryption mechanism is used to mask data from users?

- A. Field-Level Encryption
- B. Tokenized Sending
- C. Transparent Data Encryption
- D. All of the above

66. NTO has an Enterprise business unit and a child business unit for promotional email. It runs several brands that need separate branding. How should the remaining business units be organized?

- A. Folders with a naming convention in the current account
- B. New Enterprise accounts for each brand with child business units for regions
- C. A child business unit for each brand with nested child business units for regions
- D. One child business unit for all brands, organized with folders

67. An administrator creates an SFTP user for the first time. Which TWO things should they consider? (Choose 2)

- A. The minimum password length is 12 characters
- B. By default, the password matches the logged-in user's password
- C. By default, the username is the account MID
- D. The user requires activation after creation

68. Which field cannot be edited in Company Information (Setup > Account Settings)?

- A. Company Name
- B. Company Address
- C. Account Name
- D. Country

## Answer key

| # | Answer | Why |
| --- | --- | --- |
| 1 | B | Contacts are shared across the enterprise, so deletion is done at the top-level account |
| 2 | C, D, E | Verify single addresses, register the whole domain, or use an authenticated (SAP or private) domain |
| 3 | B | Distributed Marketing lets Sales Cloud users send pre-built journeys without Marketing Cloud access |
| 4 | D | The integration works both ways: GA360 data in Marketing Cloud and Marketing Cloud data in GA360 |
| 5 | A | Data in non-sendable data extensions is not removed by Contact Delete |
| 6 | C | SAP = private domain, dedicated IP, account branding (link and image wrapping) and Reply Mail Management |
| 7 | D | Tokenized Sending stores only tokens; real data is resolved from the customer's system at send time |
| 8 | C | Default HTML and text headers and footers are set in Setup > Account Settings |
| 9 | A | CloudPagesURL encrypts the parameters passed to the landing page |
| 10 | A | Only the import definition notification includes details about bad rows |
| 11 | C | Cross-BU reports are in Analytics Builder; Email Studio tracking reports are no longer updated |
| 12 | D | Setting Enable Username and Password for Web Services to No blocks API logins with user credentials |
| 13 | D | Account branding wraps links and images with the SAP domain; one SAP = one branding domain |
| 14 | C | Impression tracking measures the performance of specific content areas |
| 15 | C | Web Analytics Connector appends tracking variables to all links (Parameter Manager works similarly) |
| 16 | B | Multi-org requires Custom Profile Centers; the standard profile center is not supported |
| 17 | D | Keywords created at the business unit level are exclusive to that business unit |
| 18 | A, C | SAP brands CloudPages and tracked links; system emails and the login page are not branded |
| 19 | B | One business unit supports only one SAP for branding links and images |
| 20 | D | The block happens on the company's side, so IT must allowlist Marketing Cloud IP addresses |
| 21 | B | Contact Builder > Data Sources shows the status of synchronized objects |
| 22 | A | Data is already current via API, so no import is needed; three segments need three filters and three sends |
| 23 | D | Export Email Allowlist limits exports to approved addresses and domains |
| 24 | D | One controlled Contact Key ties a person together across Email and MobilePush |
| 25 | C | %%FILENAME_FROM_TRIGGER%% reuses the exact name of the file that triggered the automation |
| 26 | D | Journey Builder has Sales and Service Cloud activities, including Lead conversion |
| 27 | A | SFTP accounts are in Setup > Data Management > FTP Accounts (Reset Password) |
| 28 | C | A business unit can use multiple private domains for CloudPages; a new SAP is not needed |
| 29 | B | A click proves the address works, so the status becomes Active and the bounce count resets |
| 30 | B | The Marketing Cloud for AppExchange User permission gives access to the Marketing Cloud tab |
| 31 | B | A retention policy keeps the Send Log small and fast (K2U recommends 10 days) |
| 32 | A | From Address Management lists and verifies sending addresses |
| 33 | B, C | Job-level aggregate tracking and non-sendable data extension data remain |
| 34 | A | Error and skipped-run notifications are configured in the automation itself |
| 35 | A | The SAP domain is set up and authenticated by Salesforce |
| 36 | A | A Person Account combines account and contact for individual (B2C) customers |
| 37 | D | One SAP for branding per business unit, but multiple private domains for From addresses |
| 38 | C, D | All Contacts is account-wide and covers all channels; linking requires a shared Contact Key |
| 39 | D | Salesforce uses the Contact ID internally; you use the Contact Key to relate contacts across channels |
| 40 | D | Notification email addresses are set in the automation's notification settings |
| 41 | B | Contact Delete is permanent and removes tracking; unsubscribing keeps history |
| 42 | A, C | Administrator covers Email Studio; Marketing Cloud Administrator covers the rest of the platform |
| 43 | C, D, E | Validate checks technical correctness, not spelling or spam words |
| 44 | A | Block bounces show the ISP rejecting mail because of sender reputation (hard bounces show list quality) |
| 45 | B | Content Selection personalizes content per contact, using forecasts as one of the rules |
| 46 | A | Marketing Cloud Viewer has Deny permissions, and Deny overrides any Allow |
| 47 | A | Setup > Users > select the user > Manage Business Units |
| 48 | C | The report counts unique contacts; a person in several channels is counted once |
| 49 | A | SMS and MMS use a destination-country multiplier for Super Messages |
| 50 | B | Spam traps signal poor list hygiene (purchased lists or stale addresses) |
| 51 | C | File Transfer decrypts or unzips files into the Safehouse, where the import picks them up |
| 52 | A | The MID identifies the Marketing Cloud account; searching it on status.salesforce.com shows the instance (stack). Org ID belongs to Sales/Service Cloud |
| 53 | C | Salesforce Trust (status.salesforce.com) shows the instance and Current Status By Service when you search by MID |
| 54 | C | Analytics Builder reports can be scheduled (None/Hourly/Daily/Weekdays/Weekly/Monthly); Email Studio tracking reports are no longer updated |
| 55 | D | Account Send Summary aggregates send metrics (incl. block bounces and complaints) by account and business unit |
| 56 | A, B | Blockout stops scheduled and manual UI sends in the restricted hours; API sends are not covered (not fully confirmed) |
| 57 | D | Set when links expire (threshold) and where expired links redirect (not fully confirmed) |
| 58 | B, D | Social Studio used Bitly for short links and needed each social account's credentials; the product is retired (not fully confirmed) |
| 59 | B, C, E | Non-scope means CRM record visibility does not limit Marketing Cloud sends or lists (not fully confirmed) |
| 60 | A, C, D | CloudPages and apps run on marketingcloudapps.com; exacttarget.com (incl. bounce) is the platform's legacy domain (not fully confirmed) |
| 61 | B | Engagement Scoring is turned on with Activate and needs time to build the model; algorithms + Deploy belong to Einstein Recommendations (not fully confirmed) |
| 62 | A | A separate SFTP user per business unit means a separate directory per MID; one shared parent user means one shared directory (not fully confirmed) |
| 63 | B | Roles created in Setup are available account-wide; permissions set directly on a user take precedence over roles (not fully confirmed) |
| 64 | A, D, E | Automatic unsubscribe needs RMM, Unsubscribe Manual Requests = Yes and a recognized keyword; the routing address only forwards other replies (not fully confirmed) |
| 65 | A | Tokenized Sending replaces data with tokens and TDE shows data as plain text to users; FLE best fits masking (not fully confirmed) |
| 66 | C | Separate branding requires separate business units (one SAP per BU); folders cannot separate domains (not fully confirmed) |
| 67 | A, C | The default SFTP username is the MID; the password is set separately (A vs D not fully confirmed) |
| 68 | C | In Account Settings edit mode, Account Name (and Account ID) are read-only; company name, address fields and country are editable |
