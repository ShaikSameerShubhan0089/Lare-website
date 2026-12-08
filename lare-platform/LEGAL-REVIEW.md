# Terms and Privacy Policy: points for legal review

Prepared 8 December 2026 for counsel reviewing the website's Terms of Service (`/legal/terms`) and Privacy Policy (`/legal/privacy`) before launch.

Both pages are unchanged drafts. Each page carries its own note that it is "a good-faith draft, not legal advice". This list sets what those drafts say against what the website and its systems actually do today. Nothing on either page has been edited. Every point below is a question for you to decide.

**Context.** The site now presents a group of two companies:

- **Lare Consulting and Technologies Pvt Ltd**, the parent: software and consulting.
- **LARE Cloud Solutions**, a subsidiary: training, workshops, internships, recruitment and programmes for colleges. Its address on the site is 19-11-530/2, opp. Hosanna Ministries, Guntur, Andhra Pradesh 522007.

The parent's registered address, phone and year of incorporation are not yet published.

## A. Who "we" are

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| A1 | Both pages speak as "us" / "we". Their descriptions name **LARE Cloud Solutions**. | The site is now the group's website. Enquiry forms can be addressed to either company, and each record stores which one. | Which entity (or entities) is the contracting party under the Terms, and the data fiduciary under the Privacy Policy? Is one policy for both companies right, or does each need its own? |
| A2 | "The LARE name and mark are ours." | The mark is used by both companies, and on four products whose owning company the site deliberately does not state. | Which entity owns the name and mark? Should the Terms say so? |
| A3 | "LARE LMS or LARE Drive is governed by the separate agreement between us and the institution or employer." | The site does not state which company provides these products. | Who is "us" in that sentence? |

## B. Governing law and jurisdiction

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| B1 | "The courts at **Hyderabad, Telangana** have exclusive jurisdiction." | The only published address is in **Guntur, Andhra Pradesh**. The parent's registered office is not yet published. | Is Hyderabad still the intended seat? If the registered office is elsewhere, should the clause change? |

## C. Ownership of client work

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| C1 | "Client work delivered under a consulting engagement **belongs to the client on payment**… we do not retain licensing hooks over client deliverables." | The site's approved wording is now: **"Code ownership and licensing are agreed in writing before work starts."** No page promises transfer on payment. | The Terms promise more than the site and may conflict with contracts that reserve reusable components. Should the Terms defer to each engagement contract instead? |

## D. Statements about content and pricing

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| D1 | "Figures marked as pending verification are exactly that." | Unverified figures are no longer shown marked as pending. They are hidden entirely until confirmed. | The sentence describes a practice the site no longer follows. Remove or reword? |
| D2 | "Pricing shown here is indicative rather than an offer." | No prices are shown anywhere on the site. The LMS and Drive pages list plan tiers with a "Request pricing" button and say "Published figures are pending finalisation". | Keep as a precaution, or reword? |
| D3 | "Where we state a metric, we will correct it publicly if we find it was wrong." | This is an ongoing public commitment. No process exists yet to support it. | Is this a promise the company wants to make in its Terms? |

## E. What is collected, and how

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| E1 | Collected through forms: "name, email address, phone number, organisation and whatever you write". | Forms also collect: a **subject** line (contact form); **audience type**, such as student, college, employer or faculty; **college and year of study** (internships); **topic and preferred dates** (workshops); and the **page, company, service and course** the enquiry came from (stored with every enquiry). | Should the policy list these, or describe the categories more broadly? |
| E2 | "IP address… for security and aggregate analytics." | IP addresses are used only to limit how many times one address can submit a form in a short period. They are held in memory and **not stored**. **No analytics tool is installed.** | "Aggregate analytics" is not currently true. Reword, or keep it in case analytics are added later? |
| E3 | (Not mentioned.) | Forms contain a hidden anti-spam field. A submission that fills it in is discarded and stores nothing. | Does this need disclosing? It involves no personal data. |
| E4 | Careers accounts store "résumé details". | Applicants upload a **PDF résumé (up to 5 MB)**. It is stored privately on the application server under a random file name and cannot be reached from the web. | Does the policy need to mention the file upload and where it is kept? |
| E5 | Each form now shows: "We use what you send only to [purpose]. See our privacy policy." | This short notice links to the policy. It is not a consent checkbox. | Does this meet the DPDP Act 2023 notice and consent requirements, or is an explicit consent step needed? |
| E6 | (No mention of children.) | Some forms are aimed at **students**, including school students for one product (Vidya Verse) and college students for internships and events. Some may be under 18. | The DPDP Act requires verifiable parental consent for children's data. What, if anything, should the forms and policy do? |

## F. Where data is kept, and for how long

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| F1 | Platform data is "stored in **India**". | Website form data (enquiries, applications, accounts) is held in a database hosted in **Seoul, South Korea (AWS ap-northeast-2)**. The application server is planned for the same region. The India statement covers LMS and Drive platform data only. | Website data is transferred outside India, and the policy does not say so. Disclosure, a move to an Indian region, or both? |
| F2 | "Encrypted in transit and at rest." | In transit: yes (HTTPS). At rest: the database provider encrypts stored data. Uploaded résumés sit on the application server's disk, whose encryption depends on server configuration still to be confirmed at deployment. | Keep the statement only once disk encryption is confirmed? |
| F3 | Enquiries kept "up to **24 months**"; careers data "up to 24 months from your last application". | Nothing deletes records automatically yet. Deletion would be manual. | Is a stated period acceptable without an automated deletion process? Or should one be built before launch? |
| F4 | Newsletter: "unsubscribe… from any email we send". | The system records subscriptions and can mark one unsubscribed, but no newsletter has been sent and no email yet carries an unsubscribe link. | Acceptable while no newsletter goes out? Must be true before the first one. |
| F5 | "Access to personal data is… **logged, and reviewed**." | Staff access goes through an admin key. Access is not separately logged or reviewed. | Remove, reword, or build the logging first? |

## G. Statements the site has withdrawn but the policy still makes

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| G1 | "Automated proctoring flags are reviewed by a person before they affect any decision." | The same claim was **removed from the About page** until it is confirmed. | Should the policy keep a claim the site itself has withdrawn? |
| G2 | Assessment recordings have "a stated retention window disclosed to candidates". | No retention window is published. | Confirm the practice, or remove? |

## H. Contact and grievance officer

| # | The legal text says | The site and systems do | Question |
|---|---|---|---|
| H1 | "Write to info.market@lareitcloudsolutions.com." Also: "A named grievance officer will be designated here as required under the DPDP Act." | The address is the general marketing inbox, shared by both companies. No grievance officer is named. | Who is the grievance officer, and what address should rights requests and legal notices go to? |
| H2 | "We will respond within thirty days." | No request-handling process exists yet. | Confirm the commitment and who owns it. |

## I. Other

| # | Point | Question |
|---|---|---|
| I1 | Neither page shows a "last updated" date or version. | Add one, so changes under the "Changes" section can be shown? |
| I2 | The Terms cover "this website and any careers account". The site also takes event registrations, newsletter sign-ups and partner applications. | Should the scope mention these? |

*Nothing here is legal advice. It is a factual comparison for counsel to act on.*
