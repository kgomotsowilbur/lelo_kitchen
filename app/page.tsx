import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Service";
import Team from "./components/Team";
import Gallery, { type GalleryItem } from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const CHEF_PORTRAITS = [
  "/chef_cutlery.jpg",
  "/image1.jpg",
  "/dishes/chef-graceland.jpg",
];

const GALLERY_DISHES: GalleryItem[] = [
  // Hot Kitchen & Mains
  {
    src: "/dishes/rack-of-lamb.jpg",
    alt: "Herb-Crusted Rack of Lamb",
    category: "Hot Kitchen & Mains",
    description:
      "French-trimmed lamb cutlets roasted to a tender blush medium-rare, finished with a fragrant garlic and fresh parsley herb crust and a light golden pan jus.",
  },
  {
    src: "/dishes/pork-tenderloin.jpg",
    alt: "Pork Tenderloin & Mushroom Cream",
    category: "Hot Kitchen & Mains",
    description:
      "Pan-seared pork tenderloin medallions served over velvety button mushroom sauce alongside whipped herbed potato mash.",
  },
  {
    src: "/dishes/beef-skewers.jpg",
    alt: "Sesame-Glazed Beef Skewers",
    category: "Hot Kitchen & Mains",
    description:
      "Chargrilled beef and bell pepper sosaties with cherry tomatoes, plated over caramelized pineapple and whipped crème.",
  },

  // Pastry & Bakery
  {
    src: "/dishes/panna-cotta.jpg",
    alt: "Berry Compote Panna Cotta & Spun Sugar",
    category: "Pastry & Bakery",
    description:
      "Delicate vanilla-cream panna cotta crowned with ruby mixed-berry compote, hand-spun caramel sugar, edible gold leaf, fresh berries, and garden mint.",
  },
  {
    src: "/dishes/creme-brulee.jpg",
    alt: "Caramelized Crème Brûlée",
    category: "Pastry & Bakery",
    description:
      "Silky torched custard paired with house-baked butter shortbread biscuits and fresh mint-infused seasonal fruit salad.",
  },
  {
    src: "/dishes/brioche-rolls.jpg",
    alt: "Herbed Brioche Knot Rolls",
    category: "Pastry & Bakery",
    description:
      "Hand-shaped soft enriched dinner rolls brushed with golden glaze and topped with aromatic cracked herbs and seasoning.",
  },

  // Seafood & Bisques
  {
    src: "/dishes/queen-prawns.jpg",
    alt: "Pan-Seared Queen Prawns",
    category: "Seafood & Bisques",
    description:
      "Butterflied garlic-seared queen prawns on speckled stoneware with caramelized charred lemon, sweet pickled pepper, pea shoots, and velvety citrus-cream sauce.",
  },
  {
    src: "/dishes/panko-prawns.jpg",
    alt: "Panko-Crusted Prawns",
    category: "Seafood & Bisques",
    description:
      "Lightly crisped prawns plated on matte black slate with sweet chili glaze, fresh lime, microgreens, and edible violas.",
  },
  {
    src: "/dishes/prawn-bisque.jpg",
    alt: "Velvety Prawn Bisque",
    category: "Seafood & Bisques",
    description:
      "Silky spiced shellfish bisque crowned with pan-seared prawns, fresh parsley, and charred garlic-herb crostini.",
  },

  // Pasta & Small Plates
  {
    src: "/dishes/chicken-tagliatelle.jpg",
    alt: "Grilled Chicken Tagliatelle",
    category: "Pasta & Small Plates",
    description:
      "Ribbon pasta coated in a rich spiced cream emulsion, topped with sliced seared chicken, crispy shallots, and fresh herbs.",
  },
  {
    src: "/dishes/pasta-gratin.jpg",
    alt: "Golden Baked Pasta Gratin",
    category: "Pasta & Small Plates",
    description:
      "Cast-iron baked savoury pasta under a bubbling golden cheese crust, garnished with microgreens and chopped parsley.",
  },
  {
    src: "/dishes/crispy-croquettes.jpg",
    alt: "Crispy Golden Croquettes",
    category: "Pasta & Small Plates",
    description:
      "Breaded savoury croquettes fried to a delicate golden crunch, resting on smooth velvety purée with balsamic reduction and extra virgin olive oil.",
  },

  // Cold Kitchen & Banqueting
  {
    src: "/dishes/cheese-board.jpg",
    alt: "Artisanal Cheese & Grape Board",
    category: "Cold Kitchen & Banqueting",
    description:
      "Symmetrical banqueting presentation of assorted specialty cheeses, red and green grapes, and fresh blueberries.",
  },
  {
    src: "/dishes/sa-grazing-platter.jpg",
    alt: "South African Grazing Platter",
    category: "Cold Kitchen & Banqueting",
    description:
      "Curated hospitality platter of droëwors, dried apricots, roasted nuts, cranberries, cheeses, crisp crackers, and savoury bites.",
  },
  {
    src: "/dishes/poached-egg-salad.jpg",
    alt: "Poached Egg & Cucumber Salad",
    category: "Cold Kitchen & Banqueting",
    description:
      "Soft-poached egg nestled over crisp lettuce, rolled cucumber ribbons, ripe tomatoes, peppadews, and crumbled cheese.",
  },
  {
    src: "/dishes/tropical-salad.jpg",
    alt: "Tropical Harvest Salad",
    category: "Cold Kitchen & Banqueting",
    description:
      "Vibrant diced pineapple, sweetcorn, cucumber, and savoury tossed salad framed in scalloped cucumber slices.",
  },
];

export default function Home() {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About
          heroImage="/dishes/panna-cotta.jpg"
          eventImage="/dishes/rack-of-lamb.jpg"
        />
        <Services />
        <Team chefImages={CHEF_PORTRAITS} />
        <Gallery images={GALLERY_DISHES} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
