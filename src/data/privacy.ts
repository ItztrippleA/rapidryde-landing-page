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
    id: "who-we-are",
    number: "01",
    title: "Who we are and what this policy covers",
    blocks: [
      {
        kind: "p",
        text: "This policy explains how RapydRyd Innovations Limited (RC No. 10009861) collects, uses, shares and protects your personal data when you use the RapydRyd rider app, the RapydRyd driver app and our website, www.rapydryd.com.",
      },
      {
        kind: "p",
        text: "In this policy, \u201cRapydRyd\u201d, \u201cwe\u201d, \u201cus\u201d and \u201cour\u201d mean RapydRyd Innovations Limited, No. 1, MKK Plaza, Oladipo Diya Street, Gudu District, FCT, Nigeria. We are the data controller for the personal data described here.",
      },
      {
        kind: "p",
        text: "\u201cYou\u201d means a rider, a driver, a business account user, a person who contacts us, or a visitor to our website.",
      },
      {
        kind: "p",
        text: "We process personal data in line with the Nigeria Data Protection Act 2023 (the \u201cNDPA\u201d) and the regulations and guidance issued by the Nigeria Data Protection Commission (the \u201cNDPC\u201d).",
      },
      {
        kind: "p",
        text: "By using RapydRyd you confirm that you have read this policy. Where the law requires your consent for a particular use of your data, we ask for it separately.",
      },
      { kind: "p", text: "For privacy questions or requests, write to support@rapydryd.com." },
    ],
  },
  {
    id: "information-we-collect",
    number: "02",
    title: "Information we collect",
    blocks: [
      { kind: "p", text: "We collect the information below, depending on how you use RapydRyd." },
      { kind: "sub", title: "Information you give us" },
      {
        kind: "list",
        items: [
          "Account details: name, phone number, email address, profile photo, language preference and, for business accounts, company name and billing contact.",
          "Driver verification details: government-issued identification (such as your National Identification Number, where you provide it), driver\u2019s licence, vehicle registration and ownership documents, insurance details, a selfie for identity matching, emergency contact, and the results of checks carried out by our verification team or partners.",
        ],
      },
      {
        kind: "p",
        text: "You provide this information yourself as part of KYC; we do not obtain it without your involvement.",
      },
      {
        kind: "list",
        items: [
          "Trip requests: pickup and drop-off points, landmark descriptions, notes you add for a driver, saved places such as Home and Work, and scheduled trips.",
          "Support and complaints: messages, photos and documents you send to our support team or through the complaints and appeals process.",
          "Payment details: your chosen payment method and, where relevant, bank account details for driver payouts. Card details are handled by our payment partners and not stored by us.",
        ],
      },
      { kind: "sub", title: "Information we collect when you use the service" },
      {
        kind: "list",
        items: [
          "Location data: your device location while you use the app, and a driver\u2019s location while the driver is online or on a trip (see section 4).",
          "Trip data: route, time, distance, fare, ratings, trip PIN checks, trip-sharing activity and cancellations.",
          "Device and usage data: device model, operating system, app version, IP address, crash logs and how you use the app.",
        ],
      },
      { kind: "sub", title: "Information from others" },
      {
        kind: "list",
        items: [
          "Other users, for example a rider who adds you to a shared trip or commute group, and a driver or rider who rates you or makes a complaint.",
          "Verification, identity-check, payment and licensed financing partners, where you have asked to use their services.",
          "Your employer, where you use a business account that your employer set up.",
        ],
      },
      { kind: "p", text: "We do not ask for more information than we need. Where we ask for something optional, we say so." },
      { kind: "sub", title: "Features not yet live at launch" },
      {
        kind: "p",
        text: "WhatsApp booking, in-trip safety camera, and certain commute / \u201cRide Now, Pay Later\u201d flows may be introduced after launch. When they go live, we will update this policy and, where required, ask for additional consent.",
      },
    ],
  },
  {
    id: "how-we-use",
    number: "03",
    title: "How we use your information",
    blocks: [
      {
        kind: "p",
        text: "We use personal data only for specific purposes, each tied to a lawful basis under the NDPA.",
      },
      {
        kind: "table",
        columns: ["Purpose", "What it involves", "Lawful basis"],
        rows: [
          [
            "Provide the service",
            "Create your account, match riders with drivers, calculate fares, process payments and driver payouts",
            "Performance of a contract",
          ],
          [
            "Safety and trust",
            "Verify drivers, check trip PINs, enable trip sharing, investigate incidents, run CaseTrack complaints and appeals",
            "Contract, legitimate interests and, where needed, vital interests",
          ],
          [
            "Driver verification (KYC)",
            "Confirm identity and eligibility to drive on the platform using documents and selfie you provide",
            "Contract and legitimate interests; consent where required for the selfie/identity match",
          ],
          ["Improve pickups", "Learn which landmarks and gates drivers find useful (LocalIQ)", "Legitimate interests"],
          ["Support", "Answer questions, resolve disputes, send service messages", "Contract and legitimate interests"],
          [
            "Prevent fraud and misuse",
            "Detect fake accounts, abuse, payment fraud and policy breaches",
            "Legitimate interests and legal obligation",
          ],
          [
            "Meet legal duties",
            "Respond to regulators, keep tax and transport-licensing records, comply with lawful requests",
            "Legal obligation",
          ],
          [
            "Marketing",
            "Send offers, promotions and news about RapydRyd",
            "Consent, which you can withdraw at any time",
          ],
          [
            "Analytics and product development",
            "Understand how the apps are used, fix errors and develop features such as True Earnings",
            "Legitimate interests",
          ],
          [
            "Optional features",
            "Trusted-contact alerts, partner offers, and (when available) voice notes or camera features",
            "Consent",
          ],
        ],
      },
      { kind: "p", text: "We do not sell your personal data." },
      { kind: "sub", title: "Scoring and human review" },
      {
        kind: "p",
        text: "We use internal scores and signals to help with safety, fraud prevention, trip quality and platform health. Examples include patterns that suggest unusual account behaviour, repeated cancellations or complaints, or risk indicators on trips. These scores help our team prioritise reviews. No driver is deactivated, suspended or permanently restricted, and no significant account action is taken, based only on an automated score.",
      },
      {
        kind: "p",
        text: "A member of our operations or compliance team reviews the case and decides, with guidance from our legal and compliance advisers where needed. You can contact us to ask for a review of a decision that affects you.",
      },
    ],
  },
  {
    id: "location",
    number: "04",
    title: "Location data and LocalIQ",
    blocks: [
      { kind: "p", text: "Location is central to a ride, so we handle it with extra care." },
      {
        kind: "defs",
        items: [
          {
            term: "Riders",
            text: "we use your location to show nearby drivers, suggest a pickup point and let your driver find you. You can turn location off and type a pickup point instead, though some features will work less well.",
          },
          {
            term: "Drivers",
            text: "we collect your location while you are online and during trips, so we can match you with riders, calculate fares and distances, and support rider safety. We do not track a driver\u2019s location when the driver is offline.",
          },
          {
            term: "Trip sharing",
            text: "if you share a trip, your chosen contact can see your live trip details until the trip ends.",
          },
          {
            term: "LocalIQ",
            text: "when a rider confirms a pickup and a driver finds it useful, we may record the landmark and its description (for example, \u201cKaru Market, main gate\u201d) to improve future pickups. We store landmarks as places, not as information about a particular person, and we remove personal details from the notes before reuse.",
          },
          { term: "Retention", text: "precise trip location is kept for 12 months, then deleted or anonymised." },
        ],
      },
      {
        kind: "p",
        text: "We do not use hidden tracking, and we do not share your precise location with advertisers.",
      },
    ],
  },
  {
    id: "sharing",
    number: "05",
    title: "Who we share your information with",
    blocks: [
      {
        kind: "p",
        text: "We share personal data only where it is needed for the service, where the law requires it, or where you ask us to.",
      },
      {
        kind: "defs",
        items: [
          {
            term: "Drivers and riders",
            text: "once a trip is accepted, a driver sees the rider\u2019s first name, rating, pickup point and notes. A rider sees the driver\u2019s name, photo, rating, vehicle and plate number. The full drop-off address is shown to the driver only after acceptance.",
          },
          {
            term: "People you choose",
            text: "contacts you invite to share a trip, split a fare or join a commute group see the details needed for that trip.",
          },
          {
            term: "Service providers",
            text: "companies that help us run RapydRyd, such as cloud hosting, maps, email delivery, payments, identity and document verification, customer support tools and analytics. They act on our instructions under written data-protection terms. Identity-verification providers process data as our processors for the checks we request.",
          },
          {
            term: "Partners",
            text: "DriverCare partners (for example fuel, health cover and other offers) and licensed financing partners receive only what you have agreed to share, or what is needed to provide a service you asked for.",
          },
          {
            term: "Authorities and legal needs",
            text: "regulators, law enforcement, courts and transport authorities where the law requires it or where it is necessary to protect someone\u2019s safety or rights. We review each request and share only what is legally required.",
          },
          {
            term: "Business changes",
            text: "if RapydRyd is involved in a merger, investment or sale, your data may be transferred to the new owner, who must continue to protect it under this policy.",
          },
        ],
      },
      {
        kind: "p",
        text: "We do not share your phone number directly; calls and messages go through the app where possible.",
      },
      {
        kind: "p",
        text: "We never sell personal data or rent it to third parties for their own marketing.",
      },
    ],
  },
  {
    id: "shared-trips",
    number: "06",
    title: "Shared trips, commute plans and features coming later",
    blocks: [
      {
        kind: "defs",
        items: [
          {
            term: "Shared trips and fare splits.",
            text: "If you invite a friend or colleague to a shared trip, we use their phone number or contact details only to send the invitation and run that trip. If you are the person invited, you can decline, and we will not use your details for marketing unless you create an account and agree.",
          },
          {
            term: "Commute groups and monthly plans (when available).",
            text: "If you join a colleague commute group, other members see your first name, pickup area and schedule, and nothing more. Where a monthly plan or a \u201cRide Now, Pay Later\u201d option is offered, the lending itself is provided by a licensed partner (see section 7).",
          },
          {
            term: "WhatsApp booking (future release).",
            text: "When WhatsApp booking becomes available, we will receive your WhatsApp number, display name and the messages you send to our booking agent. We will update this policy and describe how long those conversations are kept before that feature goes live. Please do not send card numbers or passwords in chat.",
          },
        ],
      },
    ],
  },
  {
    id: "payments",
    number: "07",
    title: "Payments, DriverCare and licensed financing partners",
    blocks: [
      {
        kind: "defs",
        items: [
          {
            term: "Payments",
            text: "payments and driver payouts are processed by licensed payment providers. We receive confirmation of payment and limited details such as the last four digits of a card, and we do not store full card numbers.",
          },
          {
            term: "DriverCare",
            text: "if you join a DriverCare benefit, such as a partner discount, fuel offer or health cover (HMO), we share your name and contact details with the partner, and your eligibility, only to the extent you agreed. Joining is optional. Health information is sensitive personal data; we do not collect or keep it ourselves. The licensed provider handles it under its own terms.",
          },
          {
            term: "Ride Now, Pay Later and monthly commute plans (when available)",
            text: "credit is provided and decided by a licensed lending partner, not by RapydRyd. If you apply, we pass your application details and the information you consent to share (such as trip history) to the partner. The partner is a separate controller for the data it receives. Repayment, credit checks and reporting are the partner\u2019s responsibility.",
          },
          {
            term: "True Earnings",
            text: "drivers can see fares, fees and estimated take-home for their own trips. We do not show one driver\u2019s earnings to another.",
          },
        ],
      },
    ],
  },
  {
    id: "transfers-retention-security",
    number: "08",
    title: "International transfers, retention and security",
    blocks: [
      {
        kind: "p",
        lead: "International transfers.",
        text: "Some of our service providers (including cloud hosting and email delivery) store or process data outside Nigeria. Where that happens, we transfer data only with appropriate safeguards under the NDPA, such as written contracts that require protection of your data, or another mechanism the law allows. We do not currently operate our own SMS gateway.",
      },
      { kind: "sub", title: "How long we keep information" },
      {
        kind: "table",
        columns: ["Data", "Retention"],
        rows: [
          ["Account details", "While your account is active and 12 months after closure"],
          [
            "Driver verification documents",
            "While the driver is active and 24 months after leaving, unless the law requires longer",
          ],
          [
            "Selfie / identity-matching image",
            "While the driver is active and up to 12 months after leaving, or earlier if no longer needed",
          ],
          ["Precise trip location and routes", "12 months, then deleted or anonymised"],
          ["Trip, fare and payment records", "6 years (tax and accounting)"],
          ["Support and complaint records", "3 years after the case closes"],
          ["Voice notes (when available)", "90 days unless linked to an open complaint"],
          ["Marketing preferences", "Until you withdraw consent"],
        ],
      },
      { kind: "p", text: "When the retention period ends, we delete the data or remove anything that could identify you." },
      {
        kind: "p",
        lead: "Security.",
        text: "We use access controls, encryption in transit, secure storage, role-based staff access and regular reviews to protect your data. No system is completely secure, so please keep your login details and trip PIN private.",
      },
      {
        kind: "p",
        lead: "Data breaches.",
        text: "If a breach is likely to put your rights and freedoms at risk, we will notify the NDPC within 72 hours of becoming aware of it and tell affected people without undue delay, explaining what happened and what you can do.",
      },
    ],
  },
  {
    id: "your-rights",
    number: "09",
    title: "Your rights",
    blocks: [
      { kind: "p", text: "Under the NDPA you have the right to:" },
      {
        kind: "list",
        items: [
          "Be informed about how we use your data",
          "Access the personal data we hold about you and get a copy",
          "Correct data that is wrong or incomplete",
          "Delete your data where we no longer need it or have no legal reason to keep it",
          "Restrict or object to certain uses, including direct marketing, at any time",
          "Receive your data in a commonly used format and ask us to send it to another provider (portability)",
          "Withdraw consent where we rely on it, without affecting what we did before you withdrew",
          "Ask for a person to review a decision that significantly affects you and that involved automated scoring",
        ],
      },
      {
        kind: "p",
        lead: "How to use your rights.",
        text: "Email support@rapydryd.com or use the privacy option in the app settings. We may ask you to confirm your identity first. We will reply within 30 days, and tell you if we need more time or cannot meet a request, and why. There is no charge unless a request is clearly unreasonable or repeated.",
      },
      {
        kind: "p",
        lead: "Deleting your account.",
        text: "You can ask us to close your account at any time. Some records, such as trip and payment records and complaint files, may need to be kept for the periods in section 8.",
      },
      {
        kind: "p",
        lead: "Complaints.",
        text: "If you are unhappy with how we handled your data, please contact us first. You also have the right to complain to the Nigeria Data Protection Commission (NDPC).",
      },
    ],
  },
  {
    id: "children-cookies-changes",
    number: "10",
    title: "Children, cookies, camera, changes and contact",
    blocks: [
      {
        kind: "defs",
        items: [
          {
            term: "Children.",
            text: "RapydRyd is for people aged 18 and over. We do not knowingly collect personal data from anyone under 18. If you believe a child has given us data, write to us and we will delete it. A rider may travel with a child, but the account holder must be an adult and is responsible for that child\u2019s trip.",
          },
          {
            term: "Website and cookies.",
            text: "Our website uses cookies and similar tools to keep it working, measure visits and improve content. You can manage non-essential cookies in your browser settings or through the cookie banner. Our apps may use similar technologies for analytics and crash reporting.",
          },
          {
            term: "In-trip safety camera (when available).",
            text: "If we introduce an in-trip safety camera, it will record only during active RapydRyd trips and only with clear notice in the app. Use of the camera for a trip will require the relevant party\u2019s agreement where the law requires consent. Recordings will be used only to review safety reports and serious incidents, with strict access controls and a defined retention period stated when the feature launches. We will update this policy before the camera goes live.",
          },
          {
            term: "Links to other services.",
            text: "Our apps and website may link to partner or third-party services. Their privacy practices are their own.",
          },
          {
            term: "Changes to this policy.",
            text: "We may update this policy as our service or the law changes. We will post the new version with its effective date and tell you in the app or by message when a change is significant. Continued use after the effective date means you accept the update.",
          },
        ],
      },
    ],
  },
];
