import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Service";
import Team from "./components/Team";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const IMAGES = {
  hero: "https://media.base44.com/images/public/69d0ab81d4665ce09dcba6e9/e1222acb5_generated_a347de16.png",
  event:
    "https://media.base44.com/images/public/69d0ab81d4665ce09dcba6e9/fb0dd578c_generated_31e01730.png",
  chefs: ["/chef_cutlery.jpg", "/image1.jpg", "/image3.jpg"],
  gallery: [
    {
      src: "https://media.base44.com/images/public/69d0ab81d4665ce09dcba6e9/e1222acb5_generated_a347de16.png",
      alt: "Signature Fine Dining Presentation",
      category: "Private Dining",
    },
    {
      src: "https://media.base44.com/images/public/69d0ab81d4665ce09dcba6e9/1d908e2ed_generated_4af21492.png",
      alt: "Artisanal Craft Cocktails",
      category: "Cocktail Soirées",
    },
    {
      src: "https://media.base44.com/images/public/69d0ab81d4665ce09dcba6e9/2a6a8fb54_generated_7041e2a6.png",
      alt: "Abundant Luxury Grazing Table",
      category: "Grazing & Canapés",
    },
    {
      src: "https://media.base44.com/images/public/69d0ab81d4665ce09dcba6e9/fb0dd578c_generated_31e01730.png",
      alt: "Candlelit Event & Reception Styling",
      category: "Weddings & Galas",
    },
  ],
};

export default function Home() {
  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About heroImage={IMAGES.hero} eventImage={IMAGES.event} />
        <Services />
        <Team chefImages={IMAGES.chefs} />
        <Gallery images={IMAGES.gallery} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
