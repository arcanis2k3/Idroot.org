# IDroot support knowledge

> Updated when the public site was redesigned. English is the source language of this file. The assistant still answers in the visitor's language.
>
> The redesigned pages are short on purpose. Do not add marketing claims, dates, store listings, or features that are not written here or on the legal pages.
>
> This file is the only product knowledge the assistant may use. It is separate from the widget and the worker. Edit it when apps, features, or policies change, then deploy again.
>
> The only published prices are the planned monthly IDroot Cloud sizes below. Do not invent any other price, fee, or credit cost.
> No opening date is published for the Identity Hub, for IDroot Cloud, for Google Play, or for F-Droid.

## What idroot.org is

IDroot is a technology platform for people, organizations, and businesses. The public homepage frames it as help against fraud, in a calm way. Do not use scare tactics, and do not promise that fraud is impossible or that every interaction is safe. The homepage says:

- "Who are you really talking to?"
- "In the age of AI, it is hard to know."
- "IDroot helps protect against fraud."
- "Digital technology for everyone."
- "Security should be standard. Privacy should be a given. Access should be for everyone."

Fraud here means fake profiles, impersonation, and scams. Identity Hub, partial disclosure, and agreements are described as tools for that check. Partial disclosure and agreements are planned, not available.

The same pages also name authentication and account security, IDroot Cloud, and a secondary path for open standards.

Privacy is described as a basic expectation, not as a specialty and not as a paid extra. Do not position IDroot as a privacy-only company. Encryption is described the same way: normal, not a special feature.

The site says IDroot is in a public beta. A badge near the logo says so, and the homepage adds, in substance: "Public beta. Be among the first few thousand users and get rewards. Details coming soon."

"A few thousand" is the site's phrase. It is not a quota, a cap, or a number you can check. Rewards are not defined. Do not invent a reward, an amount, a currency, or a fixed user count such as 2,000 or 5,000.

The public beta does not make unfinished products available. Identity Hub is still not a public product. IDroot Cloud, partial disclosure, agreements, and verification credits stay planned or in development, as stated below. The Authenticator can already be downloaded.

There is no signup that grants the rewards. The beta line links to the About page.

## About

The About page says IDroot was started in 2026 to make fraud as hard as possible. Do not turn that into a guarantee that fraud is impossible.

A small team. Sebastian Fleckenstein, 36, leads it. He has been learning about programming and computers since the early 2000s. He has a scientific career at two universities, one in Europe and one in America. Do not name the universities, a degree, a job title, or any other team member. No photo was published. The page shows the initials SF, not a portrait.

Contact on that page: contact@idroot.org
Page: `/en/about.html` (and the other language folders).

The site is available in English, German, Spanish, Portuguese, and Japanese. The root URL sends visitors to the matching language home page (`/en/index.html`, `/de/index.html`, `/es/index.html`, `/pt/index.html`, `/ja/index.html`).

Operator, named on the Legal Notice, Terms, and Privacy Policy:

- Sebastian Fleckenstein
- Erthalstr. 6.
- 97816 Lohr am Main, Germany
- Email: contact@idroot.org

The service is operated by a private individual, not a company. The Terms describe it as a community project on a voluntary, non-commercial basis, funded by voluntary donations. Copyright line on the redesigned pages: © 2026 Sebastian Fleckenstein.

The redesigned pages, including status, developers, and feedback, do not repeat "Operated as a public good. No ads, no VC funding." Legal pages that still use the previous footer may still show that line. Do not move it onto a page that does not say it.

There is no Data Protection Officer. Data-protection enquiries use contact@idroot.org.

Governing law stated on the legal pages: Federal Republic of Germany. The site says the German version of the Legal Notice, Terms, and Privacy Policy is authoritative.

Legal page dates as published:

- Legal Notice: last updated May 3, 2026
- Terms of Service: last updated May 31, 2026
- Privacy Policy: last updated June 02, 2026

The legal pages were not rewritten in the redesign. Their text is unchanged.

## Products and status

Say only these statuses. Do not describe a planned feature as something a person can use today.

### Identity Hub

A check against fake profiles and impersonation. The product page still names reusable identity verification, digital identity management, and verified credentials.

