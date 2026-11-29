/** Original identities and the labels still printed on the existing vial images. */
export const renamedProductIdentities: Record<
  string,
  { originalName: string; originalSlug: string; imageFilename: string }
> = {
  "sb-mi": {
    originalName: "Melanotan-I",
    originalSlug: "melanotan-i",
    imageFilename: "melanotan-i.webp",
  },
  "sb-ot": {
    originalName: "Oxytocin",
    originalSlug: "oxytocin",
    imageFilename: "oxytocin.webp",
  },
  "sb-141": {
    originalName: "PT-141",
    originalSlug: "pt-141",
    imageFilename: "pt-141.webp",
  },
  "sb-sr": {
    originalName: "Sermorelin",
    originalSlug: "sermorelin",
    imageFilename: "sermorelin.webp",
  },
  "sb-s31": {
    originalName: "SS-31",
    originalSlug: "ss-31",
    imageFilename: "ss-31.webp",
  },
  "sb-tes": {
    originalName: "Tesamorelin",
    originalSlug: "tesamorelin",
    imageFilename: "tesamorelin.webp",
  },
  "sb-tes-ipamorelin-blend": {
    originalName: "Tesamorelin + Ipamorelin Blend",
    originalSlug: "tesamorelin-ipamorelin-blend",
    imageFilename: "tesamorelin-ipamorelin.webp",
  },
  "sb-ta1": {
    originalName: "Thymosin Alpha-1",
    originalSlug: "thymosin-alpha-1",
    imageFilename: "thymosin-alpha-1.webp",
  },
};

export function productIdentityFor(slug: string) {
  return renamedProductIdentities[slug];
}

const currentSlugsByOriginal = Object.fromEntries(
  Object.entries(renamedProductIdentities).map(([slug, identity]) => [
    identity.originalSlug,
    slug,
  ]),
);

export function currentSlugForReportKey(key: string) {
  return currentSlugsByOriginal[key] ?? key;
}
