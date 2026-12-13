export default function ConnectionsAbout() {
  return (
    <section className="border-b border-line bg-white">
      <div className="wrap-6xl py-[clamp(2.5rem,6vw,4rem)]">
        <header className="max-w-3xl">
          <h2 className="mt-3 font-head text-[clamp(1.75rem,4vw,2.5rem)] leading-tight font-bold text-csa-red">
            About the event
          </h2>
        </header>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-steel">
          Think…speed dating career fair. The Construction Student Association
          invites 40+ companies once a semester to host Construction Connections.
          Students will sign up for 7-minute interviews to speak with employers.
          At the University of Cincinnati engineering students are required to
          complete 5 co-ops, so we as CSA aim to help provide students with the
          best opportunities to connect with employers during this event.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-steel">
          Construction Connections gives students the opportunity to sit down
          1:1 with companies, and companies get the chance to view their
          resumes ahead of time. We believe this gives the most authentic
          interactions.
        </p>
        <p className="mt-6 max-w-3xl text-sm text-steel">
          <a href="#prepare" className="text-csa-red-dark underline">
            Preparation tips
          </a>
          {" · "}
          <a href="#faq" className="text-csa-red-dark underline">
            FAQ
          </a>
        </p>
      </div>
    </section>
  );
}