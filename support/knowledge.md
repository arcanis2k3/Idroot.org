# IDroot support knowledge

> **STARTING POINT — PLEASE UPDATE.**
> **AUSGANGSPUNKT — BITTE AKTUALISIEREN.**
>
> Seeded from the public pages in this repository when the chat widget was added. The English pages were the source, and the German Impressum, Nutzungsbedingungen, and Datenschutzerklärung were checked for the same facts. The site says the German legal text is authoritative if language versions differ.
>
> This file is the only product knowledge the assistant may use. It is separate from the widget and the worker. Edit it when apps, features, or policies change, then deploy again.
>
> No price, fee, or paid plan was published on the site at the time of seeding. Do not add one unless you mean the assistant to state it.
> No opening date for the Identity Hub closed beta or public launch was published.

## What idroot.org is

idroot.org provides verified handles for the AT Protocol (Bluesky and other apps on that protocol). The homepage also presents the IDroot Identity Hub: verify identity once and reuse that verified identity with participating platforms, under the person's control, instead of repeating a full identity check for every service.

The site is available in English, German, Spanish, Portuguese, and Japanese. The root URL sends visitors to the matching language home page (`/en/index.html`, `/de/index.html`, `/es/index.html`, `/pt/index.html`, `/ja/index.html`).

Operator, named on the Legal Notice, Terms, and Privacy Policy:

- Sebastian Fleckenstein
- Erthalstr. 6.
- 97816 Lohr am Main, Germany
- Email: contact@idroot.org

The service is operated by a private individual, not a company. The Terms describe it as a community project on a voluntary, non-commercial basis, funded by voluntary donations. The footer says it is operated as a public good, with no ads and no VC funding. Copyright line on the site: © 2026 Sebastian Fleckenstein.

There is no Data Protection Officer. Data-protection enquiries use contact@idroot.org.

Governing law stated on the legal pages: Federal Republic of Germany. The site says the German version of the Legal Notice, Terms, and Privacy Policy is authoritative.

Legal page dates as published:

- Legal Notice: last updated May 3, 2026
- Terms of Service: last updated May 31, 2026
- Privacy Policy: last updated June 02, 2026

## Current status

The homepage says the first Alpha test was completed successfully on 18 September 2026, and that work continues on the IDroot Identity Hub. The status page says the same, and says all systems are operational while the Identity Hub closed beta is being prepared.

The status page is a static page. It also lists:

- 18 September 2026: Alpha test phase concluded; Identity Hub development underway
- 1 June 2026: OAuth login delays and handle provisioning issues resolved
- 31 May 2026: intermittent authentication failures for some AT Protocol PDS providers resolved; monitoring remained in place

Do not claim to have checked live uptime. Point visitors to the status page for their language, for example `/en/status.html`.

Closed beta access for the Identity Hub is requested through the form on the site. The pages do not say that a request is accepted automatically, and they do not give a date for when the beta opens.

## Identity Hub, as the homepage describes it

Three steps on the homepage:

1. Verify. Complete a secure identity verification process.
2. Keep your verification. The verified identity becomes part of the person's IDroot identity.
3. Use it everywhere. Participating platforms can use IDroot to establish that someone is a verified person without repeating the complete verification process.

The homepage says the Identity Hub is being built as infrastructure, not as another social network: a common identity layer for participating services. It names less repeated verification, less friction, and more trust as the goal.

The homepage says it is designed around minimum necessary disclosure: a service should be able to learn what it actually needs (for example, that an identity has been verified) without the person repeating the full check. A graphic on the homepage is an illustration of that idea. It uses the name Sebastian Fleckenstein as the sample profile and shows a platform asking for "human" and "18+", and not asking for full name, address, or date of birth. Treat that graphic as an illustration of the intended design, not as a list of what every platform receives today.

Use cases named on the homepage, as areas the hub is designed for, not as announced live integrations: Social Media, Finance, Creator, Gaming, Dating, Travel, Marketplace, Professional, Education, Government, Age Verification, KYC.

No list of participating platforms was published.

## Handles on the AT Protocol

Homepage description:

- Handle form shown throughout the site: `@name.idroot.org` (the Terms say `@username.idroot.org`).
- The homepage says verification uses Didit, takes less than 2 minutes, and uses a face scan and an ID document. A footnote says the Didit service is limited to availability.
- Then the person picks an available `@name.idroot.org` handle. The homepage says the handle is independent of any single app and works across the AT Protocol network.
- Then they enter the handle in Bluesky settings. The homepage says the system detects the change and secures the handle.
- The homepage says the handle works with Bluesky, Bapu, and every app built on the AT Protocol.
- The homepage says: "Verified users get their handle at no cost. No subscriptions, no expirations, no catches." and describes the handle as "Yours forever."
- The homepage says a verification badge shows the person is real, not a bot or an impersonator.
- Example handles on the homepage (`@alice.idroot.org` and similar) are examples, not a directory of registered names.
- The homepage links a profile, Sebastian F., at `@f90.idroot.org`: https://bsky.app/profile/f90.idroot.org
- Badges link to https://atproto.com and https://didit.me ("Verified by Didit").

