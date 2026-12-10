/** The services Mint runs for a practice. Shown on the home page; two have their own page. */
export type Desk = {
  name: string;
  slug?: "surgery-desk" | "reconnect";
  tagline: string;
  summary: string;
  /** The small mint leaf shown beside the name. */
  leaf: string;
};

export const desks: Desk[] = [
  {
    name: "Patient Desk",
    tagline: "Every call answered.",
    summary:
      "Calls, texts, emails and scheduling, handled in your practice's voice. Your staff steps in when a patient needs a person.",
    leaf: "/option-b/side-patient.webp",
  },
  {
    name: "Referral Desk",
    tagline: "Every referral, processed the same day.",
    summary:
      "Referral Desk reads each incoming referral, enters it in your EHR, checks insurance and texts the patient, all on the day it arrives. Returning patients get scheduled. New patients are flagged for a call from your team.",
    leaf: "/option-b/side-referral.webp",
  },
  {
    name: "Surgery Desk",
    slug: "surgery-desk",
    tagline: "Every case, ready.",
    summary:
      "Surgery Desk tracks what each case needs, chases missing items and keeps patients informed. Your scheduler stays in charge.",
    leaf: "/option-b/side-surgery.webp",
  },
  {
    name: "Reconnect",
    slug: "reconnect",
    tagline: "Your patients, back in reach.",
    summary:
      "Help patients get back on your schedule. We work from your patient records to identify who has a reason to return, then manage email and text outreach in your practice's voice. We can also keep your referring doctors up to date on what you offer.",
    leaf: "/option-b/side-reconnect.webp",
  },
];

export type ServicePageContent = {
  slug: "surgery-desk" | "reconnect" | "spend-check";
  name: string;
  tagline: string;
  title: string;
  /** Meta description, under 160 characters. */
  description: string;
  leaf: string;
  /** Replaces the "Coming soon" badge beside the name. */
  badge?: string;
  opener: string;
  intro: string;
  /** Shown beside the opening copy on pages that lead with a booking button. */
  heroCta?: { label: string };
  howNote?: string;
  steps: { title: string; body: string }[];
  afterSteps?: string;
  callout: { title: string; body: string; lead?: string };
  /** Put the callout after the list sections instead of before them. */
  calloutLast?: boolean;
  closingNote?: string;
  campaigns?: { title: string; items: { title: string; body: string }[]; note?: string };
  /** A short run of pills, such as the kinds of vendor a review covers. */
  chips?: { title: string; items: string[] };
  addons?: { label: string; title: string; body: string }[];
  pricing?: { title: string; body: string; cta: string };
  /** `label` turns the closing call to action into a lime offer panel. */
  cta: { title: string; body: string; button: string; small?: string; label?: string };
};

