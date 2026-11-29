/* Server-only: lab reports published before the PRISM renames still carry the
   retired product keys. Map them to the current coded slugs. Never surfaced
   in page output, alt text or structured data. */
const currentSlugsByRetiredKey: Record<string, string> = {
  "melanotan-i": "sb-mi",
  oxytocin: "sb-ot",
  "pt-141": "sb-141",
  sermorelin: "sb-sr",
  "ss-31": "sb-s31",
  tesamorelin: "sb-tes",
  "tesamorelin-ipamorelin-blend": "sb-tes-ipamorelin-blend",
  "thymosin-alpha-1": "sb-ta1",
};

export function currentSlugForReportKey(key: string) {
  return currentSlugsByRetiredKey[key] ?? key;
}
