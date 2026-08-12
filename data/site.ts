import type { CategoryCard, SiteLink, TrustItem } from "@/types";

export const siteName = "LA SÉLECTION";
export const siteTagline = "BE SELECTED";

export const navLinks: SiteLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "Seulier", href: "/boots" },
  { label: "Kits", href: "/kits" },
  { label: "Training", href: "/training" },
  { label: "Sale", href: "/sale" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Sub-categories shown inside the Shop dropdown. */
export const shopSubLinks: SiteLink[] = [
  { label: "All Products", href: "/shop" },
  { label: "Seulier", href: "/boots" },
  { label: "Kits", href: "/kits" },
  { label: "Training", href: "/training" },
  { label: "Accessories", href: "/shop?category=accessories" },
];

export const categories: CategoryCard[] = [
  {
    title: "Boots",
    href: "/boots",
    image: "/images/category-boots.jpg",
    tagline: "Engineered for speed",
  },
  {
    title: "Kits",
    href: "/kits",
    image: "/images/category-kits.jpg",
    tagline: "Wear the badge",
  },
  {
    title: "Training",
    href: "/training",
    image: "/images/category-training.jpg",
    tagline: "Built for the grind",
  },
  {
    title: "Accessories",
    href: "/shop?category=accessories",
    image: "/images/category-accessories.jpg",
    tagline: "The finishing touch",
  },
];

export const trustItems: TrustItem[] = [
  {
    title: "Free Shipping",
    description: "Free delivery on all orders over 15 000 DA",
    icon: "truck",
  },
  {
    title: "Secure Payment",
    description: "Cash on delivery, CIB & EDAHABIA cards",
    icon: "shield",
  },
  {
    title: "Authentic Brands",
    description: "100% genuine product, direct from official suppliers",
    icon: "badge",
  },
  {
    title: "Easy Returns",
    description: "30-day free returns, no questions asked",
    icon: "rotate",
  },
];

export const contactInfo = {
  phone: "055 94 37 533",
  phoneHref: "tel:+213559437533",
  facebook: "https://www.facebook.com/share/1JfWjd3cyf/",
  tiktok: "https://www.tiktok.com/@laselection1",
  instagram: "https://www.instagram.com/la__slection",
  address: "Gué de Constantine, Constantine, Algeria",
  addressShort: "Gué de Constantine",
  mapsUrl: "https://maps.app.goo.gl/jTYfPJjuqVJFkRW46",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=La%20s%C3%A9lection%2C%20Gu%C3%A9%20de%20Constantine&t=&z=15&ie=UTF8&iwloc=&output=embed",
  hours: "Sat – Thu · 9:30 – 19:00",
  hoursNote: "Closed on Friday",
};

export const footerShopLinks: SiteLink[] = [
  { label: "All Products", href: "/shop" },
  { label: "Boots", href: "/boots" },
  { label: "Kits", href: "/kits" },
  { label: "Training", href: "/training" },
  { label: "Accessories", href: "/shop?category=accessories" },
  { label: "Sale", href: "/sale" },
];

export const footerHelpLinks: SiteLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Shipping", href: "/about" },
  { label: "Returns", href: "/about" },
  { label: "Size Guide", href: "/about" },
];

export const footerCompanyLinks: SiteLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Stores", href: "/about" },
  { label: "Careers", href: "/about" },
  { label: "Privacy", href: "/about" },
];
