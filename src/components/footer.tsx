import { cacheLife } from "next/cache";
import Link from "next/link";
import { site } from "@/data/site";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const heading = "mb-[0.5em] font-head text-[1.15rem] leading-[1.1] font-bold tracking-[0.06em] text-white uppercase";
const link = "text-white underline focus-visible:outline-white";

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-12 pb-8 text-white/82">
      <div className="grid wrap-6xl grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-x-8 gap-y-6">
        <div>
          <h3 className={heading}>Office</h3>
          <p className="mb-4">
            {site.office[0]}
            <br />
            {site.office[1]}
          </p>
        </div>
        <div>
          <h3 className={heading}>Meeting Times</h3>
          <p className="mb-4">{site.meetingTimes}</p>
        </div>
        <div>
          <h3 className={heading}>Email Us</h3>
          <p className="mb-4">
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          </p>
          <p className="mb-4">
            <Link href="/contact" className={link}>
              Contact page
            </Link>
          </p>
        </div>
      </div>
      <p className="mt-8 mb-4 wrap-6xl border-t border-white/14 pt-5 text-[0.85rem] text-white/60">
        © <CurrentYear /> {site.org}
      </p>
    </footer>
  );
}
