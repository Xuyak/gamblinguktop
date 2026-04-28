import { headers } from "next/headers"
import { Header } from "@/components/Header"
import { ComplianceBar } from "@/components/ComplianceBar"
import { Footer } from "@/components/Footer"
import { CookieBanner } from "@/components/CookieBanner"
import { AgeVerificationPopup } from "@/components/AgeVerificationPopup"
import { FeaturedCasino } from "@/features/layer1/components/FeaturedCasino"
import { HeroSection } from "@/features/layer1/components/HeroSection"
import { InfoSections } from "@/features/layer1/components/InfoSections"
import { OperatorRanking } from "@/features/layer1/components/OperatorRanking"
import { Testimonials } from "@/features/layer1/components/Testimonials"
import { MobileCasinos } from "@/features/layer2/components/MobileCasinos"
import { layer2Offers } from "@/features/layer2/data/offers"
import { getLayer2State } from "@/features/layer2/lib/visibility"
import { siteConfig } from "@/lib/site"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ gclid?: string; force_layer2?: string }>
}) {
  const h = await headers()
  const params = await searchParams
  const country = h.get("x-vercel-ip-country") ?? ""
  const keyword = h.get("host") ?? siteConfig.domain
  const { isOnline, gclidValue } = getLayer2State({
    country,
    gclid: params.gclid,
    forceLayer2: params.force_layer2,
  })
  const shouldShowLayer2 = isOnline && !!gclidValue

  return (
    <>
      <Header />
      <ComplianceBar />
      <main>
        <HeroSection />
        <FeaturedCasino />
        <OperatorRanking />
        <InfoSections />
        <Testimonials />
      </main>
      <Footer />
      <CookieBanner />
      {!shouldShowLayer2 && <AgeVerificationPopup />}
      <MobileCasinos isOnline={isOnline} gclidValue={gclidValue} keyword={keyword} offers={layer2Offers} />
    </>
  )
}