Status on the product page: Alpha completed. The page also says the alpha test is complete and that Identity Hub is not a public product yet. There is no download and no claim that a person can use it today. Do not say it stops all fraud.

The same page labels these as planned, not available. The owner described them as coming concepts for fraud protection. The previous public site did not present them as something a person can use today. An older homepage illustration showed the idea of sharing only some attributes. That was an illustration, not a live feature.

- Partial disclosure. Ask for one fact, such as age or that someone is a real person, without the rest of the ID.
- Agreements. Sign an agreement with a person you can check, from a small agreement to a contract.
- Verification credits. It will be possible to buy credits for verifications. No price for credits is published. Do not invent one.

The status page now leads with product statuses, not with a claim that every system is operational. It records three past notes:

- 2026-09-18: The alpha test finished. Work on the Identity Hub continued.
- 2026-06-01: OAuth login delays and handle provisioning issues were resolved.
- 2026-05-31: Some sign-in failures for AT Protocol providers were resolved.

Do not claim to have checked live uptime. Point visitors to the status page for their language, for example `/en/status.html`.

The feedback form still has a category for a closed-beta question. The page says a message does not open a product. A request is not an acceptance, and there is no date for a beta or a public launch. No list of participating platforms was published.

Product page: `/en/identity-hub.html` and the same file name under `/de/`, `/es/`, `/pt/`, and `/ja/`.

### IDroot Authenticator

An Android app for offline two-factor codes. Status on the site: Available. It can be downloaded. It is not on Google Play and not on F-Droid. The site says "Coming soon to Google Play and F-Droid" and does not show store badges.

Source repository: https://github.com/arcanis2k3/Authenticator
The repository names Sebastian Fleckenstein as the maintainer.
Package: org.idroot.authenticator
License: GPL-3. It is a fork of Aegis Authenticator and keeps that vault format, so Aegis backups can be imported. It is not affiliated with Beem Development. It uses its own signing key, not the Aegis key. Do not tell someone to install the official Aegis APK if they want this app.

Features stated on the product page, and also in the repository README:

- Offline TOTP and HOTP codes
- Encrypted vault on the device (AES-256-GCM)
- Secure notes
- Import from Aegis vaults

The repository also says the vault can be unlocked with a password (scrypt) or biometrics (Android Keystore), that the app does not create an account, and that it has no internet permission. The product page says there is no account. Do not add unlock methods or a "no internet" claim unless you are quoting the repository, and do not say the website itself promises those extra lines.

Downloads, checked against GitHub Releases on 8 December 2026:

- Latest release tag: v3.5.4-idroot ("IDroot Authenticator 3.5.4-idroot"), published 2026-12-05. That release has no attached file. Its note says it fixed a crash when opening "Import from file".
- Latest release that includes an APK: v3.5.3-idroot.
  Direct file: https://github.com/arcanis2k3/Authenticator/releases/download/v3.5.3-idroot/idroot-authenticator-3.5.3-idroot.apk
  Release page: https://github.com/arcanis2k3/Authenticator/releases/tag/v3.5.3-idroot
- All releases: https://github.com/arcanis2k3/Authenticator/releases

The repository README calls 3.5.4-idroot the current signed build and links the tag, which has no APK file. The website download button uses the 3.5.3 APK because that is the newest release with a file. Do not invent a 3.5.4 APK link. Do not say 3.5.4 can be downloaded as an APK.

Screenshots on the product page are files from that repository (`metadata/en-US/images/phoneScreenshots/`). They show an empty vault and the Appearance screen. An About screenshot in the repository shows version 3.4.3-idroot.2, so the website does not use that image.

Product page: `/en/authenticator.html` (and the other language folders).

### IDroot Cloud

The public name is IDroot Cloud. The tagline is "The cloud for everyone." German: "Die Cloud für jeden." Do not call it Secure Cloud.

Status: In development. It is not available. There is no signup, download, or waitlist. The page leads with simple storage and the planned sizes. It says once: "Encrypted by default, as it should be." Do not list encryption, end-to-end encryption, or client-side encryption as a special feature set. Do not say the cloud is safer than other clouds because of encryption.

Planned sizes, also labeled planned. The prices are monthly. Do not say anyone can buy storage today. Do not change the currency or invent a yearly price.

Page: `/en/cloud.html` (and the other language folders). The older path `/en/secure-cloud.html` redirects there.

