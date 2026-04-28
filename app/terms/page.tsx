import { Header } from "@/components/Header"
import { ComplianceBar } from "@/components/ComplianceBar"
import { Footer } from "@/components/Footer"
import { siteConfig } from "@/lib/site"

export const metadata = {
  title: `Terms of Use — ${siteConfig.name}`,
  description: `Terms governing your use of ${siteConfig.name}.`,
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <ComplianceBar />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <div className="editorial-label mb-2">Legal</div>
        <h1 className="font-serif text-4xl md:text-5xl font-black mb-8 leading-tight">Terms of Use</h1>

        <div className="space-y-6 text-white/75 leading-relaxed">
          <p>Last updated: 27 April 2026</p>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">1. Editorial purpose</h2>
            <p>
              {siteConfig.name} provides editorial reviews and rankings of UK Gambling Commission-licensed online
              casinos. Information is provided for general guidance only and should not be relied upon as
              financial or legal advice.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">2. Eligibility</h2>
            <p>
              You must be 18 years of age or older to use this site. By using {siteConfig.domain} you confirm
              you are of legal gambling age in the United Kingdom.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">3. Bonus terms</h2>
            <p>
              All welcome bonuses and promotions referenced on this site are subject to the operator&apos;s
              own terms and conditions, including wagering requirements, time limits, max-bet rules and
              eligible game restrictions. Always read the operator&apos;s full T&amp;Cs before depositing.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">4. No warranty</h2>
            <p>
              While we test every operator personally, casino offerings, payment methods and policies can
              change without notice. We do not guarantee the accuracy or currency of any specific bonus
              terms or operator details.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">5. Affiliate disclosure</h2>
            <p>
              {siteConfig.name} earns commission on certain referrals. This commercial relationship does not
              affect the independence of our editorial methodology or scoring.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">6. Responsible gambling</h2>
            <p>
              If you or someone you know is affected by problem gambling, contact GamCare on{" "}
              <a href="tel:08088020133" className="text-[#fca5a5]">0808 8020 133</a> or visit{" "}
              <a
                href="https://www.gamstop.co.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#fca5a5]"
              >
                GAMSTOP.co.uk
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
