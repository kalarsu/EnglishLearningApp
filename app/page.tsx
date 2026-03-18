import Image from "next/image";

type NavLinkProps = {
  href: string;
  label: string;
};

type ChatLineProps = {
  speaker: string;
  line: string;
  tone: "left" | "right";
};

type ActionButtonProps = {
  label: string;
};

function NavLink({ href, label }: NavLinkProps) {
  return (
    <a
      href={href}
      className="rounded-full px-3 py-2 text-sm text-dafu-muted transition hover:bg-dafu-paper hover:text-dafu-ink"
    >
      {label}
    </a>
  );
}

function SectionShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-[2rem] border border-dafu-line/80 bg-dafu-paper/90 shadow-card backdrop-blur ${className ?? ""}`}>
      {children}
    </section>
  );
}

function ChatLine({ speaker, line, tone }: ChatLineProps) {
  const isRight = tone === "right";

  return (
    <div className={`flex ${isRight ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-[1.4rem] border px-4 py-3 shadow-soft ${
          isRight
            ? "border-dafu-accentSoft bg-[#fff4e7] text-right"
            : "border-dafu-line bg-white/90"
        }`}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-dafu-muted">{speaker}</p>
        <p className="mt-1 text-base text-dafu-ink sm:text-lg">{line}</p>
      </div>
    </div>
  );
}

function ActionButton({ label }: ActionButtonProps) {
  return (
    <button
      type="button"
      className="rounded-full border border-dafu-line bg-white px-4 py-3 text-sm font-medium text-dafu-ink transition duration-200 hover:-translate-y-0.5 hover:border-dafu-accent hover:bg-[#fff6ec] hover:shadow-soft"
    >
      {label}
    </button>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-transparent text-dafu-ink">
      <header className="sticky top-0 z-20 border-b border-dafu-line/70 bg-dafu-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="text-sm font-semibold tracking-[0.04em] text-dafu-ink sm:text-base">
            Learn English with Mochi
          </a>
          <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
            <NavLink href="#top" label="Home" />
            <NavLink href="#about" label="About" />
            <NavLink href="#youtube" label="YouTube" />
          </nav>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <SectionShell className="overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="order-2 text-center lg:order-1 lg:text-left">
              <p className="mb-3 inline-flex rounded-full border border-dafu-line bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.24em] text-dafu-muted">
                Soft English practice for everyday life
              </p>
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-dafu-ink sm:text-5xl lg:text-6xl">
                Learn real English with Mochi
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-dafu-muted sm:text-lg lg:mx-0">
                One funny moment. One real phrase. No pressure.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
                <a
                  href="#dialog"
                  className="inline-flex items-center justify-center rounded-full bg-dafu-accent px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#cb8856] hover:shadow-soft"
                >
                  Watch today&apos;s phrase
                </a>
                <p className="text-sm text-dafu-muted">You don&apos;t need to study. Just watch.</p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative mx-auto flex aspect-[4/5] w-full max-w-md items-center justify-center overflow-hidden rounded-[2rem] border border-dafu-line bg-gradient-to-b from-[#fffaf4] via-[#f8ecdf] to-[#f1ddc7] p-6 shadow-card">
                <div className="absolute left-5 top-5 h-16 w-16 rounded-full bg-white/40 blur-2xl" />
                <div className="absolute bottom-10 right-8 h-24 w-24 rounded-full bg-[#f4cfab]/40 blur-3xl" />
                <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-dafu-accent/40 bg-white/45">
                  <Image
                    src="/images/dafu/dafu.png"
                    alt="Mochi the hamster"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </SectionShell>

        <SectionShell className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12" >
          <div id="dialog" className="mx-auto max-w-4xl text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-dafu-muted">Today&apos;s Dialog</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              A tiny phrase with a real feeling
            </h2>
            <p className="mt-3 text-base leading-7 text-dafu-muted">
              This is the heart of the experience: a short daily moment, a natural phrase, and one clear meaning you can keep.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="mx-auto w-full max-w-xs">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-dafu-line bg-gradient-to-b from-[#fff8ef] via-[#f8e8d8] to-[#eed6bf] p-4 shadow-card">
                <video
                  src="/videos/goingWhere.mp4"
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full rounded-[1.5rem] bg-black/10 object-cover"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-[1.8rem] border border-dafu-line bg-[#fffdf9] p-4 shadow-soft sm:p-6">
                <div className="space-y-4">
                  <ChatLine speaker="Mochi" line="How&apos;s it going?" tone="left" />
                  <ChatLine speaker="Other hamster" line="Pretty good." tone="right" />
                  <ChatLine speaker="Mochi" line="...Going where?" tone="left" />
                </div>
              </div>

              <div className="rounded-[1.6rem] border border-dafu-line bg-[#fff7ef] p-5 shadow-soft">
                <p className="text-xs uppercase tracking-[0.24em] text-dafu-muted">Meaning</p>
                <p className="mt-2 text-lg font-medium text-dafu-ink sm:text-xl">
                  “How&apos;s it going?” = “最近怎麼樣？”
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <ActionButton label="Play" />
                <ActionButton label="Slow" />
                <ActionButton label="Try saying it" />
              </div>
            </div>
          </div>
        </SectionShell>

        <section className="px-4 py-8 sm:px-6 sm:py-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-2xl font-medium leading-10 tracking-[-0.03em] text-dafu-ink sm:text-3xl sm:leading-[3.25rem]">
              You don&apos;t need to understand everything.
              <br />
              Just one sentence at a time.
            </p>
          </div>
        </section>

        <SectionShell className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-dafu-muted">A gentle reminder</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Get one tiny English phrase from Mochi each day
            </h2>
            <p className="mt-3 text-base leading-7 text-dafu-muted">
              A soft little message in your inbox. Nothing overwhelming. Just one useful phrase to keep you company.
            </p>
          </div>

          <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="min-w-0 flex-1 rounded-full border border-dafu-line bg-white px-5 py-3 text-base text-dafu-ink outline-none transition duration-200 placeholder:text-dafu-muted/80 focus:border-dafu-accent focus:ring-4 focus:ring-[#ebc8a840]"
            />
            <button
              type="submit"
              className="rounded-full bg-dafu-ink px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#3f332a] hover:shadow-soft"
            >
              Send me today&apos;s phrase
            </button>
          </form>
        </SectionShell>
      </div>

      <footer id="about" className="border-t border-dafu-line/80 bg-dafu-paper/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-semibold text-dafu-ink">Learn English with Mochi</p>
            <p className="mt-1 text-sm text-dafu-muted">Small phrases. Soft smiles. Real English.</p>
          </div>
          <nav id="youtube" aria-label="Footer navigation" className="flex flex-wrap gap-4 text-sm text-dafu-muted">
            <a href="#about" className="transition hover:text-dafu-ink">About</a>
            <a href="#youtube" className="transition hover:text-dafu-ink">YouTube</a>
            <a href="#xiaohongshu" className="transition hover:text-dafu-ink">Xiaohongshu</a>
            <a href="#privacy" className="transition hover:text-dafu-ink">Privacy</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
