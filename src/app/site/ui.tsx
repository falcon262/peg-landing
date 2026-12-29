import { useId, useState, type FormEvent, type ReactNode } from "react";
import { DOWNLOADS_PAGE, CONTACT_EMAIL, SIGNUP_URL, APP_STORE_URL } from "../../config";
import { Link } from "../../lib/routing";

/* Shared parts of the Peg site (DESIGN.md). Every page is built from these. */

export const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-20";

type Tone = "ink" | "green" | "yellow" | "white" | "line" | "line-light";
const tones: Record<Tone, string> = {
  ink: "bg-ink text-white hover:bg-black",
  green: "bg-green text-white hover:bg-green-deep",
  yellow: "bg-yellow text-ink hover:bg-yellow-deep",
  white: "bg-white text-green hover:bg-mint",
  line: "border-[1.5px] border-ink/30 text-ink hover:border-ink",
  "line-light": "border-[1.5px] border-white/40 text-white hover:border-white",
};
const btnBase =
  "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 text-[16px] font-bold transition-colors active:translate-y-px";

export function Button({ href, tone = "ink", children }: { href: string; tone?: Tone; children: ReactNode }) {
  const cls = `${btnBase} ${tones[tone]}`;
  if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const cls = "group inline-flex items-center gap-1.5 font-bold underline decoration-2 underline-offset-[6px] decoration-current/25 hover:decoration-current";
  const arrow = <span className="transition-transform group-hover:translate-x-0.5">→</span>;
  return href.startsWith("http") || href.startsWith("#") ? (
    <a href={href} className={cls}>
      {children}
      {arrow}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      {arrow}
    </Link>
  );
}

export function Pill({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={`inline-flex h-8 items-center rounded-full px-3.5 text-[13px] font-semibold ${
        tone === "light" ? "bg-white text-ink" : "bg-white/12 text-white ring-1 ring-white/25"
      }`}
    >
      {children}
    </span>
  );
}

