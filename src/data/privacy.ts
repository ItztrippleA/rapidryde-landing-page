export const PRIVACY_EFFECTIVE = "1 December 2026";
export const PRIVACY_ENTITY = "RapydRyd Innovations Limited (RC No. 10009861)";
export const PRIVACY_EMAIL = "support@rapydryd.com";

export type PolicyBlock =
  | { kind: "p"; lead?: string; text: string }
  | { kind: "sub"; title: string }
  | { kind: "list"; items: string[] }
  | { kind: "defs"; items: { term: string; text: string }[] }
  | { kind: "table"; columns: string[]; rows: string[][] };

export type PolicySection = {
  id: string;
  number: string;
  title: string;
  blocks: PolicyBlock[];
};

export const privacySections: PolicySection[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    blocks: [
      {
        kind: "p",
        text: "This Privacy Policy explains how RapydRyd Innovations Limited (RC No. 10009861) (\u201cRapydRyd\u201d, or \u201cthe Company\u201d) collects, uses, stores, discloses and protects personal data when individuals use the RapydRyd rider application, driver application, website and related services.",
      },
      {
        kind: "p",
        text: "This Policy applies to riders, drivers, business account users, persons who contact the Company and visitors to its website. The Company processes personal data in accordance with the Nigeria Data Protection Act 2023 (\u201cNDPA\u201d) and applicable regulations and directives of the Nigeria Data Protection Commission (\u201cNDPC\u201d).",
      },
    ],
  },
  {
    id: "controller",
    number: "02",
    title: "Identity and contact of the data controller",
    blocks: [
      {
        kind: "p",
        text: "The data controller is RAPYDRYD INNOVATIONS LIMITED (RC NO. 10009861), of No. 1, MKK Plaza, Oladipo Diya Street, Gudu District, FCT, Nigeria. Privacy enquiries and requests may be sent to support@rapydryd.com.",
      },
      {
        kind: "p",
        text: "The Company determines the purposes and means of processing personal data in connection with the operation of the RapydRyd platform. Where third-party providers process personal data on the Company's behalf, the Company shall put appropriate contractual and security safeguards in place.",
      },
    ],
  },
  {
    id: "data-collected",
    number: "03",
    title: "Personal data collected",
    blocks: [
      { kind: "p", text: "Depending on the service used, the Company may collect:" },
      {
        kind: "list",
        items: [
          "Account information, including name, telephone number, email address, profile photograph and business account details;",
          "Driver verification information, including identification documents, driver's licence, vehicle registration, ownership and insurance details, selfie or identity-matching information, emergency contact details and verification results;",
          "Trip information, including pickup and drop-off points, landmark descriptions, saved places, scheduled trips, route, distance, duration, fare, ratings, trip PIN checks and cancellation records;",
          "Payment and payout information, including payment references, selected payment method and bank details required for driver payouts;",
          "Support information, including complaints, messages, photographs, documents and feedback; and",
          "Technical and usage information, including device details, operating system, application version, IP address, crash logs and application usage.",
        ],
      },
      {
        kind: "p",
        text: "The Company may also receive relevant information from other users, employers administering business accounts, verification providers, payment providers and licensed financing partners where the user requests or participates in the relevant service. Full payment card details are handled by payment partners and are not stored by the Company under its current arrangements.",
      },
    ],
  },
  {
    id: "purpose-and-lawful-basis",
    number: "04",
    title: "Purpose and lawful basis of processing",
    blocks: [
      {
        kind: "p",
        text: "The Company processes personal data for account administration; matching riders with drivers; booking and managing trips; calculating fares and processing payments; driver verification; safety and incident management; customer support; fraud prevention; legal and regulatory compliance; service improvement and analytics; and marketing where the user has given the required consent.",
      },
      {
        kind: "p",
        text: "Depending on the activity, processing is based on the performance of a contract or steps taken at the user's request, compliance with a legal obligation, the user's consent, protection of vital interests, or the Company's legitimate interests where those interests do not override the user's rights and freedoms. Where consent is required, it shall be obtained separately and may be withdrawn.",
      },
    ],
  },
  {
    id: "location",
    number: "05",
    title: "Location information",
    blocks: [
      {
        kind: "p",
        text: "Location data is used to identify nearby drivers, facilitate pickups, support navigation, calculate trip distance and fares, and assist with safety and trip management. A driver's location is collected while the driver is online or undertaking a trip; the Company does not track a driver while offline.",
      },
      {
        kind: "p",
        text: "Where a user voluntarily shares a trip, the selected contact may view relevant live trip information until the trip ends. The LocalIQ feature may retain useful landmark descriptions to improve future pickups. Personal details shall be removed from landmark notes before they are reused for general pickup assistance.",
      },
      {
        kind: "p",
        text: "Users may disable location permissions or enter pickup points manually where the application permits, although some functions may be affected. The Company does not use hidden location tracking or share precise user location with advertisers. Precise trip location and route records are retained for twelve (12) months and thereafter deleted or anonymised, subject to lawful retention requirements.",
      },
    ],
  },
  {
    id: "disclosure",
    number: "06",
    title: "Disclosure of personal data",
    blocks: [
      {
        kind: "p",
        text: "The Company may disclose personal data only where reasonably necessary for the service, authorised by the user or permitted or required by law. Recipients may include:",
      },
      {
        kind: "list",
        items: [
          "Riders and drivers, to the extent necessary to identify one another and complete an accepted trip;",
          "Contacts invited by a user to participate in a shared trip, fare split or commute group;",
          "Service providers, including cloud hosting, mapping, payment, identity verification, customer support and analytics providers, acting under appropriate safeguards;",
          "DriverCare or other commercial partners, where a user elects to receive a relevant benefit;",
          "Licensed financing partners, where a user applies for a financing product and authorises the necessary disclosure;",
          "Courts, regulators, law enforcement agencies and competent authorities where disclosure is lawfully required or necessary to protect safety or legal rights; and",
          "A successor or acquiring entity in connection with a lawful merger, restructuring, investment or sale of the Company's business.",
        ],
      },
      {
        kind: "p",
        text: "The Company does not sell personal data or rent it to third parties for their independent marketing purposes. The Company shall take reasonable steps to ensure that only information necessary for the relevant purpose is disclosed.",
      },
    ],
  },
  {
    id: "payments-and-partners",
    number: "07",
    title: "Payments, partners and optional features",
    blocks: [
      {
        kind: "p",
        text: "Payments and driver payouts are processed through the Company's designated payment providers. The Company receives transaction confirmations and limited information necessary for reconciliation, support and record-keeping.",
      },
      {
        kind: "p",
        text: "Participation in DriverCare benefits is voluntary. Where a user elects to participate, the Company may share the information reasonably required by the relevant provider. Health information is sensitive personal data and shall be handled by the relevant licensed provider under its own lawful arrangements; the Company shall not collect or retain such information unless lawfully necessary for its role.",
      },
      {
        kind: "p",
        text: "Where Ride Now, Pay Later or other financing options are made available, credit assessment, lending and repayment decisions shall be undertaken by the relevant licensed financing partner. The Company shall update this Policy and provide any required notice or obtain consent before introducing a feature involving materially different personal data processing, including WhatsApp booking or in-trip camera recording.",
      },
    ],
  },
  {
    id: "transfers-security-breaches",
    number: "08",
    title: "International transfers, security and breaches",
    blocks: [
      {
        kind: "p",
        text: "Some service providers may store or process personal data outside Nigeria. Where this occurs, the Company shall ensure that the transfer is made in accordance with the NDPA and applicable NDPC requirements, including the use of appropriate safeguards.",
      },
      {
        kind: "p",
        text: "The Company shall implement appropriate technical and organisational measures to protect personal data against unauthorised access, loss, alteration, disclosure or destruction. Such measures may include access controls, encryption, secure storage, role-based permissions and staff confidentiality obligations. Users are responsible for keeping their passwords and trip PINs secure.",
      },
      {
        kind: "p",
        text: "Where a personal data breach occurs, the Company shall investigate, contain and document the incident and make notifications to the NDPC and affected persons within the time and in the circumstances required by the NDPA and applicable regulations.",
      },
    ],
  },
  {
    id: "retention",
    number: "09",
    title: "Retention of personal data",
    blocks: [
      {
        kind: "p",
        text: "Personal data shall be retained only for as long as reasonably necessary for the purpose for which it was collected, subject to legal, regulatory, accounting, dispute-resolution and record-preservation requirements. The Company's current retention periods are:",
      },
      {
        kind: "table",
        columns: ["Category", "Retention period"],
        rows: [
          ["Account details", "While account is active and 12 months after closure"],
          [
            "Driver verification documents",
            "While driver is active and 24 months after leaving, unless law requires longer",
          ],
          [
            "Selfie / identity-matching image",
            "While driver is active and up to 12 months after leaving, or earlier if no longer needed",
          ],
          ["Precise trip location and routes", "12 months, then deleted or anonymised"],
          ["Trip, fare and payment records", "6 years for tax and accounting purposes"],
          ["Support and complaint records", "3 years after the case closes"],
          ["Voice notes, when introduced", "90 days unless linked to an open complaint"],
          ["Marketing preferences", "Until consent is withdrawn"],
        ],
      },
      {
        kind: "p",
        text: "The Company may retain information for a longer period where required by law or reasonably necessary in connection with an investigation, dispute or legal proceeding. When retention is no longer justified, information shall be securely deleted or anonymised.",
      },
    ],
  },
  {
    id: "rights",
    number: "10",
    title: "Rights of data subjects",
    blocks: [
      {
        kind: "p",
        text: "Subject to applicable law, users may request access to their personal data, correction of inaccurate information, deletion where legally permissible, restriction of or objection to certain processing, portability where applicable, withdrawal of consent, and human review of qualifying decisions involving automated processing. Users may also lodge a complaint with the NDPC.",
      },
      {
        kind: "p",
        text: "Requests may be sent to support@rapydryd.com. The Company may request reasonable proof of identity and shall respond within the period prescribed by applicable law. Account closure does not require the Company to delete records which it is legally required or otherwise lawfully entitled to retain.",
      },
    ],
  },
  {
    id: "children-cookies-links",
    number: "11",
    title: "Children, cookies and third-party links",
    blocks: [
      {
        kind: "p",
        text: "RapydRyd is intended for persons aged eighteen (18) years and above. A minor shall not independently register for or operate an account. An adult rider who travels with a child remains responsible for the child's supervision during the trip.",
      },
      {
        kind: "p",
        text: "The Company's website and applications may use cookies and similar technologies for essential functionality, analytics, security and service improvement. Non-essential cookies shall be deployed subject to applicable consent requirements. Third-party websites and services may operate under their own privacy policies.",
      },
    ],
  },
  {
    id: "changes",
    number: "12",
    title: "Changes to this policy",
    blocks: [
      {
        kind: "p",
        text: "The Company may amend this Policy to reflect changes in law, technology, services or business operations. Material changes shall be communicated through the application, website, email or other appropriate means. Where a change requires consent, the Company shall obtain that consent before commencing the relevant processing.",
      },
    ],
  },
];
