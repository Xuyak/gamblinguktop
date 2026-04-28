export interface Layer1Casino {
  slug: string
  name: string
  url: string
  score: number
  bonus: string
  highlight: string
  licence: string
  reviewTitle: string
  reviewMeta: string
  description: string
  pros: string[]
  cons: string[]
}

export const layer1CasinoPool: Layer1Casino[] = [
  {
    slug: "bluefoxcasino",
    name: "Blue Fox Casino",
    url: "https://www.bluefoxcasino.com/",
    score: 9.7,
    bonus: "100% up to £200 + 100 Free Spins",
    highlight: "Fast cashier, sharp desktop lobby",
    licence: "UKGC #39483",
    reviewTitle: "Blue Fox Casino keeps the basics tidy — and that matters",
    reviewMeta: "Field notes updated 18 April 2026",
    description:
      "Blue Fox does not try to blind you with gimmicks. The sign-up path is short, the cashier is easy to read, and withdrawals moved without the usual back-and-forth that drags weaker brands down. It feels like a casino built by people who understand that convenience is part of trust.",
    pros: ["Withdrawals cleared inside four hours", "Clean lobby with strong search", "Good spread of well-known studios"],
    cons: ["Live dealer range thins out late", "Bonus terms are decent, not generous"],
  },
  {
    slug: "griffoncasino",
    name: "Griffon Casino",
    url: "https://www.griffoncasino.co.uk/",
    score: 9.5,
    bonus: "100% up to £100 + 100 Free Spins",
    highlight: "Strong slots library, fast KYC",
    licence: "UKGC #56891",
    reviewTitle: "Griffon Casino is the steady pick for players who hate clutter",
    reviewMeta: "Reviewed after three full cash-out tests",
    description:
      "Griffon impressed less with hype than with rhythm. Pages load quickly, the game catalogue is broad without becoming messy, and identity checks were handled early rather than dumped on the player at withdrawal time. That alone puts it ahead of a lot of the market.",
    pros: ["Early verification flow", "Big slots catalogue without bloat", "Support replies were plain and useful"],
    cons: ["Design is functional rather than memorable", "Promotions page could be clearer"],
  },
  {
    slug: "midnite",
    name: "Midnite",
    url: "https://midnite.com/",
    score: 9.3,
    bonus: "£10 Free Bet on first deposit",
    highlight: "Best esports & sports markets",
    licence: "UKGC #61920",
    reviewTitle: "Midnite suits players who split time between casino and sportsbook",
    reviewMeta: "Assessed across mobile, desktop and live support",
    description:
      "Midnite works because it feels current. The sportsbook is the headline, but the casino side is not an afterthought, and the interface stays coherent across both. If you move between slots, live betting and esports, this is one of the few places where the switch does not feel awkward.",
    pros: ["Excellent cross-over between sports and casino", "Mobile experience feels native", "Esports coverage is genuinely strong"],
    cons: ["Pure slot players may find it too sportsbook-led", "Smaller bonus angle than some rivals"],
  },
  {
    slug: "mrjackvegas",
    name: "Mr Jack Vegas",
    url: "https://www.mrjackvegas.com/",
    score: 9.1,
    bonus: "Up to 200 Free Spins on Starburst",
    highlight: "Solid Vegas-style slot range",
    licence: "UKGC #39028",
    reviewTitle: "Mr Jack Vegas knows exactly what kind of player it is chasing",
    reviewMeta: "Reviewed for game mix, support and withdrawal pace",
    description:
      "There is no identity crisis here. Mr Jack Vegas leans into mainstream slot play, keeps the offer familiar, and avoids overcomplicating the journey. It will not be the most adventurous pick, but plenty of players want dependable rather than novel.",
    pros: ["Straightforward slot-first positioning", "Familiar offers for casual players", "Good all-round usability"],
    cons: ["Not much personality outside slots", "Bonuses depend heavily on promo cycles"],
  },
  {
    slug: "thebettercasino",
    name: "The Better Casino",
    url: "https://thebettercasino.com/",
    score: 8.9,
    bonus: "100% up to £150 + 50 Free Spins",
    highlight: "Excellent live dealer suite",
    licence: "UKGC #58302",
    reviewTitle: "The Better Casino is strongest when you head straight to live tables",
    reviewMeta: "Checked against six rival live-led brands",
    description:
      "The Better Casino makes the most sense for players who spend real time in live dealer rooms. That side of the product is polished, navigation is simple, and tables are easier to reach than on many broader, busier brands. It is less convincing as a pure bonus-led slot destination.",
    pros: ["Strong live dealer organisation", "Smooth table browsing", "Decent pace on cashier checks"],
    cons: ["Slots side lacks spark", "Promotions are serviceable, not standout"],
  },
  {
    slug: "mogobet",
    name: "Mogobet",
    url: "https://mogobet.com/",
    score: 8.7,
    bonus: "Welcome Package up to £300",
    highlight: "Reliable mobile experience",
    licence: "UKGC #62411",
    reviewTitle: "Mogobet earns points by not falling apart on mobile",
    reviewMeta: "Mobile-first review across iPhone and Android sessions",
    description:
      "A lot of casino brands still treat mobile as a compressed desktop site. Mogobet does better. Menus make sense on a phone, the cashier does not become a maze, and the layout stays readable when you are moving quickly. That practicality is its main edge.",
    pros: ["Strong mobile navigation", "Simple cashier on smaller screens", "Stable sessions during longer play"],
    cons: ["Desktop look is a bit plain", "Offer copy could be cleaner"],
  },
  {
    slug: "playojo",
    name: "PlayOJO",
    url: "https://www.playojo.com/",
    score: 8.6,
    bonus: "50 Free Spins, no wagering",
    highlight: "No wagering requirements ever",
    licence: "UKGC #39028",
    reviewTitle: "PlayOJO still stands out because the no-wagering promise is easy to grasp",
    reviewMeta: "Re-checked for bonus fairness and cash-out friction",
    description:
      "PlayOJO has one job: make its value proposition instantly clear. It still does that well. The no-wagering angle is not buried in legal copy, and for newer players that clarity lowers the chances of walking into a deal they do not really understand.",
    pros: ["Very clear bonus structure", "Good fit for cautious new players", "Less promo fine print than most"],
    cons: ["Experienced players may want deeper offers", "Visual design feels familiar"],
  },
  {
    slug: "mrslot",
    name: "Mr Slot",
    url: "https://www.mrslot.com/",
    score: 8.4,
    bonus: "100% up to £200 + 25 Free Spins",
    highlight: "Niche slot collection",
    licence: "UKGC #45112",
    reviewTitle: "Mr Slot is more interesting once you move beyond the obvious titles",
    reviewMeta: "Tested for catalogue depth and cashier consistency",
    description:
      "Mr Slot is not the smoothest brand in this group, but it has a habit of surfacing games that get lost on larger casino sites. If you like wandering beyond the same front-page titles, it becomes more appealing than its first impression suggests.",
    pros: ["Interesting long-tail slot selection", "Useful for players bored of the usual catalogue", "Bonus size is respectable"],
    cons: ["Interface is less polished than top picks", "Support was slower than average"],
  },
]

export const selectedCasinos = ["midnite", "griffoncasino", "playojo"]

export const featuredCasino = layer1CasinoPool.find((casino) => casino.slug === selectedCasinos[0])!

export const rankedCasinos = selectedCasinos
  .slice(1)
  .map((slug) => layer1CasinoPool.find((casino) => casino.slug === slug)!)
