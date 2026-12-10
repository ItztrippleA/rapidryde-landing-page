import type { PolicySection } from "@/data/privacy";

export const TERMS_EFFECTIVE = "1 December 2026";
export const TERMS_ENTITY = "RapydRyd Innovations Limited (RC No. 10009861)";

export const termsNotice =
  "PLEASE READ THESE TERMS CAREFULLY. BY REGISTERING FOR OR USING THE RAPYDRYD PLATFORM, YOU AGREE TO BE BOUND BY THESE TERMS. IF YOU DO NOT AGREE, YOU MUST NOT USE THE PLATFORM.";

export const termsSections: PolicySection[] = [
  {
    id: "definitions",
    number: "01",
    title: "Definitions",
    blocks: [
      { kind: "p", text: "In these Terms, unless the context otherwise requires:" },
      {
        kind: "defs",
        items: [
          { term: "Company", text: "means RapydRyd Innovations Limited (RC No. 10009861);" },
          { term: "Platform", text: "means the RapydRyd rider application, driver application, website and related technology;" },
          { term: "User", text: "means a rider, driver or authorised business account user;" },
          { term: "Rider", text: "means a person requesting a trip;" },
          { term: "Driver", text: "means a person approved to receive and undertake trip requests;" },
          { term: "Trip", text: "means a transportation journey requested through and accepted on the Platform; and" },
          {
            term: "Services",
            text: "means the digital booking, matching, trip-management and related services made available by the Company.",
          },
        ],
      },
    ],
  },
  {
    id: "acceptance-and-scope",
    number: "02",
    title: "Acceptance and scope",
    blocks: [
      {
        kind: "p",
        text: "These Terms govern access to and use of the Platform. By creating an account or using the Services, each User agrees to comply with these Terms, the Company's Privacy Policy and any applicable supplementary agreement. A separate written agreement governing a particular service or relationship shall prevail to the extent of any inconsistency.",
      },
      {
        kind: "p",
        text: "RapydRyd is a technology-enabled mobility platform that facilitates connections between Riders and Drivers. The Company provides digital facilities for ride requests, driver matching, trip coordination, fare and payment facilitation, support and related mobility services. The Company does not guarantee that a Driver will be available or that every trip request will be accepted.",
      },
    ],
  },
  {
    id: "registration-and-account-security",
    number: "03",
    title: "Registration and account security",
    blocks: [
      {
        kind: "p",
        text: "Users shall provide accurate, complete and current information and shall promptly update any material changes. Users shall not impersonate another person, provide false documents, operate multiple accounts to evade restrictions or use another person's account without authority. The Company may request information reasonably required for identity verification, safety, fraud prevention or legal compliance.",
      },
      {
        kind: "p",
        text: "Users are responsible for safeguarding their login credentials and trip PINs and shall promptly notify the Company of suspected unauthorised access. The Company may restrict access where reasonably necessary to protect the account, Platform or other Users.",
      },
    ],
  },
  {
    id: "rider-obligations",
    number: "04",
    title: "Rider obligations",
    blocks: [
      {
        kind: "p",
        text: "A Rider shall provide accurate pickup and destination details, be reasonably available at the agreed pickup point, pay applicable fares and disclosed charges, treat Drivers respectfully, comply with reasonable safety instructions and use the Platform only for lawful purposes.",
      },
      {
        kind: "p",
        text: "A Rider shall not threaten, harass, assault or discriminate against a Driver; provide misleading trip information; carry prohibited or dangerous items; damage or interfere with a vehicle; evade payment; manipulate trip records; or use the Platform to facilitate unlawful activity. A Rider travelling with a child or dependent person remains responsible for that person's supervision and safety.",
      },
    ],
  },
  {
    id: "driver-eligibility-and-obligations",
    number: "05",
    title: "Driver eligibility and obligations",
    blocks: [
      {
        kind: "p",
        text: "A Driver may operate on the Platform only after completing the Company's onboarding requirements and satisfying applicable legal and regulatory conditions. The Driver shall maintain a valid driver's licence, vehicle registration, appropriate motor insurance, roadworthy vehicle condition and all permits or approvals required by law.",
      },
      {
        kind: "p",
        text: "A Driver shall treat Riders professionally, obey traffic and road safety laws, keep the vehicle safe and roadworthy, protect Rider information, comply with the Company's safety standards, report accidents and serious incidents promptly, and ensure that all required documents remain valid.",
      },
      {
        kind: "p",
        text: "A Driver shall not permit another person to operate the Driver's account, substitute an unapproved vehicle, misrepresent identity or vehicle particulars, harass or assault a Rider, demand unauthorised payments, manipulate fares or GPS information, misuse Rider data or use the Platform for unlawful purposes. The Company may request updated documents or conduct reasonable verification checks.",
      },
    ],
  },
  {
    id: "status-of-drivers",
    number: "06",
    title: "Status of drivers",
    blocks: [
      {
        kind: "p",
        text: "Subject to applicable law and any separate Driver Terms of Engagement, Drivers participate on the Platform as independent service providers and are not, merely by reason of using the Platform, employees, partners or agents of the Company. Drivers are responsible for their own qualifications, licences, vehicle expenses, taxes and operating obligations, subject to applicable law.",
      },
      {
        kind: "p",
        text: "Nothing in these Terms shall exclude an employment relationship or statutory responsibility where the actual circumstances and applicable law establish it. A Driver has no authority to bind the Company or incur obligations on its behalf unless expressly authorised in writing. Driver commissions, payouts and detailed engagement conditions shall be governed by the applicable Driver Terms of Engagement or disclosed commercial schedule.",
      },
    ],
  },
  {
    id: "trip-requests-and-performance",
    number: "07",
    title: "Trip requests and performance",
    blocks: [
      {
        kind: "p",
        text: "A trip request is not confirmed until accepted through the Platform. Following acceptance, the Company may disclose to each party the information reasonably necessary to facilitate the trip. Estimated arrival times, routes and journey durations are indicative and may be affected by traffic, weather, road conditions, security events, network interruptions and other circumstances beyond the Company's reasonable control.",
      },
      {
        kind: "p",
        text: "The Company may cancel, suspend or restrict a trip where reasonably necessary because of safety concerns, suspected fraud, system errors, emergencies, legal restrictions or other legitimate operational reasons. Riders and Drivers shall use reasonable efforts to coordinate and complete accepted trips safely and lawfully.",
      },
    ],
  },
  {
    id: "fares-payments-and-driver-earnings",
    number: "08",
    title: "Fares, payments and driver earnings",
    blocks: [
      {
        kind: "p",
        text: "The applicable fare or fare estimate shall be communicated through the Platform before confirmation, subject to disclosed adjustments for tolls, waiting time, additional stops or other applicable charges. Riders shall pay the fare and properly disclosed charges through the payment methods made available by the Company.",
      },
      {
        kind: "p",
        text: "Payments and driver payouts may be processed by designated third-party payment providers. The Company may receive transaction confirmations and limited payment information for reconciliation, customer support, fraud prevention and record-keeping. Applicable driver commissions, platform fees and deductions shall be disclosed in the relevant Driver Terms of Engagement or commercial schedule before they take effect.",
      },
      {
        kind: "p",
        text: "The Company may investigate suspected payment fraud, correct genuine transaction errors and reverse duplicate or erroneous charges in accordance with applicable law and payment-provider procedures. Users shall provide reasonable information to assist with payment disputes and shall not submit false payment confirmations or engage in chargeback fraud.",
      },
    ],
  },
  {
    id: "cancellations-and-refunds",
    number: "09",
    title: "Cancellations and refunds",
    blocks: [
      {
        kind: "p",
        text: "Trips may be cancelled in accordance with the cancellation rules disclosed through the Platform. A properly disclosed cancellation or waiting-time charge may apply where a Driver has accepted a trip, commenced the journey to the pickup point or incurred a chargeable expense. Drivers shall not cancel arbitrarily, fraudulently or for discriminatory reasons.",
      },
      {
        kind: "p",
        text: "A refund may be considered where a trip did not occur despite payment, a duplicate or incorrect charge was made, payment was processed in error or a refund is otherwise required by law or the Company's published refund policy. Approved refunds shall be processed through the relevant payment channel. Nothing in these Terms limits a consumer right or refund entitlement which cannot lawfully be excluded.",
      },
    ],
  },
  {
    id: "safety-complaints-and-incidents",
    number: "10",
    title: "Safety, complaints and incidents",
    blocks: [
      {
        kind: "p",
        text: "Users shall take reasonable steps to protect their own safety and that of others. Accidents, assaults, harassment, dangerous driving, suspected criminal activity and other serious incidents should be reported to the appropriate emergency authority where necessary and to the Company as soon as reasonably practicable. The Company's support channels are not a substitute for emergency services.",
      },
      {
        kind: "p",
        text: "The Company may investigate complaints, preserve relevant trip records and cooperate with competent authorities in accordance with applicable law. Users shall provide truthful ratings and feedback and shall not submit malicious, fraudulent, threatening or deliberately misleading content. A User may request a review of a significant account decision through the Company's support channel.",
      },
    ],
  },
  {
    id: "suspension-and-termination",
    number: "11",
    title: "Suspension and termination",
    blocks: [
      {
        kind: "p",
        text: "The Company may suspend, restrict or terminate an account where reasonably necessary because of fraud, identity misrepresentation, material breach of these Terms, failure to meet verification requirements, invalid or expired driver or vehicle documents, serious misconduct, safety concerns, payment fraud, unlawful use, interference with the Platform or a legal or regulatory requirement.",
      },
      {
        kind: "p",
        text: "Where reasonably practicable, the Company shall notify the affected User of the reason and provide an opportunity to respond. Immediate temporary suspension may be imposed without prior notice where necessary to address an urgent safety, security, fraud or legal risk. Suspension or termination shall not extinguish accrued payment obligations, rights or liabilities.",
      },
    ],
  },
  {
    id: "intellectual-property",
    number: "12",
    title: "Intellectual property",
    blocks: [
      {
        kind: "p",
        text: "The RapydRyd name, logo, trademarks, software, source code, interface, databases, designs, content and other proprietary materials are owned by or licensed to the Company or the relevant rights holder. Users are granted a limited, personal, non-exclusive, non-transferable and revocable right to use the Platform for its intended lawful purpose.",
      },
      {
        kind: "p",
        text: "No User shall copy, commercially exploit, reverse-engineer, decompile, extract source code from, alter or create unauthorised derivative works of the Platform, or use the Company's intellectual property without prior written permission, except to the extent expressly permitted by law. Nothing in these Terms transfers ownership of intellectual property to a User.",
      },
    ],
  },
  {
    id: "privacy-and-personal-data",
    number: "13",
    title: "Privacy and personal data",
    blocks: [
      {
        kind: "p",
        text: "The Company's collection, use, storage and disclosure of personal data are governed by its Privacy Policy and the Nigeria Data Protection Act 2023.",
      },
      {
        kind: "p",
        text: "Users shall not misuse, disclose or retain another User's personal information obtained through the Platform for an unauthorised purpose. Drivers shall use Rider information only for legitimate trip-related purposes and shall maintain its confidentiality.",
      },
    ],
  },
  {
    id: "third-party-services",
    number: "14",
    title: "Third-party services",
    blocks: [
      {
        kind: "p",
        text: "The Platform may integrate with payment, mapping, identity verification, insurance, healthcare, DriverCare or other third-party services. Such providers may be subject to separate terms and privacy notices. Where a User elects to use a third-party service, the User may be required to accept the provider's terms.",
      },
      {
        kind: "p",
        text: "Where a financing or Ride Now, Pay Later product is made available, credit assessment, lending and repayment decisions shall be undertaken by the relevant licensed financing partner under its own arrangements. The Company remains responsible for its own acts, omissions and statutory obligations in connection with the Platform.",
      },
    ],
  },
  {
    id: "service-availability-and-liability",
    number: "15",
    title: "Service availability and limitation of liability",
    blocks: [
      {
        kind: "p",
        text: "The Company shall use reasonable efforts to maintain the availability, security and functionality of the Platform but does not warrant uninterrupted or error-free operation, continuous Driver availability, acceptance of every trip request or the accuracy of estimated arrival times. The Platform may be updated, modified or temporarily suspended for maintenance, security, operational or legal reasons.",
      },
      {
        kind: "p",
        text: "To the extent permitted by law, the Company shall not be liable for loss arising solely from a User's breach of these Terms, false information supplied by a User, unauthorised use of an account attributable to that User, or an independent act or omission of a third party for which the Company is not legally responsible. The Company shall remain responsible for loss arising from its own breach, negligence, wilful misconduct or statutory obligations to the extent imposed by law.",
      },
      {
        kind: "p",
        text: "Nothing in these Terms excludes or limits liability for fraud, fraudulent misrepresentation, death or personal injury where liability cannot lawfully be excluded, breach of statutory data protection obligations, or any other liability which applicable law does not permit to be excluded or restricted.",
      },
    ],
  },
  {
    id: "indemnity",
    number: "16",
    title: "Indemnity",
    blocks: [
      {
        kind: "p",
        text: "To the extent permitted by law, a User shall be responsible for and shall indemnify the Company against third-party claims, losses and reasonable costs directly arising from that User's fraud, unlawful conduct, material breach of these Terms, infringement of another person's intellectual property rights or negligent or wilful damage caused by that User. No User shall be required to indemnify the Company for loss caused by the Company's own negligence, wilful misconduct or breach of statutory duty.",
      },
    ],
  },
  {
    id: "force-majeure",
    number: "17",
    title: "Force majeure",
    blocks: [
      {
        kind: "p",
        text: "The Company shall not be liable for delay or failure to perform an obligation to the extent caused by an event beyond its reasonable control, including severe weather, natural disaster, civil unrest, war, epidemic, government restriction or widespread network failure. The Company shall take reasonable steps to mitigate the effect of the event. This clause does not excuse obligations or liabilities which cannot lawfully be excluded.",
      },
    ],
  },
  {
    id: "amendments-and-notices",
    number: "18",
    title: "Amendments and notices",
    blocks: [
      {
        kind: "p",
        text: "The Company may amend these Terms to reflect changes in law, technology, services or operations. Material changes shall be communicated through the Platform, website, email or other appropriate channel and shall take effect on the stated date. Where a change requires consent by law, the Company shall obtain that consent. Users are responsible for keeping their contact details current.",
      },
    ],
  },
  {
    id: "dispute-resolution-and-law",
    number: "19",
    title: "Dispute resolution, governing law and jurisdiction",
    blocks: [
      {
        kind: "p",
        text: "The parties shall endeavour to resolve disputes through good-faith communication and the Company's complaint process. This shall not prevent a User from approaching a regulator, consumer protection authority or court, or seeking urgent interim relief where appropriate. These Terms shall be governed by the laws of the Federal Republic of Nigeria. Subject to mandatory rules on jurisdiction, the competent courts in the Federal Capital Territory, Abuja shall have jurisdiction over disputes arising from these Terms.",
      },
    ],
  },
  {
    id: "general",
    number: "20",
    title: "General",
    blocks: [
      {
        kind: "p",
        text: "If any provision of these Terms is held invalid or unenforceable, the remaining provisions shall remain effective to the extent permitted by law. A failure or delay in enforcing a right shall not constitute a waiver. These Terms, together with the Privacy Policy and any applicable supplementary agreement, constitute the agreement governing use of the Platform.",
      },
    ],
  },
];