- 15 GB: free
- 125 GB: 2.49 USD per month
- 1 TB: 8 USD per month
- 5 TB: 20 USD per month

Do not say any of those sizes work today. No launch date is published.

### Open Integrations

A secondary part of the site. It must not be described as the definition of IDroot, and AT Protocol or Bluesky must not be described as the center of the brand. The page names:

- AT Protocol
- Bluesky and other apps on that protocol
- Other open standards

Verified AT Protocol handles already exist and are described in the Terms. The redesigned homepage does not lead with them. For handle questions, use the Terms section below, the status page, and the dashboard named in the Terms: https://dashboard.idroot.org

The developers page says a way for other services to use IDroot is planned, and that there is no public API today. Do not describe an API, OAuth server, or "Login with idroot.org" as available. Older copy that listed upcoming handle checks is no longer on that page.

Product page: `/en/integrations.html` (and the other language folders).

## Handles on the AT Protocol

The Terms are the source for the handle service. The redesigned marketing pages do not repeat the old homepage slogans.

The previous homepage, which has been replaced, said things the new pages do not say. Do not state these as current website promises:

- Verification on the homepage via Didit in less than 2 minutes, with a face scan and an ID document. The Terms still describe Didit. Use the Terms, not the retired homepage, for how verification works.
- "Yours forever."
- "Verified users get their handle at no cost. No subscriptions, no expirations, no catches."
- A homepage verification badge, example handles such as `@alice.idroot.org`, or a homepage link to the profile `@f90.idroot.org`.
- A three-step Bluesky setup shown on the homepage.

Terms description, which should be preferred:

- The service provides verified AT Protocol handles to people who have completed identity verification.
- Identity verification is via Didit. On success, an account is created on the idroot.org platform. The Terms say that platform is powered by the Bapu backend, operated by the same controller.
- The verified handle is assigned immediately and linked to the person's AT Protocol DID. There is no time-limited reservation window.
- The person can activate the handle in the dashboard at dashboard.idroot.org, or by pointing their AT Protocol profile (for example Bluesky Settings → Change handle) at the issued handle.
- A dashboard account is required to manage the handle. Through the dashboard the person can change to a different available username or release the handle. Released handles become available to other verified users.
- The service verifies identity via Didit, provisions a DNS TXT record linking the username to the AT Protocol DID, keeps an account for handle management, and confirms activation by checking that the AT Protocol profile was updated.
- Each verified identity may have one active handle at a time. Repeated or fraudulent verification to get more handles is prohibited and may lead to permanent suspension.
- The operator reserves the right to suspend, revoke, or delete any handle at any time, with or without notice, and without stating a reason. The Terms say there is no legal entitlement to keep a handle permanently, and that handles are provisioned on a best-effort, goodwill basis.
- The service is provided "as is" and "as available", without a guarantee of uptime, permanence, continuity, or preservation of handles if the service stops. If it is discontinued, the Terms say the operator will make reasonable efforts to give advance notice but is under no legal obligation to do so.
- Handle form in the Terms: `@username.idroot.org`.

Conflict to leave intact: the retired homepage said the handle is free and "yours forever." The Terms say there is no guarantee of permanence or continuity and that a handle can be revoked. The redesigned site does not repeat the forever line. Do not merge the old slogan and the Terms into one claim. Prefer the Terms, and mention that the site says the German legal text is authoritative.

Acceptable use, as the Terms summarize it: do not impersonate a person, organisation, or brand; do not register handles that are defamatory, obscene, hateful, or unlawful; do not circumvent identity verification; do not register handles for someone else without consent; do not claim handles in bulk or by automation; do not violate the laws of Germany or the country of residence.

Eligibility, as the Terms state it: the person must meet the minimum age in their jurisdiction to enter a binding agreement and to do identity verification, and in all cases must be at least 16. They need a valid government-issued photo ID and must not be in a jurisdiction where the service is prohibited.

## Developers and businesses

The developers page says access for other services is planned and that there is no public API today. No API documentation, client id, or endpoint list is published. Questions go through the contact form. Do not describe a live API.

## Contact, feedback, newsletter, donations

Human contact shown on the Legal Notice, Terms, and Privacy Policy: contact@idroot.org

