import { Card, Checklist, H3, twoColumns } from "@/app/_components/ui";

const beforeConnections = [
  "Review our list of companies in attendance.",
  "Research employers that interest you and write down 3–5 notes about them.",
  "Sign up for your desired companies.",
  <>
    Prepare your &ldquo;elevator pitch&rdquo; (e.g., name, year, major, why you
    want to speak with the employer).
  </>,
  "Have someone review your resume (CEAS Tribunal hosts Resume Review Days to assist you).",
  "Have 3–5 questions prepared to ask each employer. Make them company specific.",
  "Practice common interview questions by speaking out loud.",
];

const whatToWear = [
  "Business professional attire is required. No student wearing jeans, tennis shoes, or t-shirts will be permitted.",
  "Bring a folder or portfolio with fifteen copies of your resume, with a note pad and pen.",
  "There will be a reserved area to keep your coats/bags.",
];

export default function ConnectionsPrepare() {
  return (
    <div
      id="prepare"
      className="scroll-mt-24 rounded-2xl border border-dashed border-line bg-mist/30 p-6 md:p-10"
    >
      <p className="font-head text-xs font-bold tracking-[0.12em] text-csa-red uppercase">
        How to prepare
      </p>
      <h2 className="mt-2 font-head text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-bold text-steel-dark">
        Set yourself up for success
      </h2>
      <p className="mt-3 max-w-3xl text-steel">
        Use these steps to get ready for Construction Connections.
      </p>

      <div className={`mt-8 ${twoColumns}`}>
        <Card>
          <H3>Before Connections</H3>
          <Checklist items={beforeConnections} />
        </Card>
        <Card>
          <H3>What to Wear/Bring</H3>
          <Checklist items={whatToWear} />
        </Card>
      </div>
    </div>
  );
}