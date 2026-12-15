import Button from "@/app/_components/button";

const closedSignupClass =
  "inline-flex cursor-not-allowed items-center justify-center rounded-full border-2 border-white/35 bg-transparent px-6 py-[0.95rem] font-head text-sm leading-none font-semibold tracking-[0.2em] text-white/80 uppercase";

type Props = {
  role: "student" | "employer";
  signupOpen: boolean;
  signupHref: string;
  loginHref: string;
};

export default function ConnectionsRoleCard({
  role,
  signupOpen,
  signupHref,
  loginHref,
}: Props) {
  const title = role === "student" ? "I’m a student" : "I’m an employer";

  return (
    <div className="rounded-2xl border border-white/25 bg-white/10 p-5 text-white backdrop-blur-md sm:p-6">
      <h2 className="font-head text-[clamp(1.35rem,2.5vw,1.75rem)] leading-tight font-bold tracking-tight text-white">
        {title}
      </h2>
      <div className="mt-5 flex flex-wrap gap-3">
        {signupOpen ? (
          <Button href={signupHref} prefetch={false}>
            Create account
          </Button>
        ) : (
          <span className={closedSignupClass} role="status">
            Registration closed
          </span>
        )}
        <Button href={loginHref} variant="light">
          Log in
        </Button>
      </div>
    </div>
  );
}
