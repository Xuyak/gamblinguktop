interface Layer2VisibilityParams {
  country: string
  gclid?: string
  forceLayer2?: string
}

export function getLayer2State({ country, gclid, forceLayer2 }: Layer2VisibilityParams) {
  const forced = forceLayer2 === "1"
  const isOnline = forced ? true : country === "GB"
  const gclidValue = forced ? "bypass" : gclid ?? ""

  return {
    forced,
    isOnline,
    gclidValue,
  }
}
