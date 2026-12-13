import { formatEventDateTime } from "@/lib/event-timezone";

function ScheduleLine({
  open,
  close,
}: {
  open: Date | string | null;
  close: Date | string | null;
}) {
  const openD = open ? new Date(open) : null;
  const closeD = close ? new Date(close) : null;

  if (!openD && !closeD) {
    return (
      <p className="mt-1 text-white/80">Registration dates are not scheduled yet.</p>
    );
  }

  if (openD && closeD) {
    return (
      <p className="mt-1 text-white/80">
        Registration is open from{" "}
        <strong className="font-bold text-white">
          <time dateTime={openD.toISOString()}>{formatEventDateTime(openD)}</time>
        </strong>{" "}
        to{" "}
        <strong className="font-bold text-white">
          <time dateTime={closeD.toISOString()}>{formatEventDateTime(closeD)}</time>
        </strong>
        .
      </p>
    );
  }

  if (openD) {
    return (
      <p className="mt-1 text-white/80">
        Registration opens{" "}
        <strong className="font-bold text-white">
          <time dateTime={openD.toISOString()}>{formatEventDateTime(openD)}</time>
        </strong>
        .
      </p>
    );
  }

  return (
    <p className="mt-1 text-white/80">
      Registration closes{" "}
      <strong className="font-bold text-white">
        <time dateTime={closeD!.toISOString()}>{formatEventDateTime(closeD)}</time>
      </strong>
      .
    </p>
  );
}

type Props = {
  studentOpen: boolean;
  employerOpen: boolean;
  studentOpensAt: Date | string | null;
  studentClosesAt: Date | string | null;
  employerOpensAt: Date | string | null;
  employerClosesAt: Date | string | null;
};

export default function RegistrationStatusLines({
  studentOpen,
  employerOpen,
  studentOpensAt,
  studentClosesAt,
  employerOpensAt,
  employerClosesAt,
}: Props) {
  return (
    <div className="mt-4 flex flex-col gap-4">
      <div className="text-left text-sm leading-relaxed text-white/90">
        <p>
          <span className="font-semibold text-white">Students</span>{" "}
          <strong className={studentOpen ? "text-emerald-200" : "text-white/80"}>
            {studentOpen ? "· Open" : "· Closed"}
          </strong>
        </p>
        <ScheduleLine open={studentOpensAt} close={studentClosesAt} />
      </div>
      <div className="text-left text-sm leading-relaxed text-white/90">
        <p>
          <span className="font-semibold text-white">Employers</span>{" "}
          <strong className={employerOpen ? "text-emerald-200" : "text-white/80"}>
            {employerOpen ? "· Open" : "· Closed"}
          </strong>
        </p>
        <ScheduleLine open={employerOpensAt} close={employerClosesAt} />
      </div>
    </div>
  );
}