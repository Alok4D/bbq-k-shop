export interface SkinTypeCatalogItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
  concernFilter: string;
}

export const ALL_SKIN_TYPES: SkinTypeCatalogItem[] = [
  {
    id: "normal",
    slug: "normal",
    title: "Normal",
    description: "Balanced, calm, and low-maintenance",
    image: "/images/skin-types/normal-oily.png",
    href: "/skin-type/normal",
    concernFilter: "Dullness",
  },
  {
    id: "oily",
    slug: "oily",
    title: "Oily",
    description: "Shine-prone, needs mattifying care",
    image: "/images/skin-types/normal-oily.png",
    href: "/skin-type/oily",
    concernFilter: "Oiliness",
  },
  {
    id: "dry",
    slug: "dry",
    title: "Dry",
    description: "Feels tight, needs hydration boost",
    image: "/images/skin-types/dry.png",
    href: "/skin-type/dry",
    concernFilter: "Dullness",
  },
  {
    id: "sensitive",
    slug: "sensitive",
    title: "Sensitive",
    description: "Easily irritated, soothe & protect",
    image: "/images/skin-types/sensitive.png",
    href: "/skin-type/sensitive",
    concernFilter: "Acne & Blemishes",
  },
  {
    id: "damaged",
    slug: "damaged",
    title: "Damaged",
    description: "Barrier weakened, repair support",
    image: "/images/skin-types/damaged.png",
    href: "/skin-type/damaged",
    concernFilter: "Acne & Blemishes",
  },
  {
    id: "combination",
    slug: "combination",
    title: "Combination",
    description: "Oily T-zone with drier cheeks",
    image: "/images/skin-types/normal-oily.png",
    href: "/skin-type/combination",
    concernFilter: "Oiliness",
  },
  {
    id: "acne-prone",
    slug: "acne-prone",
    title: "Acne-Prone",
    description: "Congested pores, calming BHA care",
    image: "/images/skin-types/sensitive.png",
    href: "/skin-type/acne-prone",
    concernFilter: "Acne & Blemishes",
  },
  {
    id: "mature",
    slug: "mature",
    title: "Mature",
    description: "Fine lines, elasticity & firming",
    image: "/images/skin-types/dry.png",
    href: "/skin-type/mature",
    concernFilter: "Fine Lines & Wrinkles",
  },
  {
    id: "chemically-treated",
    slug: "chemically-treated",
    title: "Chemically Treated",
    description: "Post-active peeling recovery care",
    image: "/images/skin-types/damaged.png",
    href: "/skin-type/chemically-treated",
    concernFilter: "Dark Spots",
  },
  {
    id: "dehydrated",
    slug: "dehydrated",
    title: "Dehydrated",
    description: "Lacks water, needs lightweight plumping",
    image: "/images/skin-types/dry.png",
    href: "/skin-type/dehydrated",
    concernFilter: "Dullness",
  },
];

export function findSkinTypeBySlug(
  slug: string,
): SkinTypeCatalogItem | undefined {
  return ALL_SKIN_TYPES.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase(),
  );
}
