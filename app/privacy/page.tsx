import { Header } from "@/components/Header"
import { ComplianceBar } from "@/components/ComplianceBar"
import { Footer } from "@/components/Footer"
import { siteConfig } from "@/lib/site"

export const metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <ComplianceBar />
      <main className="mx-auto max-w-3xl px-4 py-14">
        <div className="editorial-label mb-2">Legal</div>
        <h1 className="font-serif text-4xl md:text-5xl font-black mb-8 leading-tight">Privacy Policy</h1>

        <div className="prose-invert space-y-6 text-white/75 leading-relaxed">
          <p>Last updated: 27 April 2026</p>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">1. Who we are</h2>
            <p>
              {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates {siteConfig.domain}.
              We are an independent editorial publication providing reviews of UK Gambling
              Commission-licensed online casinos.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">2. Information we collect</h2>
            <p>
              We collect minimal information through standard server logs (IP address, browser type, pages
              viewed) and analytics cookies that help us understand how readers use our site. We do not
              collect names, email addresses or payment information from visitors.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">3. Cookies</h2>
            <p>
              Essential cookies are required for the site to function. Analytics cookies are optional and
              can be declined via the cookie banner. Third-party operators we link to may set their own
              cookies once you visit their site — please consult their privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">4. Affiliate links</h2>
            <p>
              Some links on this site are affiliate links. If you click through and register at a casino,
              we may receive a commission. This does not influence our editorial scoring or rankings, and
              no operator can pay to be listed.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">5. Your rights (GDPR / UK GDPR)</h2>
            <p>
              You have the right to access, correct or delete personal data we hold about you, to object
              to processing, and to lodge a complaint with the Information Commissioner&apos;s Office (ICO).
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3">6. Contact</h2>
            <p>For privacy enquiries, contact: {siteConfig.supportEmail}</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