export function Section({ id, tone = "page", children, label }: { id?: string; tone?: "page" | "white" | "cream" | "mint" | "navy" | "ink"; children: ReactNode; label?: string }) {
  const bg = { page: "bg-page", white: "bg-white", cream: "bg-cream", mint: "bg-mint", navy: "bg-navy text-white", ink: "bg-ink text-white" }[tone];
  return (
    <section id={id} aria-label={label} className={`${bg} py-16 md:py-24`}>
      <div className={wrap}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro, light }: { title: ReactNode; intro?: ReactNode; light?: boolean }) {
  return (
    <div className="mb-10 grid gap-4 md:mb-14 lg:grid-cols-12 lg:gap-6">
      <h2 className="text-[30px] font-extrabold leading-[36px] tracking-[-0.025em] md:text-[44px] md:leading-[50px] lg:col-span-6">{title}</h2>
      {intro ? (
        <p className={`text-[17px] leading-7 lg:col-span-5 lg:col-start-8 lg:pt-2 ${light ? "text-white/75" : "text-grey"}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/* a real Peg app screen in a phone frame */
export function Phone({ src, alt, className = "", aspect = "aspect-[402/874]" }: { src: string; alt: string; className?: string; aspect?: string }) {
  return (
    <div className={`w-[230px] shrink-0 rounded-[38px] bg-ink p-[7px] shadow-[0_30px_60px_-28px_rgba(0,0,0,0.55)] ${className}`}>
      <img src={src} alt={alt} loading="lazy" className={`${aspect} w-full rounded-[31px] object-cover object-top`} />
    </div>
  );
}

/* the signature: the rider travels the road and settles at the door */
export function RouteCard({ title = "Your rider is on the way", line = "Follow Peg riders live in the app." }: { title?: string; line?: string }) {
  return (
    <div className="w-[220px] rounded-3xl bg-white p-3 text-ink sm:w-[270px] sm:p-4 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)]" aria-hidden="true">
      <svg viewBox="0 0 240 170" className="h-auto w-full rounded-2xl bg-[#eef0e8]">
        <g stroke="#ffffff" strokeWidth="10" fill="none" strokeLinecap="round">
          <path d="M0 92 H240" />
          <path d="M132 0 V170" />
          <path d="M26 0 V170" />
          <path d="M0 28 H240" />
          <path d="M190 28 V170" />
        </g>
        <path d="M 26 150 L 26 104 Q 26 92 38 92 L 120 92 Q 132 92 132 80 L 132 40 Q 132 28 144 28 L 214 28" stroke="#16276b" strokeOpacity=".18" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path className="peg-trail" pathLength={1} d="M 26 150 L 26 104 Q 26 92 38 92 L 120 92 Q 132 92 132 80 L 132 40 Q 132 28 144 28 L 214 28" stroke="#16276b" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="214" cy="28" r="9" fill="#f2cc44" stroke="#131313" strokeWidth="2.5" />
        <g className="peg-rider">
          <circle r="11" fill="#16276b" />
          <path d="M-5 2 h10 M-2 -4 l3 6 M3 -4 h2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
      </svg>
      <p className="mt-2.5 text-[14px] font-bold sm:mt-3 sm:text-[15px]">{title}</p>
      <p className="text-[12px] text-grey sm:text-[13px]">{line}</p>
    </div>
  );
}

export function Steps({ items, accent = "yellow" }: { items: [string, string][]; accent?: "yellow" | "green" }) {
  const cols = items.length === 5 ? "lg:grid-cols-5" : items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map(([title, text], i) => (
        <li key={title} className="flex flex-col gap-3 rounded-3xl bg-white p-6 ring-1 ring-rule">
          <span className={`grid h-9 w-9 place-items-center rounded-full text-[15px] font-extrabold ${accent === "yellow" ? "bg-yellow text-ink" : "bg-green text-white"}`}>{i + 1}</span>
          <h3 className="text-[20px] font-bold leading-7 tracking-[-0.01em]">{title}</h3>
          <p className="text-[15px] leading-6 text-grey">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Facts({ items, light }: { items: [string, string][]; light?: boolean }) {
  return (
    <ul className={`border-t ${light ? "border-white/15" : "border-rule"}`}>
      {items.map(([a, b]) => (
        <li key={a} className={`grid gap-1 border-b py-3 text-[16px] leading-6 sm:grid-cols-[150px_1fr] sm:gap-4 ${light ? "border-white/15" : "border-rule"}`}>
          <span className={light ? "text-white/70" : "text-grey"}>{a}</span>
          <span className="font-semibold">{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div>
      {items.map(([q, a]) => (
        <details key={q} className="group border-t border-rule last:border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-bold leading-7 md:text-[20px] [&::-webkit-details-marker]:hidden">
            {q}
            <span className="relative h-4 w-4 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true">
              <span className="absolute left-0 top-[7px] h-[2px] w-4 bg-current" />
              <span className="absolute left-[7px] top-0 h-4 w-[2px] bg-current" />
            </span>
          </summary>
          <p className="max-w-[68ch] pb-6 text-[16px] leading-7 text-grey">{a}</p>
        </details>
      ))}
    </div>
  );
}

/* a sign-up form that saves to the Peg sign-ups Google Sheet (SIGNUP_URL); without it, it opens an email instead */
export type SignupField = {
  name: string;
  label: string;
  type?: "text" | "tel" | "email" | "choice";
  options?: string[];
  optional?: boolean;
  hint?: string;
  autoComplete?: string;
  error: string;
  wide?: boolean;
  /* show this field only when another choice field has this value */
  showIf?: [string, string];
};
export function SignupForm({ sheet, fields, subject, button, tone, note, done }: { sheet: "Riders" | "Partners" | "Waitlist"; fields: SignupField[]; subject: string; button: string; tone: "ink" | "green" | "yellow"; note: ReactNode; done: string }) {
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "mail" | "failed">("idle");
  const visible = fields.filter((f) => !f.showIf || choices[f.showIf[0]] === f.showIf[1]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (f: SignupField) => (f.type === "choice" ? choices[f.name] || "" : String(data.get(f.name) || "").trim());
    const next: Record<string, boolean> = {};
    for (const f of visible) {
      const v = value(f);
      if (!v) next[f.name] = !f.optional;
      else if (f.type === "email") next[f.name] = !/\S+@\S+\.\S+/.test(v);
      else if (f.type === "tel") next[f.name] = v.replace(/\D/g, "").length < 9;
    }
    setErrors(next);
    const firstBad = visible.find((f) => next[f.name]);
    if (firstBad) {
      document.getElementById(`f-${firstBad.name}`)?.focus();
      return;
    }
    if (String(data.get("website") || "")) return; // filled in by bots only

    if (!SIGNUP_URL) {
      const body = visible.map((f) => `${f.label}: ${value(f)}`).join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setState("mail");
      return;
    }
    setState("sending");
    const params = new URLSearchParams({ sheet, page: window.location.pathname });
    for (const f of visible) params.set(f.label, value(f));
    try {
      // Apps Script doesn't send CORS headers, so the reply can't be read; a network error is the only failure we can see.
      await fetch(SIGNUP_URL, { method: "POST", mode: "no-cors", body: params });
      setState("done");
      form.reset();
      setChoices({});
    } catch {
      setState("failed");
    }
  };

  if (state === "done") {
    return (
      <div role="status" className="flex flex-col items-start gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-yellow text-[22px] font-extrabold text-ink" aria-hidden="true">✓</span>
        <p className="text-[22px] font-extrabold">Thank you. You're on the list.</p>
        <p className="text-[16px] leading-7 text-grey">{done}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {visible.map((f) => (
        <div key={f.name} className={f.wide || f.type === "choice" ? "sm:col-span-2" : ""}>
          {f.type === "choice" ? (
            <fieldset aria-describedby={errors[f.name] ? `e-${f.name}` : undefined}>
              <legend className="mb-2 block text-[14px] font-semibold">{f.label}</legend>
              <div className="flex flex-wrap gap-2">
                {f.options!.map((o, i) => {
                  const on = choices[f.name] === o;
                  return (
                    <button
                      key={o}
                      id={i === 0 ? `f-${f.name}` : undefined}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setChoices((c) => ({ ...c, [f.name]: o }))}
                      className={`h-11 rounded-full px-4 text-[15px] font-semibold transition-colors ${on ? "bg-ink text-white" : `bg-white text-ink ring-1 hover:ring-ink ${errors[f.name] ? "ring-2 ring-[#b42318]" : "ring-[#d4d4d4]"}`}`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : (
            <>
              <label htmlFor={`f-${f.name}`} className="mb-2 block text-[14px] font-semibold">
                {f.label}
                {f.optional ? <span className="font-normal text-grey"> (optional)</span> : null}
              </label>
              <input
                id={`f-${f.name}`}
                name={f.name}
                type={f.type || "text"}
                inputMode={f.type === "tel" ? "tel" : undefined}
                autoComplete={f.autoComplete}
                aria-invalid={errors[f.name] || undefined}
                aria-describedby={errors[f.name] ? `e-${f.name}` : f.hint ? `h-${f.name}` : undefined}
                className={`h-12 w-full rounded-xl border bg-white px-4 text-[16px] outline-none focus:border-ink focus:ring-2 focus:ring-yellow ${errors[f.name] ? "border-2 border-[#b42318]" : "border-[#d4d4d4]"}`}
              />
            </>
          )}
          {errors[f.name] ? (
            <p id={`e-${f.name}`} className="mt-1.5 text-[14px] text-[#b42318]">
              {f.error}
            </p>
          ) : f.hint ? (
            <p id={`h-${f.name}`} className="mt-1.5 text-[13px] leading-5 text-grey">
              {f.hint}
            </p>
          ) : null}
        </div>
      ))}
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className={`${btnBase} ${tones[tone]} disabled:opacity-60`}>
          {state === "sending" ? "Sending…" : button}
        </button>
      </div>
      <p className="text-[14px] leading-5 text-grey sm:col-span-2" role="status">
        {state === "failed"
          ? `That didn't send. Check your connection and try again, or WhatsApp us on the number below.`
          : state === "mail"
            ? `Your email app should open with the details filled in. If it does not, write to ${CONTACT_EMAIL}.`
            : note}
      </p>
    </form>
  );
}

export function WaitlistBand() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-h" className="bg-yellow py-16 md:py-24">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-12`}>
        <div className="flex flex-col items-start gap-5 lg:col-span-5">
          <Pill>On iPhone and Android</Pill>
          <h2 id="waitlist-h" className="text-[34px] font-extrabold leading-[40px] tracking-[-0.03em] md:text-[52px] md:leading-[56px]">
            Your next laundry day? Peg it!
          </h2>
          <p className="text-[18px] leading-7">
            Peg Laundry is on the App Store, and Android phones can download it from this site. Waiting for Google Play? Join the list and we email you when it is there.
          </p>
          <div className="flex flex-wrap gap-3">
            <StoreActions />
          </div>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-[0_30px_60px_-34px_rgba(0,0,0,0.4)] md:p-8 lg:col-span-6 lg:col-start-7">
          <SignupForm
            sheet="Waitlist"
            subject="Peg waitlist"
            button="Join the list"
            tone="ink"
            note={<>We write once, when Peg is on Google Play. See our <Link href="/privacy" className="underline">privacy policy</Link>.</>}
            done="We'll email you when Peg is on Google Play."
            fields={[
              { name: "name", label: "Name", autoComplete: "name", error: "Write your name." },
              { name: "neighbourhood", label: "Neighbourhood", autoComplete: "address-level3", error: "Write the part of Accra you live in." },
              { name: "email", label: "Email", type: "email", autoComplete: "email", error: "Write an email address, like name@example.com.", wide: true },
              { name: "phone", label: "Your phone", type: "choice", options: ["Android", "iPhone"], error: "Choose your phone." },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* the band at the top of every page: yellow for customers, green for partners */
/* the App Store icon (blue tile, white "A"), sized for a button */
export function AppStoreIcon({ className = "h-6 w-6" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1ac4fa" />
          <stop offset="1" stopColor="#1e72f2" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="5.4" fill={`url(#${id})`} />
      <path d="M7.7 17.6 L13.5 6.8 M16.3 17.6 L10.5 6.8 M6.1 14.5 H17.9" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* Peg's own little robot, for the Android buttons (until the apps are on Google Play): a rounded-square head with one
   antenna, side bolts and a smile, in Peg yellow with an ink outline so it shows on ink, green, yellow and white.
   It is not Google's Android robot. */
export function RobotIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true" stroke="#131313" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 6.4V4" fill="none" />
      <circle cx="12" cy="2.9" r="1.45" fill="#f2cc44" />
      <rect x="2.4" y="11" width="2.6" height="5" rx="1.1" fill="#f2cc44" />
      <rect x="19" y="11" width="2.6" height="5" rx="1.1" fill="#f2cc44" />
      <rect x="4.6" y="6.4" width="14.8" height="14.4" rx="4.6" fill="#f2cc44" />
      <circle cx="9.3" cy="12.4" r="1.45" fill="#131313" stroke="none" />
      <circle cx="14.7" cy="12.4" r="1.45" fill="#131313" stroke="none" />
      <path d="M9.4 16.3q2.6 1.9 5.2 0" fill="none" />
    </svg>
  );
}

/* the customer buttons: the App Store, and the downloads page for Android (until the app is on Google Play) */
export function StoreActions() {
  return (
    <>
      <Button href={APP_STORE_URL}>
        <AppStoreIcon />
        Get it on the App Store
      </Button>
      <Button href={DOWNLOADS_PAGE} tone="line">
        <RobotIcon />
        Get it for Android
      </Button>
    </>
  );
}
export const STORE_NOTE = "Free on iPhone and Android.";

/* A hero photo: two JPEGs, `${src}-1800.jpg` and `${src}-900.jpg`. On a wide screen it fills the right of the band and
   fades into the band's colour; on a phone it is a band behind the visual, under the words. position is a CSS
   object-position for each, so the photo's subject shows beside the phones; align "start" moves the visual to the left
   of its column on a wide screen, to leave the right of the photo clear. */
export type HeroPhoto = { src: string; position?: string; phonePosition?: string; align?: "start" };

export function Hero({ tone = "yellow", pill, title, lead, actions, note, visual, photo }: { tone?: "yellow" | "green" | "ink"; pill: string; title: ReactNode; lead: ReactNode; actions: ReactNode; note?: ReactNode; visual: ReactNode; photo?: HeroPhoto }) {
  const dark = tone !== "yellow";
  const bg = { yellow: "bg-yellow text-ink", green: "bg-green text-white", ink: "bg-ink text-white" }[tone];
  const fade = { yellow: "from-yellow to-yellow/0", green: "from-green to-green/0", ink: "from-ink to-ink/0" }[tone];
  return (
    <section className={`${bg} relative overflow-hidden`}>
      {photo ? (
        <div className="absolute inset-y-0 right-0 hidden w-[60%] lg:block" aria-hidden="true">
          <img src={`${photo.src}-1800.jpg`} alt="" className="h-full w-full object-cover" style={{ objectPosition: photo.position ?? "75% 50%" }} />
          <div className={`absolute inset-y-0 left-0 w-[45%] bg-gradient-to-r ${fade}`} />
        </div>
      ) : null}
      <div className={`${wrap} relative grid items-center lg:grid-cols-12 lg:gap-6 ${photo ? "gap-10 pt-14 md:pt-20 lg:min-h-[700px] lg:py-20" : "gap-12 py-14 md:py-20"}`}>
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <Pill tone={dark ? "dark" : "light"}>{pill}</Pill>
          <h1 className="text-[44px] font-extrabold leading-[48px] tracking-[-0.035em] md:text-[76px] md:leading-[80px]">{title}</h1>
          <p className={`max-w-[34ch] text-[18px] leading-7 md:text-[20px] md:leading-[31px] ${dark ? "text-white/85" : ""}`}>{lead}</p>
          <div className="flex flex-wrap gap-3">{actions}</div>
          {note ? <p className={`max-w-[56ch] text-[14px] leading-5 ${dark ? "text-white/75" : "text-ink/70"}`}>{note}</p> : null}
        </div>
        {photo ? (
          <div className={`relative -mx-5 flex justify-center px-5 pt-12 md:-mx-10 md:pt-16 lg:col-span-6 lg:mx-0 lg:px-0 lg:pt-0 ${photo.align === "start" ? "lg:justify-start" : ""}`}>
            <img
              src={`${photo.src}-900.jpg`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover lg:hidden"
              style={{ objectPosition: photo.phonePosition ?? photo.position ?? "75% 50%" }}
            />
            <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b lg:hidden ${fade}`} aria-hidden="true" />
            <div className="relative">{visual}</div>
          </div>
        ) : (
          <div className="relative flex justify-center lg:col-span-6">{visual}</div>
        )}
      </div>
    </section>
  );
}

/* the band at the top of a content page (FAQ, legal, contact): the same yellow, no picture */
export function PageHeader({ pill, title, lead, tone = "yellow" }: { pill: string; title: ReactNode; lead?: ReactNode; tone?: "yellow" | "green" }) {
  return (
    <section className={tone === "green" ? "bg-green text-white" : "bg-yellow text-ink"}>
      <div className={`${wrap} flex flex-col items-start gap-5 py-14 md:py-20`}>
        <Pill tone={tone === "green" ? "dark" : "light"}>{pill}</Pill>
        <h1 className="max-w-[18ch] text-[40px] font-extrabold leading-[44px] tracking-[-0.035em] md:text-[64px] md:leading-[68px]">{title}</h1>
        {lead ? <p className="max-w-[52ch] text-[18px] leading-7 md:text-[20px] md:leading-[31px]">{lead}</p> : null}
      </div>
    </section>
  );
}

export function LegalArticle({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated?: string; children: ReactNode }) {
  return (
    <>
      <PageHeader pill={eyebrow} title={title} lead={updated} />
      <article className={`${wrap} py-14 md:py-20`}>
        <div className="max-w-[720px]">{children}</div>
      </article>
    </>
  );
}

/* a phone (or two) on a soft panel: the visual of a feature split */
export function PhonePanel({ tone = "cream", children }: { tone?: "cream" | "mint" | "white"; children: ReactNode }) {
  const bg = { cream: "bg-cream", mint: "bg-mint", white: "bg-white ring-1 ring-rule" }[tone];
  return <div className={`flex items-end justify-center gap-5 overflow-hidden rounded-3xl px-6 pt-10 ${bg} [&>div]:mb-[-48px]`}>{children}</div>;
}

export function Split({ flip, visual, children }: { flip?: boolean; visual: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
      <div className={`flex flex-col gap-5 lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>{children}</div>
      <div className={`lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>{visual}</div>
    </div>
  );
}

export function H2({ children, id }: { children: ReactNode; id?: string }) {
  return <h2 id={id} className="text-[30px] font-extrabold leading-[36px] tracking-[-0.025em] md:text-[44px] md:leading-[50px]">{children}</h2>;
}
