import { H2 } from "@/app/_components/ui";

const faqItems: { question: string; answer: string }[] = [
  {
    question: "How many employers can I sign up for?",
    answer:
      "Students can book up to seven interview time slots, one per company, with no two meetings at the same clock time. Full rules are shown when you build your schedule after registration.",
  },
  {
    question: "When does student registration open and close?",
    answer:
      "Registration windows are set before the event. Check the dates at the top of this page, or ask CSA if you need help when registration is closed.",
  },
  {
    question: "What should I wear to Construction Connections?",
    answer:
      "Business professional attire is required. Jeans, tennis shoes, and t-shirts are not permitted. See “What to Wear/Bring” above for what to bring.",
  },
  {
    question: "How do employers join the event?",
    answer:
      "Employers create an account, complete company registration, and select a sponsorship tier when signup is open and tables are available. CSA reviews companies after they register.",
  },
];

export default function ConnectionsFaq() {
  return (
    <div id="faq" className="scroll-mt-24">
      <H2>Frequently asked questions</H2>
      <p className="mb-6 max-w-2xl text-steel">
        More answers will be added as we get closer to the event. Contact us at{" "}
        <a
          href="mailto:constructionconnectionsevent@gmail.com"
          className="text-csa-red-dark underline"
        >
          constructionconnectionsevent@gmail.com
        </a>{" "}
        if you don&apos;t see your question here.
      </p>
      <ul className="flex flex-col gap-3">
        {faqItems.map((item) => (
          <li key={item.question}>
            <details className="group rounded-2xl border border-line bg-white">
              <summary className="cursor-pointer list-none px-5 py-4 font-head font-bold text-steel-dark marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-3">
                  {item.question}
                  <span
                    className="text-csa-red transition-transform group-open:rotate-45"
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
    </div>
  );
}