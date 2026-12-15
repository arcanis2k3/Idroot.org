# IDroot Drive – Privacy Policy (draft, English translation of the German master)

DRAFT for legal review. The German version is authoritative. This document replaces Part B of the earlier combined draft. Items in [square brackets] need your decision or a fact only you know. To be published at drive.idroot.org/privacy [DECISION: address].

---

**1. Scope and relation to the main Privacy Policy.** This Drive Privacy Policy applies in addition to the IDroot Privacy Policy at idroot.org (the "Main Privacy Policy") to your use of IDroot Drive at drive.idroot.org. The controller, contact details, your rights (access, rectification, erasure, restriction, portability, objection, complaint to a supervisory authority) and the general information on processors and transfers are in the Main Privacy Policy [ADD LINK]. This document covers only what is specific to the Drive.

**2. Overview.** The Drive is an end-to-end encrypted workspace.

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Account ID, email, session data | Sign-in, access control | Art. 6(1)(b) | Account duration + 30 days |
| Encrypted files (random 16-byte file ID, encrypted content) | Storing your files | Art. 6(1)(b) | Until you delete them permanently, at most 45 days after they move to the trash bin, or until the account is closed |
| Encrypted catalog (names, folders, types) | Showing your files | Art. 6(1)(b) | Same |
| Wrapped vault key, key-derivation settings (salt, iteration count) | Unlocking your vault on your device | Art. 6(1)(b) | Same |
| File sizes, upload times, upload status | Quota, operation, abuse prevention | Art. 6(1)(b), 6(1)(f) | Same |
| IP address, time, request, user agent (server logs) | Security, fault finding | Art. 6(1)(f) | 90 days |
| Activity data: account ID, day, start and end of visits, feature used from a fixed list (pseudonymous, see section 10) | Operation, capacity planning, improving the service | Art. 6(1)(f) | 120 days, then only totals without an account ID |
| Daily counters without an account ID (uploads, downloads, errors, failed sign-ins, see section 10) | Operation, fault detection, security | Art. 6(1)(f) | About 800 days |
| Profile picture (only if you publish one) | Display; automated moderation | Art. 6(1)(b), 6(1)(f) | [CONFIRM] |

**3. What the operator cannot see.** File contents, file names, folder names and file types are encrypted on your device with keys the server does not have. The vault passphrase is never sent to the server. The server therefore cannot read, search, analyse or recover them.

**4. Storage and processors.** Encrypted files are stored in Cloudflare R2, in the location you choose when you create your vault. EU and US storage is restricted by jurisdiction; other locations, where offered, are a preference only. Your choice is fixed for the vault. Cloudflare keeps several copies inside the chosen region to protect against hardware failure; these copies are not backups, and the operator keeps no separate backups or version history. Cloudflare acts as a processor (DPA; EU-US Data Privacy Framework and Standard Contractual Clauses, as in the Main Privacy Policy). The API and account data (account, encrypted catalog and wrapped keys) are hosted by IONOS SE in Germany, independent of the file location you choose. Uploads and downloads use short-lived signed links directly with the storage; the encrypted data pass through your browser or app, not through the operator's server. If further storage providers are added later, they will be named here and in the Main Privacy Policy.

