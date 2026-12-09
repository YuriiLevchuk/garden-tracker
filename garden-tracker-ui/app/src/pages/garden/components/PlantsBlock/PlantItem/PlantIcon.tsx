import {
  Apple,
  Carrot,
  Cherry,
  Flower2,
  GitBranch,
  Leaf,
  Sprout,
  TreePine,
  Trees,
} from "lucide-react";

type PlantIconProps = {
  name: string;
};

const flowerNames = new Set([
  "rose", "tulip", "daffodil", "lavender", "hydrangea", "peony", "daisy",
  "sunflower", "marigold", "geranium", "petunia", "begonia", "iris", "lily",
  "chrysanthemum",
]);
const shrubNames = new Set(["boxwood", "holly", "forsythia", "rhododendron", "azalea"]);
const deciduousTreeNames = new Set(["japanese maple", "birch", "oak"]);
const coniferNames = new Set(["pine", "spruce", "thuja"]);
const fruitTreeNames = new Set(["apple tree", "pear tree", "cherry tree", "plum tree"]);
const berryNames = new Set(["strawberry", "raspberry", "blackcurrant", "blueberry"]);
const vegetableNames = new Set(["tomato", "cucumber", "zucchini", "carrot", "lettuce"]);
const foliageNames = new Set(["basil", "mint", "rosemary", "thyme", "fern", "hosta", "ivy"]);
const groundCoverNames = new Set(["lawn grass", "clover"]);
const vineNames = new Set(["wisteria", "clematis"]);

export function PlantIcon({ name }: PlantIconProps) {
  const normalizedName = name.trim().toLowerCase();
  const className = "size-7 text-foreground";

  if (coniferNames.has(normalizedName)) return <TreePine aria-hidden="true" className={className} />;
  if (fruitTreeNames.has(normalizedName)) return <Apple aria-hidden="true" className={className} />;
  if (berryNames.has(normalizedName)) return <Cherry aria-hidden="true" className={className} />;
  if (vegetableNames.has(normalizedName)) return <Carrot aria-hidden="true" className={className} />;
  if (foliageNames.has(normalizedName)) return <Leaf aria-hidden="true" className={className} />;
  if (groundCoverNames.has(normalizedName)) return <Sprout aria-hidden="true" className={className} />;
  if (vineNames.has(normalizedName)) return <GitBranch aria-hidden="true" className={className} />;
  if (shrubNames.has(normalizedName) || deciduousTreeNames.has(normalizedName)) {
    return <Trees aria-hidden="true" className={className} />;
  }
  if (flowerNames.has(normalizedName)) return <Flower2 aria-hidden="true" className={className} />;

  return <Flower2 aria-hidden="true" className={className} />;
}
