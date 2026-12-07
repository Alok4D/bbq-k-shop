import ProductGridSection, {
  DEFAULT_SHOWCASE_PRODUCTS,
} from "./ProductGridSection";

const CATEGORY_SECTIONS = [
  {
    id: "cleanser",
    titleHighlight: "Cleanser",
    viewAllHref: "/category/cleansers",
  },
  {
    id: "serum",
    titleHighlight: "Serum",
    viewAllHref: "/category/serums",
  },
  {
    id: "toner",
    titleHighlight: "Toner",
    viewAllHref: "/category/toners",
  },
  {
    id: "moisturizer",
    titleHighlight: "Moisturizer",
    viewAllHref: "/category/moisturizers",
  },
  {
    id: "sunscreen",
    titleHighlight: "Sunscreen",
    viewAllHref: "/category/sunscreens",
  },
];

const FOUR_PRODUCTS = DEFAULT_SHOWCASE_PRODUCTS.slice(0, 4);

export default function CategoryProductSections() {
  return (
    <>
      {CATEGORY_SECTIONS.map((section) => (
        <ProductGridSection
          key={section.id}
          titlePrefix="Shop From"
          titleHighlight={section.titleHighlight}
          products={FOUR_PRODUCTS}
          viewAllHref={section.viewAllHref}
        />
      ))}
    </>
  );
}