Terms description, which is more specific and should be preferred where it conflicts with the homepage:

- The service provides verified AT Protocol handles to people who have completed identity verification.
- Identity verification is via Didit. On success, an account is created on the idroot.org platform. The Terms say that platform is powered by the Bapu backend, operated by the same controller.
- The verified handle is assigned immediately and linked to the person's AT Protocol DID. There is no time-limited reservation window.
- The person can activate the handle in the dashboard at dashboard.idroot.org, or by pointing their AT Protocol profile (for example Bluesky Settings → Change handle) at the issued handle.
- A dashboard account is required to manage the handle. Through the dashboard the person can change to a different available username or release the handle. Released handles become available to other verified users.
- The service verifies identity via Didit, provisions a DNS TXT record linking the username to the AT Protocol DID, keeps an account for handle management, and confirms activation by checking that the AT Protocol profile was updated.
- Each verified identity may have one active handle at a time. Repeated or fraudulent verification to get more handles is prohibited and may lead to permanent suspension.
- The operator reserves the right to suspend, revoke, or delete any handle at any time, with or without notice, and without stating a reason. The Terms say there is no legal entitlement to keep a handle permanently, and that handles are provisioned on a best-effort, goodwill basis.
- The service is provided "as is" and "as available", without a guarantee of uptime, permanence, continuity, or preservation of handles if the service stops. If it is discontinued, the Terms say the operator will make reasonable efforts to give advance notice but is under no legal obligation to do so.

Conflict to leave intact: the homepage says the handle is free and "yours forever." The Terms say there is no guarantee of permanence or continuity and that a handle can be revoked. Do not merge those into one claim.

Acceptable use, as the Terms summarize it: do not impersonate a person, organisation, or brand; do not register handles that are defamatory, obscene, hateful, or unlawful; do not circumvent identity verification; do not register handles for someone else without consent; do not claim handles in bulk or by automation; do not violate the laws of Germany or the country of residence.

Eligibility, as the Terms state it: the person must meet the minimum age in their jurisdiction to enter a binding agreement and to do identity verification, and in all cases must be at least 16. They need a valid government-issued photo ID and must not be in a jurisdiction where the service is prohibited.

## Developers and businesses

The developers page says third-party access is "Coming Soon." It describes work in progress, not a live API:

- REST APIs are being developed to check whether a handle is ID-verified, to retrieve public profile information for opted-in users, and to integrate the verification flow into another application.
- An OAuth 2.0 / OpenID Connect server is described as upcoming, for a "Login with idroot.org" feature: prove identity without sharing sensitive documents, grant access to verified identity status, and connect an AT Protocol identity.
- The page says integration is meant to reduce fraud and build trust while respecting privacy.
- Early access is requested through the feedback form. No API documentation, client id, or endpoint list was published on that page.

## Contact, feedback, newsletter, donations

Human contact shown on the Legal Notice, Terms, and Privacy Policy: contact@idroot.org

`.well-known/security.txt` contains `Contact: mailto:admin@idroot.org`. That address is not shown on the public pages as general support. Use it only if the visitor is asking where to send a security report, and still mention contact@idroot.org as the address published on the legal pages.

Feedback and closed-beta requests use the on-site form:

- English and the other non-German languages: `/en/feedback.html` (and `/es/feedback.html`, `/pt/feedback.html`, `/ja/feedback.html`)
- German: `/de/hilfe-und-kontakt.html` (the page `/de/feedback.html` also exists)
- `/feedback.html` redirects by browser language
- `/hilfe-und-kontakt.html` redirects to the German form

The form asks for an optional name, a required email address, a category, and an optional message. Categories on the English form: Closed Beta Access Request, General Feedback, Bug Report, Feature Request, Other. The chat cannot submit that form for the visitor.

The homepage has a "Stay Updated" newsletter form that asks for an email address. The chat cannot subscribe someone.

Donation links shown in the footer:

- https://revolut.me/flek90
- https://paypal.me/flek90
- https://ko-fi.com/L4L1SWCRA
- https://github.com/sponsors/arcanis2k3

The Terms say donations are voluntary, give no rights, priority, or guarantee, are not a contract for services, and are non-refundable.

Other links shown in the footer, not support inboxes:

- https://github.com/arcanis2k3
- https://x.com/nao_seb
- https://bsky.app/profile/f90.idroot.org
- https://bsky.app/profile/bapu.app
- https://bapu.app
- https://atproto.com

Useful pages:

- Home, for example `/en/index.html`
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

- Any price, fee, subscription amount, or paid tier
- A date for the Identity Hub closed beta or public launch
- Which outside platforms are already participating
- Support hours, a phone number, or a ticket system
- Whether a specific handle is available or already taken
- The status of a specific person's verification or beta request
- Anything about products or apps that are not described on the current pages