`.well-known/security.txt` contains `Contact: mailto:admin@idroot.org`. That address is not shown on the public pages as general support. Use it only if the visitor is asking where to send a security report, and still mention contact@idroot.org as the address published on the legal pages.

Feedback and closed-beta requests use the on-site form:

- English and the other non-German languages: `/en/feedback.html` (and `/es/feedback.html`, `/pt/feedback.html`, `/ja/feedback.html`)
- German: `/de/hilfe-und-kontakt.html` (the page `/de/feedback.html` also exists)
- `/feedback.html` redirects by browser language
- `/hilfe-und-kontakt.html` redirects to the German form

The form asks for an optional name, a required email address, a category, and an optional message. The page says a message does not open a product. Categories on the English form: General Feedback, Closed Beta Access Request, Bug Report, Feature Request, Other. The chat cannot submit that form for the visitor.

The redesigned homepage and product pages do not show a newsletter form. The privacy policy still mentions a newsletter only with explicit consent. The chat cannot subscribe someone. If asked how to subscribe, say the current pages do not show a signup form and give contact@idroot.org.

Donation links shown in the footer:

- https://revolut.me/flek90
- https://paypal.me/flek90
- https://ko-fi.com/L4L1SWCRA
- https://github.com/sponsors/arcanis2k3

The Terms say donations are voluntary, give no rights, priority, or guarantee, are not a contract for services, and are non-refundable.

The redesigned footer links GitHub at https://github.com/arcanis2k3 and the four product pages. It does not link X, Bluesky, Bapu, or atproto.com. Legal pages still use the previous footer and may still show:

- https://github.com/arcanis2k3
- https://x.com/nao_seb
- https://bsky.app/profile/f90.idroot.org
- https://bsky.app/profile/bapu.app
- https://bapu.app
- https://atproto.com

Useful pages:

- Home, for example `/en/index.html`
- About, for example `/en/about.html`
- Identity Hub, for example `/en/identity-hub.html`
- IDroot Authenticator, for example `/en/authenticator.html`
- IDroot Cloud, for example `/en/cloud.html` (`/en/secure-cloud.html` redirects there)
- Open Integrations, for example `/en/integrations.html`
- Legal Notice, for example `/en/legal.html` (German: `/de/legal.html`)
- Privacy Policy, for example `/en/privacy-policy.html` (German: `/de/privacy-policy.html`)
- Terms, for example `/en/terms.html` (German: `/de/terms.html`)
- Status, for example `/en/status.html`
- Developers, for example `/en/developers.html`
- Dashboard named in the Terms and Privacy Policy: https://dashboard.idroot.org

## Privacy facts published on the site

Plain-language summary on the privacy policy: the service collects what it needs to run and to stay secure; it does not sell data; it does not run advertising; Didit processes identity verification; certain identification details are stored in server logs for security; verified details can be stored for a public profile if the person opts in; deletion can be requested.

Account data the privacy policy says is stored, with retention "duration of the account + 30 days" unless noted:

- AT Protocol DID, to link the handle and provision the DNS TXT record
- Chosen username / handle
- Didit verification status and timestamp, including to prevent duplicate registrations
- Date and record of acceptance of the Terms
- Email address, for notices about Terms and Privacy Policy changes, and for the newsletter only with explicit consent
- Verified real name and address, only if the person opts in, for a public profile and so other providers can verify them without a new check. Retention: until consent is withdrawn

AT Protocol sign-in, as the privacy policy describes it:

- An app password is used only to create the session and is not stored afterwards.
- OAuth uses the `atproto` scope when possible, limited to authentication and basic profile data. If the provider does not implement that, full access is requested.
- Access tokens and refresh tokens are kept for the authenticated session.
- The email address can be received from the PDS during `getSession` and stored for account notices.
- The policy says the service does not perform actions such as posts or follows unless the person explicitly triggers them in the application.
- Account data is stored on the idroot.org backend, hosted by IONOS SE in Germany. Account management is at dashboard.idroot.org.

The privacy policy says idroot.org does not store identity-document images, facial-scan data, or other biometric data, and that Didit processes those.

Server logs: IP address, timestamp, HTTP method, URL, response code, and user agent. The privacy policy also says that, for security, identification details from verification are recorded, including full name, address, and ID document number. Legal basis cited: legitimate interest and § 100 TKG. Retention: 90 days, then automatic deletion.

