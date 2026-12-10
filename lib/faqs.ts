import { cityNames, listNames } from "./cities";
import { practiceTypes } from "./practice-types";
import { site } from "./site";

// Each answer leads with a direct, self-contained sentence so search engines and
// AI assistants can quote it without the surrounding page.
export const faqs = [
  {
    q: "What does Mint do?",
    a: "Mint sets up and runs AI agents for medical practices. Each agent, which we call a Desk, takes on a kind of work that a practice has more of than people: answering calls and messages, processing referrals, getting surgery cases ready, and bringing patients back. We also shape your practice's voice so every message connects with your patients, backed by more than 30 years inside medical practices.",
  },
  {
    q: "What is a Desk?",
    a: "A Desk is an AI agent that Mint sets up and runs for one kind of work in your practice. The four we are building are Patient Desk (calls, texts, emails and scheduling), Referral Desk (incoming referrals), Surgery Desk (what each surgical case needs) and Reconnect (outreach to patients who have a reason to return). If something else is falling through the cracks, we can build a Desk around it.",
  },
  {
    q: "Are the Desks available now?",
    a: "Not yet. Patient Desk, Referral Desk, Surgery Desk and Reconnect are all coming soon. We walk practices through how each would work, including a sample surgery case for Surgery Desk and a free patient list snapshot for Reconnect.",
  },
  {
    q: "Do we have to set up the AI ourselves?",
    a: "No. Most practices do not have the time or the tech know-how to set up an AI agent, so we set one up and run it around your providers, facilities and rules. You do not need to learn a new tool.",
  },
  {
    q: "Who stays in charge?",
    a: "Your practice does. Your staff steps in whenever a patient needs a person. In Surgery Desk, your scheduler approves facility postings, device rep requests, reschedules and cancellations before they go out, and your clinicians make clinical decisions. In Reconnect, you approve the messages before they are sent.",
  },
  {
    q: "Does this replace my staff?",
    a: "No. Each of these jobs needs a few hours a day, rarely enough to justify a full-time hire, and the work often sits between everyone's roles. A Desk takes on that work so your team can spend its time on the patients in front of them. Staffing decisions stay with you.",
  },
  {
    q: "What is Spend Check?",
    a: "Spend Check is a review of what your practice pays its vendors. We flag where services overlap, what you pay for and do not use, and where Mint could do the job better, often for less. It is free for the first 7 practices to sign on for any Mint service. After that it is a flat fee, credited toward any Mint service you start within 60 days. No account access is needed.",
  },
  {
    q: "What is Playbook?",
    a: "Playbook is an add-on for practices that want help beyond a single service. We look at how your practice runs, map out a plan and do the work with you. We also look for equipment and services that could add new revenue.",
  },
  {
    q: "What does Mint cost?",
    a: "Pricing depends on the service. Reconnect is a low monthly membership plus a charge for each message sent. Surgery Desk is a monthly fee plus a charge for each case it handles. For the others, book a 20-minute call and we will walk you through it.",
  },
  {
    q: "Where does Reconnect get its patient list, and who sees it?",
    a: "Reconnect builds its list from your EHR, based on the campaign you want to run. Your patient list stays private: it never goes to social media or advertising platforms, and every message goes from your practice to your own patients.",
  },
  {
    q: "Is Mint a management services organization (MSO)?",
    a: "No. Mint is not an MSO and does not take ownership or a stake in your practice. Your team, your patients and your decisions stay with you.",
  },
  {
    q: "How is Mint different from AI software I could buy myself?",
    a: "Software gives you a tool, and your staff has to learn it, set it up and keep it running. Mint sets up the agent around your practice's rules and voice and runs it for you, with a person at Mint managing it.",
  },
  {
    q: "How is Mint different from a practice consultant or a marketing agency?",
    a: "A consultant delivers recommendations and leaves, and an agency brings in new patients. Mint runs the day-to-day work itself, from answering the call to chasing a missing clearance, alongside your team.",
  },
  {
    q: "Where does Mint work?",
    a: `Mint works with independent medical practices in the Phoenix area of ${site.region}: ${listNames(cityNames)}.`,
  },
  {
    q: "Does Mint work with solo practices or groups?",
    a: "Both. For a solo practice, Mint takes work off a doctor who is also the owner and the manager. For a group, Mint helps every provider and location run the same way.",
  },
  {
    q: "Which specialties does Mint work with?",
    a: `Mint works with ${listNames(practiceTypes.filter((t) => t.kind === "specialty").map((t) => t.short.toLowerCase()))} practices, solo and group, insurance-based and cash-pay. Each has its own page. Most of what makes a practice run well is common across specialties, but what goes wrong first is not, so we start from how your kind of practice actually runs.`,
  },
  {
    q: "How do I get started?",
    a: "Book a 20-minute call. Tell us where your team is stretched thin, and you will know what Mint could take off their plate.",
  },
];
