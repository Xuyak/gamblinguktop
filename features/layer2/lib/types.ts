export interface Layer2Offer {
  name: string
  logo: string
  rating: number
  score: string
  bonusLabel: string
  bonus: string
  bonusExtra?: string
  url: string
  badge?: "HOT" | "POPULAR" | "NEW" | null
  cardLabel?: string
}
