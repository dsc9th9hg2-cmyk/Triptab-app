const features = [
  {
    title: "Track shared trip expenses",
    description:
      "Log meals, rides, stays, and group buys in one clean trip view.",
  },
  {
    title: "See who owes who",
    description:
      "Keep balances clear so everyone can settle up before memories fade.",
  },
  {
    title: "Couple Mode",
    description:
      "Group partners together while still splitting fairly across the trip.",
  },
  {
    title: "Receipt scanning coming soon",
    description:
      "A faster way to capture receipts is already on the itinerary.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-cloud text-ink">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/triptab-hero.png"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,244,237,0.98)_0%,rgba(247,244,237,0.9)_38%,rgba(247,244,237,0.48)_64%,rgba(247,244,237,0.2)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cloud to-transparent" />
        </div>

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="TripTab home">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-black text-white shadow-soft">
              TT
            </span>
            <span className="text-xl font-black tracking-normal">TripTab</span>
          </a>
          <a
            href="#waitlist"
            className="rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-white"
          >
            Join waitlist
          </a>
        </nav>

        <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center px-6 pb-24 pt-10 lg:grid-cols-[1fr_0.76fr] lg:px-8 lg:pb-28">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-full border border-reef/20 bg-white/70 px-4 py-2 text-sm font-bold text-reef shadow-sm backdrop-blur">
              Travel tabs without the spreadsheet spiral
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-normal sm:text-6xl lg:text-7xl">
              Split the trip. Settle the tab.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/72 sm:text-xl">
              TripTab helps groups track shared travel expenses, split costs
              fairly, and settle balances without the post-vacation spreadsheet
              scramble.
            </p>

            <div
              id="waitlist"
              className="mt-10 max-w-2xl rounded-[2rem] border border-white/80 bg-white/82 p-3 shadow-soft backdrop-blur"
            >
              <form action="https://tally.so/r/2EDkYL" className="grid gap-3 sm:grid-cols-[1fr_auto]" aria-label="TripTab waitlist">
                <label className="sr-only" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="min-h-14 rounded-full border border-ink/10 bg-white px-5 text-base font-medium outline-none transition placeholder:text-ink/40 focus:border-reef focus:ring-4 focus:ring-reef/15"
                />
                <button
                  type="button"
                  className="min-h-14 rounded-full bg-ink px-7 text-base font-black text-white transition hover:bg-reef focus:outline-none focus:ring-4 focus:ring-reef/25"
                >
                  Join waitlist
                </button>
              </form>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#pass"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/15 bg-white/70 px-6 text-sm font-black shadow-sm backdrop-blur transition hover:bg-white"
              >
                Founding Trip Pass - $9.99
              </a>
              <p className="text-sm font-semibold text-ink/58">
                Early access details will be shared with waitlist members.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8 lg:pb-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm"
            >
              <div className="mb-5 h-1.5 w-12 rounded-full bg-sun" />
              <h2 className="text-xl font-black leading-tight tracking-normal">
                {feature.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-ink/64">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        <div
          id="pass"
          className="mt-5 flex flex-col justify-between gap-4 rounded-lg border border-reef/15 bg-tide p-6 sm:flex-row sm:items-center"
        >
          <div>
            <h2 className="text-xl font-black tracking-normal">
              Founding Trip Pass - $9.99
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/68">
              Reserve your spot for TripTab launch access and early supporter
              updates. Payment is not collected on this static page.
            </p>
          </div>
          <a
            href="#waitlist"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-reef px-6 text-sm font-black text-white transition hover:bg-ink"
          >
            Join waitlist
          </a>
        </div>
      </section>
    </main>
  );
}
