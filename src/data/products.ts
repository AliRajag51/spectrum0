/* Spectrum's offline catalogue snapshot: what the storefront shows while
   WOOCOMMERCE_CATALOG_ENABLED is off or the store cannot be reached. Prices
   here are display-only; the cart is always priced by WooCommerce. */
export type SnapshotProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  badge: string | null;
  variants: { id: string; label: string; price: number; compareAt?: number; inStock: boolean }[];
  defaultVariant: number;
};

export const snapshotProducts: SnapshotProduct[] = [
  {
    id: "1",
    slug: "5-amino-1-mq",
    name: "5-Amino-1-MQ",
    category: "Research Peptides",
    description:
      "5-Amino-1-MQ compound supplied for controlled laboratory research and analytical applications.",
    image: "/products/5-Amino-1-MQ.webp",
    badge: "Featured",
    variants: [
      {
        id: "5-amino-50mg",
        label: "50mg",
        price: 89,
        compareAt: 109,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "2",
    slug: "acetic-acid",
    name: "Acetic Acid",
    category: "Research Solutions",
    description:
      "Acetic acid solution intended for appropriate laboratory preparation and research procedures.",
    image: "/products/Acetic-Acid.webp",
    badge: null,
    variants: [
      {
        id: "acetic-acid-3ml",
        label: "3ml",
        price: 12,
        compareAt: 16,
        inStock: true,
      },
      {
        id: "acetic-acid-10ml",
        label: "10ml",
        price: 22,
        compareAt: 28,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "3",
    slug: "ahk-cu",
    name: "AHK-Cu",
    category: "Research Peptides",
    description:
      "Copper-binding tripeptide supplied for scientific investigation and laboratory analysis.",
    image: "/products/AHK-Cu.webp",
    badge: "Popular",
    variants: [
      {
        id: "ahk-cu-50mg",
        label: "50mg",
        price: 49,
        compareAt: 59,
        inStock: true,
      },
      {
        id: "ahk-cu-100mg",
        label: "100mg",
        price: 79,
        compareAt: 99,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "4",
    slug: "aod-9604",
    name: "AOD-9604",
    category: "Research Peptides",
    description:
      "Synthetic peptide fragment provided for laboratory-based biochemical research.",
    image: "/products/AOD-9604.webp",
    badge: null,
    variants: [
      {
        id: "aod-9604-5mg",
        label: "5mg",
        price: 45,
        compareAt: 55,
        inStock: true,
      },
      {
        id: "aod-9604-10mg",
        label: "10mg",
        price: 75,
        compareAt: 89,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "5",
    slug: "bpc-157",
    name: "BPC-157",
    category: "Research Peptides",
    description:
      "BPC-157 is a synthetic 15-amino acid peptide (C62H98N16O22, 1419.5 g/mol) supplied as a lyophilized research reference standard. Supplied for in-vitro binding assays, structural analysis and analytical method development. Not for use in any living organism.",
    image: "/products/BPC-157.webp",
    badge: "Popular",
    variants: [
      {
        id: "bpc-157-10mg",
        label: "10mg",
        price: 59,
        compareAt: 75,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "6",
    slug: "bpc-kpv-blend",
    name: "BPC + KPV Blend",
    category: "Research Blends",
    description:
      "Combined research peptide formulation containing BPC and KPV for laboratory investigation.",
    image: "/products/BPC-KPV-Blend.webp",
    badge: null,
    variants: [
      {
        id: "bpc-kpv-20mg",
        label: "20mg",
        price: 89,
        compareAt: 109,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "7",
    slug: "sb-cg",
    name: "SB-CG",
    category: "Research Peptides",
    description:
      "SB-CG is supplied for laboratory research use only. Not for human consumption.",
    image: "/products/sb-cg.webp",
    badge: null,
    variants: [
      {
        id: "sb-cg-10mg",
        label: "10mg",
        price: 99,
        compareAt: 119,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "8",
    slug: "cjc-1295-ipamorelin-blend",
    name: "CJC-1295 + Ipamorelin Blend",
    category: "Research Blends",
    description:
      "Dual-peptide blend containing CJC-1295 and Ipamorelin for laboratory research.",
    image: "/products/CJC-1295-Ipamorelin-Blend.webp",
    badge: "Popular",
    variants: [
      {
        id: "cjc-ipamorelin-15mg",
        label: "15mg",
        price: 109,
        compareAt: 129,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "9",
    slug: "dsip",
    name: "DSIP",
    category: "Research Peptides",
    description:
      "DSIP is a synthetic 9-amino acid peptide (Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu) supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/DSIP.webp",
    badge: null,
    variants: [
      {
        id: "dsip-10mg",
        label: "10mg",
        price: 49,
        compareAt: 59,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "10",
    slug: "sb-el",
    name: "SB-EL",
    category: "Research Peptides",
    description:
      "SB-EL is supplied for laboratory research use only. Not for human consumption.",
    image: "/products/sb-el.webp",
    badge: null,
    variants: [
      {
        id: "sb-el-10mg",
        label: "10mg",
        price: 119,
        compareAt: 139,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "11",
    slug: "epitalon",
    name: "Epitalon",
    category: "Research Peptides",
    description:
      "Epitalon is a synthetic 4-amino acid peptide (Ala-Glu-Asp-Gly) supplied as a lyophilized research reference standard for in-vitro enzyme activity assays and structural analysis. Not for use in any living organism.",
    image: "/products/epitalon.webp",
    badge: null,
    variants: [
      {
        id: "epitalon-10mg",
        label: "10mg",
        price: 45,
        compareAt: 55,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "12",
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Research Peptides",
    description:
      "GHK-Cu is a copper-binding tripeptide complex (Gly-His-Lys with Cu2+) supplied as a lyophilized research reference standard for in-vitro metal-binding studies, cell-culture assays and analytical method development. Not for use in any living organism.",
    image: "/products/ghk-cu.webp",
    badge: "Popular",
    variants: [
      {
        id: "ghk-cu-50mg",
        label: "50mg",
        price: 49,
        compareAt: 59,
        inStock: true,
      },
      {
        id: "ghk-cu-100mg",
        label: "100mg",
        price: 79,
        compareAt: 99,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "13",
    slug: "glow-blend",
    name: "GLOW Blend",
    category: "Research Blends",
    description:
      "Multi-component peptide blend formulated for laboratory research applications.",
    image: "/products/glow-blend.webp",
    badge: "Featured",
    variants: [
      {
        id: "glow-blend-70mg",
        label: "70mg",
        price: 129,
        compareAt: 149,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "14",
    slug: "glutathione",
    name: "Glutathione",
    category: "Research Compounds",
    description:
      "Glutathione compound supplied for analytical and biochemical laboratory research.",
    image: "/products/glutathione.webp",
    badge: null,
    variants: [
      {
        id: "glutathione-1500mg",
        label: "1500mg",
        price: 69,
        compareAt: 85,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "15",
    slug: "igf-1-lr3",
    name: "IGF-1 LR3",
    category: "Research Peptides",
    description:
      "Long-acting IGF-1 analog intended for controlled laboratory research.",
    image: "/products/igf-1-lr3.webp",
    badge: null,
    variants: [
      {
        id: "igf-1-lr3-1mg",
        label: "1mg",
        price: 95,
        compareAt: 115,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "16",
    slug: "kisspeptin-10",
    name: "Kisspeptin-10",
    category: "Research Peptides",
    description:
      "Synthetic peptide supplied for scientific investigation and laboratory analysis.",
    image: "/products/Kisspeptin-10.webp",
    badge: null,
    variants: [
      {
        id: "kisspeptin-10-10mg",
        label: "10mg",
        price: 59,
        compareAt: 75,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "17",
    slug: "klow-blend",
    name: "KLOW Blend",
    category: "Research Blends",
    description:
      "Specialized peptide blend supplied for controlled laboratory research.",
    image: "/products/klow-blend.webp",
    badge: null,
    variants: [
      {
        id: "klow-blend-80mg",
        label: "80mg",
        price: 139,
        compareAt: 159,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "18",
    slug: "kpv",
    name: "KPV",
    category: "Research Peptides",
    description:
      "Synthetic tripeptide supplied for laboratory investigation and analytical applications.",
    image: "/products/kpv.webp",
    badge: null,
    variants: [
      {
        id: "kpv-10mg",
        label: "10mg",
        price: 49,
        compareAt: 59,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "19",
    slug: "ll-37",
    name: "LL-37",
    category: "Research Peptides",
    description:
      "Synthetic peptide supplied for controlled research into peptide structure and molecular interactions.",
    image: "/products/ll-37.webp",
    badge: null,
    variants: [
      {
        id: "ll-37-5mg",
        label: "5mg",
        price: 69,
        compareAt: 85,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "20",
    slug: "sb-mi",
    name: "SB-MI",
    category: "Research Peptides",
    description:
      "SB-MI is a synthetic peptide supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-mi.webp",
    badge: null,
    variants: [
      {
        id: "sb-mi-10mg",
        label: "10mg",
        price: 49,
        compareAt: 59,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "21",
    slug: "melanotan-ii",
    name: "Melanotan-II",
    category: "Research Peptides",
    description:
      "Synthetic peptide analog supplied for controlled scientific investigation.",
    image: "/products/melanotan-ii.webp",
    badge: null,
    variants: [
      {
        id: "melanotan-ii-10mg",
        label: "10mg",
        price: 49,
        compareAt: 59,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "22",
    slug: "mots-c",
    name: "MOTS-C",
    category: "Research Peptides",
    description:
      "MOTS-C is a synthetic 16-amino acid peptide (C101H152N28O22S2, 2174.6 g/mol) supplied as a lyophilized research reference standard for in-vitro cell-culture assays and analytical method development. Not for use in any living organism.",
    image: "/products/mots-c.webp",
    badge: "Popular",
    variants: [
      {
        id: "mots-c-10mg",
        label: "10mg",
        price: 59,
        compareAt: 75,
        inStock: true,
      },
      {
        id: "mots-c-40mg",
        label: "40mg",
        price: 149,
        compareAt: 179,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "23",
    slug: "nad-plus",
    name: "NAD+",
    category: "Research Compounds",
    description:
      "NAD+ (nicotinamide adenine dinucleotide, C21H27N7O14P2) is a coenzyme supplied as a lyophilized research reference standard for in-vitro enzyme kinetics and redox assays. Not for use in any living organism.",
    image: "/products/nad-plus.webp",
    badge: "Popular",
    variants: [
      {
        id: "nad-500mg",
        label: "500mg",
        price: 69,
        compareAt: 85,
        inStock: true,
      },
      {
        id: "nad-1000mg",
        label: "1000mg",
        price: 109,
        compareAt: 129,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "24",
    slug: "sb-ot",
    name: "SB-Ot",
    category: "Research Peptides",
    description:
      "SB-Ot is a synthetic peptide supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-ot.webp",
    badge: null,
    variants: [
      {
        id: "sb-ot-5mg",
        label: "5mg",
        price: 49,
        compareAt: 59,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "25",
    slug: "sb-141",
    name: "SB-141",
    category: "Research Peptides",
    description:
      "SB-141 is a synthetic peptide supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-141.webp",
    badge: null,
    variants: [
      {
        id: "sb-141-10mg",
        label: "10mg",
        price: 59,
        compareAt: 75,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "26",
    slug: "reconstitution-solution",
    name: "Reconstitution Solution",
    category: "Research Solutions",
    description:
      "Laboratory solution intended for appropriate research preparation procedures.",
    image: "/products/reconstitution-solution.webp",
    badge: null,
    variants: [
      {
        id: "reconstitution-10ml",
        label: "10ml",
        price: 19,
        compareAt: 25,
        inStock: true,
      },
      {
        id: "reconstitution-30ml",
        label: "30ml",
        price: 35,
        compareAt: 45,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "27",
    slug: "selank",
    name: "Selank",
    category: "Research Peptides",
    description:
      "Selank is a synthetic 7-amino acid peptide (Thr-Lys-Pro-Arg-Pro-Gly-Pro) supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/selank.webp",
    badge: null,
    variants: [
      {
        id: "selank-10mg",
        label: "10mg",
        price: 59,
        compareAt: 75,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "28",
    slug: "semax",
    name: "Semax",
    category: "Research Peptides",
    description:
      "Synthetic peptide supplied for controlled analytical and laboratory research.",
    image: "/products/semax.webp",
    badge: null,
    variants: [
      {
        id: "semax-10mg",
        label: "10mg",
        price: 59,
        compareAt: 75,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "29",
    slug: "sb-sr",
    name: "SB-Sr",
    category: "Research Peptides",
    description:
      "SB-Sr is a synthetic peptide supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-sr.webp",
    badge: null,
    variants: [
      {
        id: "sb-sr-10mg",
        label: "10mg",
        price: 69,
        compareAt: 85,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "30",
    slug: "sb-s31",
    name: "SB-S31",
    category: "Research Peptides",
    description:
      "SB-S31 is a synthetic peptide supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-s31.webp",
    badge: null,
    variants: [
      {
        id: "sb-s31-10mg",
        label: "10mg",
        price: 79,
        compareAt: 95,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "31",
    slug: "tb-500",
    name: "TB-500",
    category: "Research Peptides",
    description:
      "TB-500 is a synthetic peptide fragment modeled on the actin-binding region of Thymosin Beta-4 (C212H350N56O78S, 4963.4 g/mol), supplied as a lyophilized research reference standard for in-vitro actin-binding and cell-culture assays. Not for use in any living organism.",
    image: "/products/tb-500.webp",
    badge: "Popular",
    variants: [
      {
        id: "tb-500-5mg",
        label: "5mg",
        price: 39,
        compareAt: 49,
        inStock: true,
      },
      {
        id: "tb-500-10mg",
        label: "10mg",
        price: 69,
        compareAt: 85,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "32",
    slug: "sb-tes",
    name: "SB-Tes",
    category: "Research Peptides",
    description:
      "SB-Tes is a synthetic peptide supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-tes.webp",
    badge: null,
    variants: [
      {
        id: "sb-tes-10mg",
        label: "10mg",
        price: 89,
        compareAt: 109,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "33",
    slug: "sb-tes-ipamorelin-blend",
    name: "SB-Tes + Ipamorelin Blend",
    category: "Research Blends",
    description:
      "SB-Tes + Ipamorelin Blend is a lyophilized research blend of two synthetic peptides supplied as a reference material for in-vitro comparative assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-tes-ipamorelin.webp",
    badge: null,
    variants: [
      {
        id: "sb-tes-ipamorelin-blend-15mg",
        label: "15mg",
        price: 119,
        compareAt: 139,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "34",
    slug: "sb-ta1",
    name: "SB-Ta1",
    category: "Research Peptides",
    description:
      "SB-Ta1 is a synthetic peptide supplied as a lyophilized research reference standard for in-vitro receptor binding assays and analytical method development. Not for use in any living organism.",
    image: "/products/sb-ta1.webp",
    badge: null,
    variants: [
      {
        id: "sb-ta1-5mg",
        label: "5mg",
        price: 69,
        compareAt: 85,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
  {
    id: "35",
    slug: "wolverine",
    name: "Wolverine",
    category: "Research Blends",
    description:
      "Wolverine is a lyophilized research blend of two synthetic peptides, BPC-157 and TB-500, supplied as a reference material for in-vitro comparative assays and analytical method development. Not for use in any living organism.",
    image: "/products/wolverine.webp",
    badge: "Featured",
    variants: [
      {
        id: "wolverine-20mg",
        label: "20mg",
        price: 99,
        compareAt: 119,
        inStock: true,
      },
    ],
    defaultVariant: 0,
  },
];
