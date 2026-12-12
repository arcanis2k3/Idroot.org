# IDroot Drive – draft legal text (English translation of the German master)

DRAFT for legal review. The German version is authoritative (see the German file). Items in [square brackets] need your decision or a fact only you know.

---

## PART A – Terms of Service: new section "15. IDroot Drive (encrypted workspace)"

**15.1 What the Drive is.** IDroot Drive is an encrypted file workspace. Files, file names, folders and file types are encrypted on your device before they are uploaded. The operator stores only the encrypted data and cannot read it.

**15.2 Confidential by default.** The Drive is a private workspace. It is treated as confidential from the start: nothing is public, nothing is shared unless you decide to share it, and the operator does not open, scan, analyse, index or evaluate the content of your files, does not use it for advertising and does not use it to train any system. It is designed to be suitable for confidential material, for example from medical, legal or tax practice. See 15.9 for the limits of that statement.

**15.3 Vault passphrase – no recovery.** Your files are protected by a vault passphrase that is separate from your account password. It never leaves your device. The operator cannot reset it and cannot decrypt your files. If you lose it, your files are permanently lost. You are responsible for keeping it safe.

**15.4 Your content and acceptable use.** You are responsible for what you store. You may not store or share content that is unlawful, or use the Drive to attack, overload or circumvent the Service or other users. Because the operator cannot see encrypted content, it acts on specific notices about unlawful content and on technical and account information (for example account identifiers, upload times and sizes). The operator may suspend an account or delete stored data where required by law or where there is a serious violation of these Terms.

**15.5 Profile pictures and automated checking.** A profile picture is the only content in the Drive environment that is checked by an automated system. Files you store in the Drive are never sent to a moderation service.
- Upload only appropriate pictures. Ideally the picture shows you. Do not upload nudity or sexual content, violence, hate symbols or hateful content, illegal content, pictures of other people without their consent, pictures of children other than yourself where you are entitled to do so, or pictures that impersonate another person or organisation.
- When you ask to publish a profile picture, it is sent to the moderation service Sightengine (Kozelo SAS, Paris, France). Its automated system checks the picture and the picture is approved or rejected without human review at that step. A rejected picture is not published.
- You can ask for a person to review a rejection by writing to contact@idroot.org.
- Details on the data processing are in the Privacy Policy, section 13.4.

**15.6 Storage and quota.** Each account has a free storage quota [CONFIRM: size, currently 15 GB by default in the backend]. If the quota is exceeded, new uploads are refused; existing files remain available. Paid plans are not offered at this time; if they are introduced later, these Terms will be extended and you will be informed before anything changes for you.

**15.7 Availability, storage location and copies.** The Drive is provided on a best-effort basis. When you create your vault, you choose where your encrypted files are stored. EU and US storage is guaranteed by jurisdiction; other locations, where offered, are a preference only. Your choice is shown in your settings and can be changed only by moving your vault. The storage provider keeps several copies of your files inside the chosen region to protect against hardware failure. These copies are not backups: the operator keeps no separate backup copies of your files and no version history. A deleted file cannot be restored. Keep your own backups of important data. [CONFIRM: no backup of the user-file storage exists.]

**15.8 Termination, export and deletion.** You decide what happens to your files when you close your account. By default, closing the account starts a 30-day grace period: your account is locked, your encrypted files are kept, and you can cancel the closure and download your files during this time. After 30 days, all encrypted files and the key records are permanently deleted from storage. You can also choose to delete everything immediately and permanently; this cannot be undone. [CONFIRM: the operator keeps no separate backups of the file storage. If it does, state how long they live.] Individual files you delete are removed from storage [CONFIRM: immediately / within X days]. If the operator ends your access without a violation of these Terms, it will give you [CONFIRM: 30] days' notice and a chance to download your files. This does not limit the operator's right to act immediately in case of unlawful content or serious abuse (see section 7).

**15.9 Professionals bound by secrecy.** Physicians, lawyers, tax advisers and other professionals who are bound by professional secrecy (for example under § 203 German Criminal Code) remain responsible for deciding whether their use of the Drive meets their own legal and professional duties. The operator cannot read the encrypted content. On request the operator will conclude a data processing agreement under Art. 28 GDPR and give a written confidentiality undertaking under § 203 (4) StGB. The Drive is not certified, and the operator does not describe it as 'HIPAA compliant'. It is not offered for US health data subject to HIPAA until a business associate agreement can be concluded and the operator's storage providers have signed matching agreements with the operator [CONFIRM before offering a BAA]. The Drive does not replace the duty to inform clients or patients where the law requires it.

**15.10 Reports, decisions and appeals.** Anyone can report a profile picture or other public content that they believe is unlawful or breaks the Profile Picture Policy by writing to abuse@idroot.org. The operator confirms receipt, reviews the report with care and without delay, and tells the reporter the result. If the operator removes content or restricts an account, it tells the account holder what was done and why, including the facts, the ground in law or in these Terms, and how to appeal. The account holder can appeal, and a person reviews the appeal. [CONFIRM with a specialist lawyer: duties under the Digital Services Act.]

**15.11 Further policies and address.** The Profile Picture Policy and the Fair Use Policy are part of these Terms. The Drive is available at drive.idroot.org.

### Changes needed in existing Terms sections
- **§2 Description of the Service:** add a second service "IDroot Drive (encrypted file workspace)" with a reference to section 15.
- **§1 / §9 "private individual, non-commercial, donations only":** no change needed while the Drive is free. Revisit before any paid plan.
- **§7 Suspension:** add "for Drive data see 15.8".
- **§10 Third-Party Services:** add Cloudflare R2 (file storage) and Sightengine (profile-picture moderation, see 15.5).
- **§11 Limitation of liability:** add loss of data caused by a lost vault passphrase. Keep the statutory limits for intent, gross negligence, injury to life, body or health and essential contractual duties.

