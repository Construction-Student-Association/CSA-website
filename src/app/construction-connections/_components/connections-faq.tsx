import type { ReactNode } from "react";

import { H2, H3, twoColumns } from "@/app/_components/ui";

type FaqItem = { question: string; answer: ReactNode };

const employerFaq: FaqItem[] = [
  {
    question: "When do registrations open?",
    answer: (
      <>
        Registration for our Fall event typically opens in early July, while
        registration for our Spring event opens in early December. Keep an eye
        on our website for registration announcements and event updates. Email{" "}
        <a
          href="mailto:constructionconnectionsevent@gmail.com"
          className="text-csa-red-dark underline"
        >
          constructionconnectionsevent@gmail.com
        </a>{" "}
        to receive email updates.
      </>
    ),
  },
  {
    question: "How and when will we receive student resumes?",
    answer:
      "Student resumes will be distributed during the week of the event. While we would love to provide them earlier, many students register in the days leading up to the event. We wait until registration closes to ensure employers receive the most complete and up-to-date collection of student resumes. Login to your portal to access all resumes before the event.",
  },
  {
    question: "How do I submit payment?",
    answer:
      "We no longer accept payments by check. All registrations and payments must be completed directly through our website. You will be prompted to complete your payment during registration. Your table will be reserved for 15 minutes while you are registering, just like a typical ticketing website.",
  },
  {
    question: "If registration is full, is there still a way to attend?",
    answer:
      "Yes! If a registered company is unable to attend, its spot may become available to another company. Companies interested in attending after registration closes can join our waitlist by submitting their contact information. If a spot becomes available, our team will reach out directly with instructions for completing registration.",
  },
  {
    question: "How do I access my table registration and student resumes?",
    answer:
      "Our new website makes managing your registration easier than ever! Simply log in to your account to view the students registered for your company. You can also download all registered students' resumes with just one click.",
  },
  {
    question: "What is included with my company registration?",
    answer:
      "Details regarding company registration, including what is included with each registration, can be found on our Construction Connections page.",
  },
  {
    question: "Can my company request additional tables or representatives?",
    answer:
      "To have 2 tables at the event you must sign up as a Platinum Sponsor. We suggest limiting company representatives for 2 per table. We find that this works best for the event and interviews.",
  },
];

const studentFaq: FaqItem[] = [
  {
    question: "What companies will be attending?",
    answer:
      "Construction Connections features a variety of employers, including many local general and subcontractors who regularly participate in our event, along with a rotating selection of companies from across the construction industry. We encourage all students to explore the participating companies when the list is released at the beginning of each semester. You may discover an opportunity with a company you haven't heard of before!",
  },
  {
    question: "What should I talk about with companies as a freshman?",
    answer:
      "Just be yourself and start a conversation! Companies understand that freshmen are still exploring the construction industry and may not have much experience yet. Don't feel intimidated. These companies are attending because they want to meet students like YOU! Show your interest, ask questions, and be open to learning about the opportunities available.",
  },
  {
    question: "How is Construction Connections different than the Career Fair?",
    answer:
      "Construction Connections offers a personal networking experience for both students and employers. With dedicated, scheduled time slots, you'll have the opportunity to connect directly with company representatives and is sometimes less overwhelming than the career fair. Our event also takes place before the university career fair, giving you an opportunity to get ahead of the crowd and introduce yourself to companies early!",
  },
  {
    question: "What should I wear?",
    answer: (
      <>
        <p>
          Students are expected to wear business professional attire. Treat this
          event like a professional job interview, as first impressions matter!
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>
            <strong>Men:</strong> Suit jacket, button-up shirt, dress slacks,
            and dress shoes.
          </li>
          <li>
            <strong>Women:</strong> Pantsuit or blazer, professional blouse or
            button-up shirt, and closed-toe dress shoes.
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "Who should I talk to at the event?",
    answer:
      "Everyone! Students can officially register for up to seven scheduled time slots, but that doesn't mean you are limited to meeting only seven companies. Take advantage of our jump-in line to visit additional company tables. Our team will help direct you to companies with available time.",
  },
  {
    question: "Can I attend if I didn't register for a time slot?",
    answer:
      "Absolutely! All students are encouraged to attend, even if they weren't able to secure a scheduled time slot. Bring several copies of your updated resume and join our jump-in line. Our team will help direct you to companies with available openings.",
  },
  {
    question: "What if I don't have a resume yet?",
    answer:
      "That's okay! There are several resources on campus that can help you develop a professional resume. Additionally, if you attend one of our Construction Student Association (CSA) General Body Meetings, feel free to reach out to an officer. We'd be more than happy to help you get started!",
  },
  {
    question: "Can students from other majors or universities attend?",
    answer:
      "Absolutely! Students from all majors are welcome to attend Construction Connections. However, please keep in mind that many participating companies are primarily looking for students pursuing construction-related degrees and careers.",
  },
  {
    question: "Where is the event located, and where should I park?",
    answer:
      "Event location, parking information, and any additional arrival instructions will be provided to registered students in an email leading up to the event. Be sure to keep an eye on your inbox for these important details.",
  },
];

function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.question}>
          <details className="group rounded-2xl border border-line bg-white">
            <summary className="cursor-pointer list-none px-5 py-4 font-head font-bold text-steel-dark marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-3">
                {item.question}
                <span
                  className="shrink-0 text-csa-red transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </span>
            </summary>
            <div className="border-t border-line px-5 py-4 text-sm leading-relaxed text-steel">
              {item.answer}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

export default function ConnectionsFaq() {
  return (
    <div id="faq" className="scroll-mt-24">
      <H2>Frequently Asked Questions</H2>
      <p className="mb-8 max-w-2xl text-steel">
        Contact us at{" "}
        <a
          href="mailto:constructionconnectionsevent@gmail.com"
          className="text-csa-red-dark underline"
        >
          constructionconnectionsevent@gmail.com
        </a>{" "}
        for additional questions.
      </p>

      <div className={twoColumns}>
        <div>
          <H3>For Students</H3>
          <FaqList items={studentFaq} />
        </div>
        <div>
          <H3>For Employers</H3>
          <FaqList items={employerFaq} />
        </div>
      </div>
    </div>
  );
}