import { Header } from "@/components/Header"
import { ComplianceBar } from "@/components/ComplianceBar"
import { Footer } from "@/components/Footer"
import { Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export const metadata = {
  title: `Responsible Gambling — ${siteConfig.name}`,
  description: "Resources, helplines and tools to help you stay in control of your gambling.",
}

export default function ResponsibleGamblingPage() {
  return (
    <>
      <Header />
      <ComplianceBar />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <div className="editorial-label mb-2">Player Safety</div>
        <h1 className="font-serif text-4xl md:text-5xl font-black mb-6 leading-tight">
          Responsible Gambling
        </h1>

        <p className="text-lg text-white/70 leading-relaxed mb-10">
          Gambling should be fun. When it stops being fun — or starts costing more than you can afford —
          it&apos;s time to step back. The resources below are free, confidential and available around the
          clock.
        </p>

        <div className="border border-[#dc2626]/30 bg-[#dc2626]/5 p-6 mb-10">
          <div className="flex items-start gap-4">
            <Phone className="h-8 w-8 text-[#dc2626] shrink-0 mt-1" />
            <div>
              <div className="editorial-label mb-1">24/7 Confidential Helpline</div>
              <h2 className="font-serif text-3xl font-black mb-2">GamCare — 0808 8020 133</h2>
              <p className="text-sm text-white/70">
                Free, confidential support for anyone affected by gambling-related harm. Calls do not
                appear on itemised bills.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-bold mb-3">Self-Exclusion via GAMSTOP</h2>
            <p className="text-white/75 leading-relaxed mb-3">
              GAMSTOP is the free national self-exclusion scheme that lets you block yourself from every
              UKGC-licensed online operator with a single registration. You can choose six months, one
              year or five years.
            </p>
            <a
              href="https://www.gamstop.co.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-sm bg-[#dc2626] px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#b91c1c] transition"
            >
              Visit GAMSTOP →
            </a>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-3">Deposit Limits & Reality Checks</h2>
            <p className="text-white/75 leading-relaxed">
              Every UKGC operator is required to offer daily, weekly and monthly deposit limits that take
              effect immediately. Reality checks display in-session reminders showing time spent and net
              spend — set them at 30 or 60 minutes when you start a session.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-3">Other UK Resources</h2>
            <ul className="space-y-2 text-white/75">
              <li>
                <a href="https://www.begambleaware.org/" target="_blank" rel="noopener noreferrer" className="text-[#fca5a5] hover:underline">BeGambleAware</a>
                {" — "}independent charity providing information, advice and treatment.
              </li>
              <li>
                <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener noreferrer" className="text-[#fca5a5] hover:underline">Gambling Therapy</a>
                {" — "}free online support service for problem gamblers and their loved ones.
              </li>
              <li>
                <a href="https://www.gamblersanonymous.org.uk/" target="_blank" rel="noopener noreferrer" className="text-[#fca5a5] hover:underline">Gamblers Anonymous UK</a>
                {" — "}fellowship support meetings across the United Kingdom.
              </li>
              <li>
                <a href="https://www.gamblingcommission.gov.uk/" target="_blank" rel="noopener noreferrer" className="text-[#fca5a5] hover:underline">UK Gambling Commission</a>
                {" — "}the regulator. Use them to check operator licences and file complaints.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-3">Recognise the Warning Signs</h2>
            <ul className="space-y-2 text-white/75 list-disc list-inside">
              <li>Spending more than you intended, or chasing losses with bigger bets.</li>
              <li>Hiding the extent of your gambling from family or partners.</li>
              <li>Borrowing money or selling possessions to gamble.</li>
              <li>Feeling restless or irritable when you can&apos;t play.</li>
              <li>Gambling to escape stress, sadness or boredom.</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
