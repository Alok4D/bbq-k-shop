export interface SubCategoryMenuItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  letterFallback?: string;
}

export const SUBCATEGORY_MENU_ITEMS: SubCategoryMenuItem[] = [
  { id: "ampoule", label: "Ampoule", href: "/category/serums", icon: "/images/subcategories/ampoule.png" },
  { id: "bb-cream", label: "BB Cream", href: "/category/make-up", icon: "/images/subcategories/bb-cream.png" },
  { id: "body-cream", label: "Body Cream", href: "/category/bath-and-body", icon: "/images/subcategories/body-cream.png" },
  { id: "body-lotion", label: "Body Lotion", href: "/category/bath-and-body", icon: "/images/subcategories/body-lotion.png" },
  { id: "body-mist", label: "Body Mist", href: "/category/bath-and-body", icon: "/images/subcategories/body-mist.png" },
  { id: "body-oil", label: "Body Oil", href: "/category/bath-and-body", icon: "/images/subcategories/body-oil.png" },
  { id: "body-scrub", label: "Body Scrub", href: "/category/bath-and-body", icon: "/images/subcategories/body-scrub.png" },
  { id: "body-wash", label: "Body Wash", href: "/category/bath-and-body", icon: "/images/subcategories/body-wash.png" },
  { id: "cleanser", label: "Cleanser", href: "/category/cleansers", icon: "/images/subcategories/cleanser.png" },
  { id: "cleansing-oil", label: "Cleansing Oil", href: "/category/cleansers", icon: "/images/subcategories/cleansing-oil.png" },

  { id: "combo", label: "Combo", href: "/combo", icon: "/images/subcategories/combo.png" },
  { id: "conditioner", label: "Conditioner", href: "/category/hair-care", icon: "/images/subcategories/conditioner.png" },
  { id: "cream", label: "Cream", href: "/category/moisturizers", icon: "/images/subcategories/cream.png" },
  { id: "deodorant", label: "Deodorant", href: "/category/bath-and-body", icon: "/images/subcategories/deodorant.png" },
  { id: "emulsion", label: "Emulsion", href: "/category/moisturizers", icon: "/images/subcategories/emulsion.png" },
  { id: "essence", label: "Essence", href: "/category/serums", icon: "/images/subcategories/essence.png" },
  { id: "exfoliator", label: "Exfoliator", href: "/category/skin-care", icon: "/images/subcategories/exfoliator.png" },
  { id: "eye-cream", label: "Eye Cream", href: "/category/eye-cream", icon: "/images/subcategories/eye-cream.png" },
  { id: "eye-patch", label: "Eye Patch", href: "/category/eye-cream", icon: "/images/subcategories/eye-patch.png" },
  { id: "eye-serum", label: "Eye Serum", href: "/category/eye-cream", icon: "/images/subcategories/eye-serum.png" },

  { id: "eye-shadow", label: "Eye Shadow", href: "/category/make-up", icon: "/images/subcategories/eye-shadow.png" },
  { id: "face-mask", label: "Face Mask", href: "/category/skin-care", icon: "/images/subcategories/face-mask.png" },
  { id: "face-primer", label: "Face Primer", href: "/category/make-up", icon: "/images/subcategories/face-primer.png" },
  { id: "face-serum", label: "Face Serum", href: "/category/serums", icon: "/images/subcategories/face-serum.png" },
  { id: "facial-mist", label: "Facial Mist", href: "/category/toners", icon: "/images/subcategories/facial-mist.png" },
  { id: "foundation", label: "Foundation", href: "/category/make-up", icon: "/images/subcategories/foundation.png" },
  { id: "ginseng", label: "Ginseng", href: "/category/skin-care", icon: "/images/subcategories/ginseng.png" },
  { id: "hair-oil", label: "Hair Oil", href: "/category/hair-care", icon: "/images/subcategories/hair-oil.png" },
  { id: "hair-pack", label: "Hair Pack", href: "/category/hair-care", icon: "/images/subcategories/hair-pack.png" },
  { id: "hair-serum", label: "Hair Serum", href: "/category/hair-care", icon: "/images/subcategories/hair-serum.png" },

  { id: "hair-straightener", label: "Hair Straightener", href: "/category/hair-care", icon: "/images/subcategories/hair-straightener.png" },
  { id: "hair-tonic", label: "Hair Tonic", href: "/category/hair-care", icon: "/images/subcategories/hair-tonic.png" },
  { id: "hair-treatment", label: "Hair Treatment", href: "/category/hair-care", icon: "/images/subcategories/hair-treatment.png" },
  { id: "hand-mask", label: "Hand Mask", href: "/category/accessories", icon: "/images/subcategories/hand-mask.svg" },
  { id: "kids-and-baby", label: "Kids & Baby", href: "/category/mom-and-baby", icon: "/images/subcategories/kids-and-baby.png" },
  { id: "kit-set", label: "Kit Set", href: "/combo", icon: "/images/subcategories/kit-set.png" },
  { id: "lip-balm", label: "Lip Balm", href: "/category/eye-cream", icon: "/images/subcategories/lip-balm.png" },
  { id: "lip-liner", label: "Lip Liner", href: "/category/make-up", icon: "/images/subcategories/lip-liner.png" },
  { id: "lip-scrub", label: "Lip Scrub", href: "/category/eye-cream", icon: "/images/subcategories/lip-scrub.png" },
  { id: "lip-sleeping-mask", label: "Lip Sleeping Mask", href: "/category/eye-cream", icon: "/images/subcategories/lip-sleeping-mask.png" },

  { id: "lotion", label: "Lotion", href: "/category/moisturizers", icon: "/images/subcategories/lotion.png" },
  { id: "makeup-remover", label: "Makeup Remover", href: "/category/cleansers", icon: "/images/subcategories/makeup-remover.png" },
  { id: "mask", label: "Mask", href: "/category/skin-care", icon: "/images/subcategories/mask.png" },
  { id: "mask-wash-off", label: "Mask Wash off", href: "/category/skin-care", icon: "/images/subcategories/mask-wash-off.png" },
  { id: "moisturizer", label: "Moisturizer", href: "/category/moisturizers", icon: "/images/subcategories/moisturizer.png" },
  { id: "night-cream", label: "Night Cream", href: "/category/moisturizers", icon: "/images/subcategories/night-cream.png" },
  { id: "nose-pack", label: "Nose Pack", href: "/category/skin-care", letterFallback: "N" },
  { id: "patch", label: "Patch", href: "/category/accessories", icon: "/images/subcategories/patch.png" },
  { id: "peeling-gel", label: "Peeling Gel", href: "/category/skin-care", icon: "/images/subcategories/peeling-gel.png" },
  { id: "perfume", label: "Perfume", href: "/category/bath-and-body", icon: "/images/subcategories/perfume.png" },

  { id: "powder", label: "Powder", href: "/category/make-up", icon: "/images/subcategories/powder.png" },
  { id: "scrub", label: "Scrub", href: "/category/skin-care", icon: "/images/subcategories/scrub.png" },
  { id: "serum", label: "Serum", href: "/category/serums", icon: "/images/subcategories/serum.png" },
  { id: "shampoo", label: "Shampoo", href: "/category/hair-care", icon: "/images/subcategories/shampoo.png" },
  { id: "sheet-mask", label: "Sheet Mask", href: "/category/skin-care", icon: "/images/subcategories/sheet-mask.png" },
  { id: "sleeping-mask", label: "Sleeping Mask", href: "/category/skin-care", icon: "/images/subcategories/sleeping-mask.png" },
  { id: "soap", label: "Soap", href: "/category/bath-and-body", icon: "/images/subcategories/soap.png" },
  { id: "soothing-gel", label: "Soothing Gel", href: "/category/moisturizers", icon: "/images/subcategories/soothing-gel.png" },
  { id: "sun-stick", label: "Sun Stick", href: "/category/sunscreens", icon: "/images/subcategories/sun-stick.png" },
  { id: "sunscreen", label: "Sunscreen", href: "/category/sunscreens", icon: "/images/subcategories/sunscreen.png" },
];