---

## PART B – Privacy Policy: new section "13. IDroot Drive"

**13.1 Overview.** The Drive is an end-to-end encrypted workspace. This section describes what is processed when you use it. The controller is the operator named in section 1.

| Data | Purpose | Legal basis | Retention |
|---|---|---|---|
| Account ID, email, session data | Sign-in, access control | Art. 6(1)(b) | Account duration + 30 days |
| Encrypted files (random 16-byte file ID, encrypted content) | Storing your files | Art. 6(1)(b) | Until you delete them or close the account [CONFIRM] |
| Encrypted catalog (names, folders, types) | Showing your files | Art. 6(1)(b) | Same |
| Wrapped vault key, key-derivation settings (salt, iteration count) | Unlocking your vault on your device | Art. 6(1)(b) | Same |
| File sizes, upload times, upload status | Quota, operation, abuse prevention | Art. 6(1)(b), 6(1)(f) | Same |
| IP address, time, request, user agent (server logs) | Security, fault finding | Art. 6(1)(f) | 90 days |
| Profile picture (only if you publish one) | Display; automated moderation | Art. 6(1)(b), 6(1)(f) | [CONFIRM] |

**13.2 What the operator cannot see.** File contents, file names, folder names and file types are encrypted on your device with keys the server does not have. The vault passphrase is never sent to the server. The server therefore cannot read, search, analyse or recover them.

**13.3 Storage and processors.** Encrypted files are stored in Cloudflare R2, in the location you choose when you create your vault. EU and US storage is restricted by jurisdiction; other locations, where offered, are a preference only. Your choice is fixed for the vault. Cloudflare keeps several copies inside the chosen region to protect against hardware failure; these copies are not backups, and the operator keeps no separate backups or version history. Cloudflare acts as a processor (DPA; EU-US Data Privacy Framework and Standard Contractual Clauses, as in section 6.2). The API and account data (account, encrypted catalog and wrapped keys) are hosted by IONOS SE in Germany (section 6.3), independent of the file location you choose. Uploads and downloads use short-lived signed links directly with the storage; the encrypted data pass through your browser or app, not through the operator's server. If further storage providers are added later, they will be named here and in section 6.

**13.4 Profile pictures and Sightengine (only for profile pictures).**
- **What and when:** Only when you ask to publish a profile picture, the picture is sent to Sightengine for an automated check. No file from your Drive is ever sent.
- **Processor:** Sightengine is operated by Kozelo SAS, 16 bis rue d'Odessa, Boite 37, 75014 Paris, France. It acts as a processor under a Data Processing Addendum (Art. 28 GDPR).
- **What is checked:** The automated system checks whether the picture contains content that is not allowed (for example nudity, violence, hate, illegal content). It is used to approve or reject the picture. It is not used to identify you.
- **Automated decision:** The picture is approved or rejected by the automated system. If it is rejected, it is not published. You can ask for a human review at contact@idroot.org.
- **Legal basis:** Art. 6(1)(f) GDPR (legitimate interest in preventing unlawful and harmful content) and Art. 6(1)(b). You can object under Art. 21; in that case your picture cannot be published.
- **Retention at Sightengine:** Sightengine deletes images after processing by default. It keeps a file only when a feature that stores it is used (human review workflow, Feedback API, near-duplicate lists or the Upload API, video redaction). IDroot uses none of these. [CONFIRM that none is enabled on your account.]
- **Processing location:** Sightengine is established in France. Depending on availability, it may process the picture in the EU (France, Germany, Ireland, Finland), the US or Canada. Where a transfer outside the EEA takes place, it is covered by the Standard Contractual Clauses in Sightengine's Data Processing Addendum (Art. 46(2)(c) GDPR). You can object to publishing a profile picture at any time, in which case the picture is not sent.
- **Retention at IDroot:** [CONFIRM: approved pictures are kept until you remove them; rejected pictures are deleted immediately.]

**13.5 Special categories of data.** The operator does not process the content of your files and does not know what they contain. If you store health data or other special categories of personal data (Art. 9 GDPR) of third parties, you are responsible for having a lawful basis and for informing the persons concerned.

**13.6 Security.** TLS in transit; client-side AES-256 encryption with a separate random key for each file; vault keys wrapped with a key derived from your passphrase; signed, time-limited transfer links; access control per account.

**13.7 Professionals bound by secrecy.** See Terms 15.9. [DECISION: data processing agreement / confidentiality undertaking on request.]

**13.8 Reports and moderation cases.** When you report content, or when a profile picture is rejected or removed, the operator stores a case: the report text, the reporter's email address (not shown to the affected user), the decision and its reasons, notices sent and any appeal. Purpose: handling reports and appeals and meeting legal duties. Legal basis: Art. 6(1)(c) and 6(1)(f) GDPR. Retention: [CONFIRM: period for closed cases].

### Changes needed in existing Privacy Policy sections
- **§4 "What we do not collect":** it says there are no automated decisions. Change this: the profile-picture check in 13.4 is an automated approve/reject step.
- **§6 Data Processors:** add 6.5 Sightengine (as in 13.4) and 6.6 Cloudflare R2 (file storage) 
- **§7 International transfers:** add the Sightengine and R2 transfer basis once confirmed.
- **§8 Rights:** add that deleting the account deletes the encrypted files; the operator cannot give you a copy of the decrypted content because it cannot decrypt it. Export is done by you in the Drive.
- **Summary box at the top:** add one sentence about the Drive and the profile-picture check.