**5. Profile pictures and Sightengine (only for profile pictures).**
- **What and when:** Only when you ask to publish a profile picture, the picture is sent to Sightengine for an automated check. No file from your Drive is ever sent.
- **Processor:** Sightengine is operated by Kozelo SAS, 16 bis rue d'Odessa, Boite 37, 75014 Paris, France. It acts as a processor under a Data Processing Addendum (Art. 28 GDPR).
- **What is checked:** The automated system checks whether the picture contains content that is not allowed (for example nudity, violence, hate, illegal content). It is used to approve or reject the picture. It is not used to identify you.
- **Automated decision:** The picture is approved or rejected by the automated system. If it is rejected, it is not published. You can ask for a human review right away with the "Ask for human review" button and state your point of view. Later, this is possible on the page support.idroot.org/appeal or by email to contact@idroot.org.
- **Legal basis:** Art. 6(1)(f) GDPR (legitimate interest in preventing unlawful and harmful content) and Art. 6(1)(b). You can object under Art. 21; in that case your picture cannot be published.
- **Retention at Sightengine:** Sightengine deletes images after processing by default. It keeps a file only when a feature that stores it is used (human review workflow, Feedback API, near-duplicate lists or the Upload API, video redaction). IDroot uses none of these. [CONFIRM that none is enabled on your account.]
- **Processing location:** Sightengine is established in France. Depending on availability, it may process the picture in the EU (France, Germany, Ireland, Finland), the US or Canada. Where a transfer outside the EEA takes place, it is covered by the Standard Contractual Clauses in Sightengine's Data Processing Addendum (Art. 46(2)(c) GDPR). You can object to publishing a profile picture at any time, in which case the picture is not sent.
- **Retention at IDroot:** [CONFIRM: approved pictures are kept until you remove them; rejected pictures are not stored; a picture submitted for human review is kept only until the decision.]

**6. Special categories of data.** The operator does not process the content of your files and does not know what they contain. If you store health data or other special categories of personal data (Art. 9 GDPR) of third parties, you are responsible for having a lawful basis and for informing the persons concerned.

**7. Security.** TLS in transit; client-side AES-256 encryption with a separate random key for each file; vault keys wrapped with a key derived from your passphrase; signed, time-limited transfer links; access control per account.

**8. Professionals bound by secrecy.** See Drive Terms of Use, section 10. [DECISION: data processing agreement / confidentiality undertaking on request.]

**9. Reports and moderation cases.** When you report content, or when a profile picture is rejected or removed, the operator stores a case: the report text, the reporter's email address (not shown to the affected user), the decision and its reasons, notices sent and any request for human review (appeal). If you ask for human review after a rejection and submit the picture again, that copy is kept only until the decision and is deleted with it; a rejected picture is not kept otherwise. Each time an administrator opens such a picture, it is logged. If a picture is submitted by email, we delete the email after the decision [DECISION: whether pictures are accepted by email]. Purpose: handling reports and review requests and meeting legal duties. Legal basis: Art. 6(1)(c) and 6(1)(f) GDPR. Retention: closed cases are deleted 12 months after the decision [CONFIRM: period; the backend currently uses 12 months].

**10. Usage statistics and operational and security counters.** We record how the service is used and whether it works. The purposes are safe and reliable operation, detecting faults and attacks, capacity planning and improving the service. The legitimate interest (Art. 6(1)(f) GDPR) is running the service stably and securely and understanding how it is used.
- **Activity data (pseudonymous):** We store your account ID together with the day of activity, the start and end of visits (a visit ends after 30 minutes without a request) and the feature used from a fixed list (for example Drive, account, security). We do not store IP addresses, file names, content or individual addresses visited. Because the data is linked to your account, it is personal data. Each night we summarise it into numbers without an account ID (for example active accounts per day, return after 1, 2, 4 and 8 weeks) and we delete the individual records after 120 days.
- **Counters without an account ID:** Daily counters for requests, uploads, downloads, deleted files, failed and abandoned transfers, uploads refused because of the quota, and failed and rate-limited sign-in attempts, split by type (password, second factor, passkey, admin console). They contain no account, no email address, no sign-in name and no IP address. They are kept for about 800 days.
- **Storage totals:** From file sizes and quota data we work out overall figures (number and size of files, average and median per account, storage per plan). Groups of fewer than 5 accounts are not shown. We keep daily totals for about 800 days.
- **Use:** The reports go to the administrators by email as totals. We do not pass them on, do not use them for advertising and do not make decisions about individuals based on them.
- **Your device:** Nothing is stored on your device and nothing is read from it for these statistics. The numbers are created on the server when you make requests while signed in. The cookies and local storage needed for sign-in are described in section 11. [CONFIRM legally: § 25 TDDDG.]
- **Objection:** You can object to the processing of activity data under Art. 21 GDPR. [DECISION: how this is implemented. Excluding individual accounts from the recording is not yet built.]

