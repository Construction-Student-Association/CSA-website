import type { Metadata } from "next";
import PageHero from "@/app/_components/page-hero";
import { Card, H2, H3, Section, cardGrid } from "@/app/_components/ui";

export const metadata: Metadata = { title: "Committees" };

export default function Committees() {
  return (
    <>
      <PageHero title="Committees" />
      <Section>
        <H2>CSA sub-groups</H2>
        <div className={cardGrid}>
          <Card>
            <H3>SWIC</H3>
            <p className="mb-4">Student Women in Construction, supporting young women through college and beyond.</p>
          </Card>
        </div>
      </Section>
    </>
  );
}