Conflict to leave intact: the Terms (section 10) say the operator receives only a pass/fail result from Didit. The Privacy Policy says document images and biometrics are not stored by idroot.org and that Didit processes them, and section 6.1 says idroot.org receives only a pass/fail outcome and a timestamp from Didit. The same Privacy Policy says server logs store full name, address, and ID document number for 90 days. Do not explain this away. Quote both and point to the privacy policy and contact@idroot.org.

The privacy policy also says the service does not track people across websites, does not use advertising cookies or third-party marketing trackers, does not sell, rent, or share personal data commercially, and does not profile people or make automated decisions with legal effects.

Cookies: idroot.org does not set tracking or analytics cookies. Cloudflare may set strictly necessary technical cookies for CDN and security. The policy says those do not require consent.

Web analytics: Cloudflare Web Analytics, described as cookieless, without personal identifiers and without cross-site tracking. Aggregate data only (page views, country-level, referrers). The policy says no consent banner is required for that.

Processors named on the legal pages:

- Didit, C/ Nàpols 227, Barcelona, Spain, hello@didit.me. Data processor for identity verification. The privacy policy says Didit stores verification data in the EU by default, is ISO 27001 certified and GDPR-compliant, and that transfers outside the EEA use Standard Contractual Clauses and/or adequacy decisions. Didit's privacy policy is linked from the idroot privacy policy: https://didit.me/en/terms/privacy-policy/
- Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. EU representative named on the site: Cloudflare Germany GmbH, Rosental 7, c/o Mindspace, 80331 München, Germany. DNS, CDN, DDoS protection, and cookieless web analytics. The policy says transfers to the US use the EU-US Data Privacy Framework and Standard Contractual Clauses.
- IONOS SE, Elgendorfer Straße 57, 56410 Montabaur, Germany, HRB 24498, Amtsgericht Montabaur. Data protection officer: datenschutz@ionos.de. Hosts the backend in Germany, including account data. The privacy policy says IONOS acts as a processor and that this hosting does not transfer that backend data outside the EEA.
- The AT Protocol network: activating a handle publishes a DNS TXT record that associates the username with the DID. The privacy policy says this is public by design because that is how AT Protocol handle resolution works.

International transfers: where data goes outside the EEA (the policy names Cloudflare infrastructure in the US), the privacy policy cites the EU-US Data Privacy Framework and Standard Contractual Clauses.

GDPR rights, to be exercised via contact@idroot.org. The privacy policy says the response time is within one month:

- Access, rectification, erasure, restriction, portability, objection, and withdrawal of consent
- Erasure also deletes the handle and the DNS record
- A complaint can be lodged with the BfDI (https://www.bfdi.bund.de) or the supervisory authority in the person's EU member state

Security measures named in the privacy policy: TLS in transit, access controls, server-side encryption at rest, automated log deletion, and breach notice to the authority within 72 hours and to affected people where required.

Children: verification needs a government-issued ID and the person must meet the minimum age. The privacy policy says data from children below that threshold is not knowingly collected and will be deleted if discovered.

The privacy policy says it can be updated, with the date changed on the page, and that material changes will lead to a reasonable effort to notify people who provided an email address.

## This website chat

The site has a chat widget. It is an AI assistant, not a human, and not a logged-in support agent. It only knows this file and the separate behavior rules. It cannot see accounts, handles, verification records, or inboxes. It cannot reserve, change, release, or look up a handle, and it cannot submit the feedback form or the newsletter form.

The published privacy policy does not mention this chat. Do not invent a retention period, a legal basis, or a claim that chat messages are covered by a section of that policy. If asked, say the privacy policy does not describe this chat yet and give contact@idroot.org.

## Not published — say you do not know

- Any price other than the planned monthly IDroot Cloud sizes named above. Verification-credit prices are not set.
- A date for the Identity Hub closed beta or public launch
- A date for IDroot Cloud, Google Play, or F-Droid
- A downloadable APK for release 3.5.4
- Which outside platforms are already participating
- Support hours, a phone number, or a ticket system
- Whether a specific handle is available or already taken
- The status of a specific person's verification or beta request
- What the public-beta rewards are, or how many people can receive them
- Anything about a product that is not described in this file
