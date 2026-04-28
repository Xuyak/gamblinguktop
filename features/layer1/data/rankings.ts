export interface RankedCasino {
  rank: number
  slug: string
  name: string
  url: string
  score: number
  bonus: string
  highlight: string
  licence: string
}

export const rankingContent = {
  sectionLabel: "The Rankings",
  title: "UK Casinos Ranked, Numbers 02–08",
  description:
    "Each operator below holds a current UK Gambling Commission licence and was tested against the same eight-criteria framework used for our Editor&apos;s Pick.",
  disclaimer: "18+ | T&Cs apply to all bonuses listed. Please gamble responsibly.",
}

export const rankedCasinos: RankedCasino[] = [
  {
    rank: 2,
    slug: "griffoncasino",
    name: "Griffon Casino",
    url: "https://www.griffoncasino.co.uk/",
    score: 9.5,
    bonus: "100% up to £100 + 100 Free Spins",
    highlight: "Strong slots library, fast KYC",
    licence: "UKGC #56891",
  },
  {
    rank: 3,
    slug: "midnite",
    name: "Midnite",
    url: "https://midnite.com/",
    score: 9.3,
    bonus: "£10 Free Bet on first deposit",
    highlight: "Best esports & sports markets",
    licence: "UKGC #61920",
  },
  {
    rank: 4,
    slug: "mrjackvegas",
    name: "Mr Jack Vegas",
    url: "https://www.mrjackvegas.com/",
    score: 9.1,
    bonus: "Up to 200 Free Spins on Starburst",
    highlight: "Solid Vegas-style slot range",
    licence: "UKGC #39028",
  },
  {
    rank: 5,
    slug: "thebettercasino",
    name: "The Better Casino",
    url: "https://thebettercasino.com/",
    score: 8.9,
    bonus: "100% up to £150 + 50 Free Spins",
    highlight: "Excellent live dealer suite",
    licence: "UKGC #58302",
  },
  {
    rank: 6,
    slug: "mogobet",
    name: "Mogobet",
    url: "https://mogobet.com/",
    score: 8.7,
    bonus: "Welcome Package up to £300",
    highlight: "Reliable mobile experience",
    licence: "UKGC #62411",
  },
  {
    rank: 7,
    slug: "playojo",
    name: "PlayOJO",
    url: "https://www.playojo.com/",
    score: 8.6,
    bonus: "50 Free Spins, no wagering",
    highlight: "No wagering requirements ever",
    licence: "UKGC #39028",
  },
  {
    rank: 8,
    slug: "mrslot",
    name: "Mr Slot",
    url: "https://www.mrslot.com/",
    score: 8.4,
    bonus: "100% up to £200 + 25 Free Spins",
    highlight: "Niche slot collection",
    licence: "UKGC #45112",
  },
]
