export function buildLayer2Url(template: string, keyword: string, gclidValue: string) {
  return template.replace("{keyword}", encodeURIComponent(keyword)).replace("{gclid}", encodeURIComponent(gclidValue))
}