export const servicePages: ServicePageContent[] = [
  {
    slug: "surgery-desk",
    name: "Surgery Desk",
    tagline: "Every case, ready.",
    title: "Every case tracked. Every gap chased.",
    description:
      "Surgery Desk, coming soon from Mint: an AI agent that tracks what each surgical case needs, chases missing items and keeps patients informed.",
    leaf: "/option-b/leaf-surgery.webp",
    opener:
      "A clearance letter that never came back. A prior authorization still pending the week of surgery. A patient who isn't sure what time to arrive.",
    intro:
      "Your scheduler keeps it all straight across faxes, calls and emails. Surgery Desk takes on the chasing. Most practices don't have the time or tech know-how to set up an AI agent themselves, so we set one up and run it around your surgeons, facilities and rules.",
    heroCta: { label: "Book a walkthrough" },
    steps: [
      {
        title: "A checklist for every case.",
        body: "We set up Surgery Desk around your surgeons, facilities and case requirements. When a case is added, Surgery Desk tracks what's due and when, from authorization and clearances to facility confirmation. If the surgery date moves, it rechecks which clearances or labs need to be updated.",
      },
      {
        title: "Follow-up on what's missing.",
        body: "Surgery Desk sends requests and follows up when a reply is overdue. If something needs a phone call, it assigns a task to your scheduler.",
      },
      {
        title: "Patients stay informed, before and after.",
        body: "Patients get their pre-op instructions and arrival details by text, email or both, and confirm they received them. On surgery day, they get a reminder at a time they choose, so they have enough time to get ready and get there. After surgery, they get their post-op instructions, and their post-op visit is booked on your schedule.",
      },
    ],
    afterSteps:
      "It also tracks the details that are easy to miss: a facility's patient limits, medication-hold sign-off from your clinicians, interpreters and the work or FMLA forms patients ask for.",
    callout: {
      title: "Your scheduler stays in charge. Surgery Desk does the chasing.",
      body: "Your scheduler approves facility postings, device rep requests, reschedules and cancellations before they go out. Your clinicians make clinical decisions.",
    },
    closingNote: "Ask us how Surgery Desk would fit with your EHR.",
    cta: {
      title: "Walk through a sample surgery.",
      body: "Surgery Desk is in development. We'll walk through a sample case with you, from the first checklist to surgery day, and show where it could take work off your scheduler's plate.",
      small: "Pricing is a monthly fee plus a charge for each case Surgery Desk handles.",
      button: "Book a walkthrough",
    },
  },
  {
    slug: "reconnect",
    name: "Reconnect",
    tagline: "Your patients, back in reach.",
    title: "See what's sitting in your patient list.",
    description:
      "Reconnect, coming soon from Mint: we find patients in your records who have a reason to return and run the email and text outreach, in your practice's voice.",
    leaf: "/option-b/leaf-reconnect.webp",
    opener:
      "A first visit that never happened. A follow-up that never got rebooked. A problem that came back, and a call that never came.",
    intro:
      "Your team is busy with the patients in front of them. Pulling the right list from your EHR, setting up campaigns and keeping email and text in sync is a project nobody has time for. Reconnect takes it on, helping patients return for care and bringing missed revenue back into your practice.",
    howNote: "Ask us how Reconnect would work with your EHR.",
    steps: [
      {
        title: "Find the right patients.",
        body: "We build a list from your EHR based on the campaign you want to run, then review contact details and communication preferences.",
      },
      {
        title: "Give them a reason to respond.",
        body: "We shape your practice's voice, write the messages and manage the email and text outreach you approve. Patients get a clear next step, whether that's rescheduling a missed visit or calling to learn about a service.",
      },
      {
        title: "See who came back.",
        body: "We report on outreach and bookings, plus completed visits when that information is available.",
      },
    ],
    callout: {
      title: "You approve the messages. We handle the rest.",
      lead: "Your patient list stays private.",
      body: "It never goes to social media or advertising platforms. Every message goes from your practice to your own patients.",
    },
    campaigns: {
      title: "Campaigns we run for you",
      items: [
        {
          title: "Missed first visits.",
          body: "Give people who booked and never came in an easy way to reschedule.",
        },
        {
          title: "Follow-ups that fell off the calendar.",
          body: "Reach patients who canceled or missed a visit and haven't rebooked.",
        },
        {
          title: "Services patients may not know about.",
          body: "Share a practice-approved update on new or lesser-known services with the patients they apply to.",
        },
        {
          title: "Patients you haven't seen lately.",
          body: "Reach patients who haven't visited within a selected timeframe with a relevant reason to return.",
        },
      ],
    },
    addons: [
      {
        label: "Optional add-on",
        title: "Social Campaign Support",
        body: "When your campaign covers something worth sharing more widely, we turn it into a post for your practice's social pages. That could be an introduction to a new service, a seasonal tip, or a short explanation of what to expect at a visit. We write the caption, create a branded graphic and schedule the post to complement your patient outreach.",
      },
      {
        label: "Add-on or on its own",
        title: "Reconnect for referring doctors",
        body: "The practices that send you patients need to hear from you too. We keep your referring doctors up to date on what you offer, from new services to how to send a referral, with outreach in your practice's voice. Run it alongside your patient campaigns or as its own program.",
      },
    ],
    pricing: {
      title: "Pricing that fits your practice",
      body: "A low monthly membership, plus a charge per message sent. Pay only for what you send.",
      cta: "Ask us about pricing",
    },
    cta: {
      title: "Which patients would you like to reconnect with?",
      body: "Start with a free patient list snapshot. We'll show you how many patients fall into each campaign before you commit to anything.",
      button: "Request a free snapshot",
    },
  },
  {
    slug: "spend-check",
    name: "Spend Check",
    badge: "Founding practice offer",
    tagline: "See what you're paying for twice.",
    title: "Find the bills that do the same job.",
    description:
      "Spend Check, Mint's founding practice offer: a review of what your practice pays its vendors, to find overlapping services and show what to keep, drop or do better.",
    leaf: "/leaves/leaf-1.webp",
    opener:
      "An on-hold message service your phone system already includes. A reminder tool alongside your EHR's built-in texting. A software seat for someone who left two years ago.",
    intro:
      "Vendors get added one at a time, as your practice grows. Nobody has time to line them all up and see what overlaps. Spend Check does it for you, then shows you what to keep, what to drop and what could work better.",
    howNote: "No account access needed.",
    steps: [
      {
        title: "Send us what you pay.",
        body: "Pull 12 months of expenses by vendor from your accounting software, or send your last 3 months of vendor bills. A short form covers anything you pay once a year.",
      },
      {
        title: "Tell us what each vendor does.",
        body: "We have a short call with whoever manages your vendors. If we need to see what a plan includes, you share a screenshot or walk us through it.",
      },
      {
        title: "See what we found.",
        body: "We walk you through every finding: where services overlap, what you pay for and don't use and what you could change.",
      },
    ],
    campaigns: {
      title: "What you get",
      items: [
        {
          title: "A summary of what we found.",
          body: "Each overlapping or unused service, its current cost and your options, with estimated savings where we can calculate them.",
        },
        {
          title: "Your vendor list.",
          body: "Every vendor we reviewed, what it does, what it costs and, where available, when it renews.",
        },
      ],
      note: "No overlap? You'll still know where your money goes and when each contract renews.",
    },
    chips: {
      title: "What we review",
      items: [
        "Phone service and on-hold messaging",
        "Answering services",
        "Appointment reminders and texting",
        "Reviews and reputation",
        "Marketing, website and email tools",
        "EHR add-ons",
        "IT and software",
        "Other recurring services",
      ],
    },
    callout: {
      title: "You decide what changes.",
      body: "Some fixes you can make yourself, like turning on a feature you already pay for. Where Mint could do the job better, often for less, we'll show you how. Nothing changes until you say so.",
    },
    calloutLast: true,
    cta: {
      label: "Founding practice offer",
      title: "What are you paying for twice?",
      body: "The first 7 practices to sign on for any Mint service get Spend Check free. After that, Spend Check is a flat fee, credited toward any Mint service you start within 60 days.",
      button: "Ask about a founding spot",
    },
  },
];

export const team = [
  { name: "Reisha Zang", role: "Practice operations and patient outreach" },
  { name: "Josh Kay", role: "AI agents and practice technology" },
  { name: "Colton Rahav", role: "Partnerships and practice growth" },
];