**11. Cookies and local storage.** On drive.idroot.org and dashboard.idroot.org [CONFIRM: which addresses the Drive actually uses and whether cookies apply to both] we set only cookies and use only local storage that are technically necessary for signing in. We do not set cookies or similar technologies for advertising, audience measurement or profiling, and we do not embed third-party trackers. [CONFIRM that nothing else on these addresses and idroot.org stores or reads data on the device, for example fonts, a CDN or embedded scripts.]

| Name | Purpose | Duration |
|---|---|---|
| `idroot_session` (cookie) | Recognises that you are signed in. Readable only by our servers (HttpOnly), SameSite=Lax, Secure over HTTPS. Set at sign-in and deleted at sign-out. | 1, 7, 30 or 180 days, depending on the session length you choose in your settings (default: 180 days) |
| Better Auth session cookie [CONFIRM: name and duration] | Sign-in through our sign-in system | [CONFIRM] |
| `auth_prefs` (cookie) | Briefly remembers your choices when you register with a social account (terms, newsletter) until sign-in is complete | [CONFIRM: duration] |
| Browser local storage (keys `did`, `accountId`, `session`, `oauth`, `handle`) | The web app remembers your signed-in account and session on this device | Until you sign out or clear browser data [CONFIRM] |

- **Legal basis:** Storing and reading these is allowed without consent under § 25 (2) no. 2 TDDDG, because it is strictly necessary for us to provide the service you asked for, signing in. Processing the personal data they contain is based on Art. 6(1)(b) GDPR. No consent prompt (cookie banner) is needed for this. [CONFIRM legally.]
- **Your control:** You can delete or block cookies and local storage in your browser at any time. You will then be signed out and have to sign in again. You change the session length in your settings.
- **Trusted devices:** [CONFIRM: if an identifier for "trusted devices" is stored on the device, name it here with its location and duration.]

**12. Orders from courts and authorities.** We may be legally obliged to hand over data or to block or delete content. The legal basis is Art. 6(1)(c) GDPR.
- We check each order for competence, form and scope and hand over only what is demanded and legally permitted.
- We cannot decrypt encrypted file contents, file names, folder names, file types or keys, and therefore cannot hand them over.
- What could be handed over is data we actually hold, such as account data (account ID, email address), technical data about files (identifiers, sizes, times), moderation cases and server logs, each only for the retention period given in section 2.
- We tell you about an order that concerns your account before acting on it, unless the law or the order forbids this.
- [DECISION: whether we publish a transparency report on orders, and whether we temporarily preserve data on an express order, which extends the retention period.]

**13. Your rights for the Drive.** Your rights under the Main Privacy Policy apply here too. Specifics: deleting the account deletes the encrypted files. The operator cannot give you a copy of the decrypted content because it cannot decrypt it; you export your files yourself in the Drive. The right to object under Art. 21 also applies to the activity data in section 10 and the profile-picture check in section 5.

---

### Changes needed in the Main Privacy Policy (idroot.org)
- **§4 "What we do not collect":** it says there are no automated decisions. Change this: the profile-picture check in the Drive is an automated approve/reject step (refer to Drive Privacy Policy, section 5). Make clear: no advertising or analytics trackers from third parties; the Drive's own statistics are described in the Drive Privacy Policy.
- **§6 Data Processors:** add 6.5 Sightengine and 6.6 Cloudflare R2 (file storage).
- **§7 International transfers:** add the Sightengine and R2 transfer basis once confirmed.
- **§8 Rights:** refer to section 13 of the Drive Privacy Policy.
- **Recipients:** add "courts and authorities, where an order exists".
- **Summary box at the top:** add sentences about the Drive and the profile-picture check, about usage statistics ("We count how the service is used and whether it works. We delete individual records with an account ID after 120 days; before that they are summarised into numbers without an account ID.") and about cookies ("We use only cookies and local storage that are necessary for signing in."), each referring to the Drive Privacy Policy.
