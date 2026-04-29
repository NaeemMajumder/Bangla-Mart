// ============================================================
//  OXIVOS MASTER TEMPLATE — CONFIG FILE
//  শুধু এই file টা edit করুন। বাকি সব automatically বদলাবে।
// ============================================================

const CONFIG = {

  // ── BRAND ────────────────────────────────────────────────
  brandName:    "Bangla Mart",
  tagline:      "The Heart of Bangladeshi Shopping",
  logo:         "assets/images/logo.webp", // logo image path দিন, খালি রাখলে brand name দেখাবে
  favicon:      "assets/images/logo.webp", // favicon path (optional)

  // ── HERO ─────────────────────────────────────────────────
heroHeading:  "Elevate Your Everyday Style.",
  heroSubtext:  "Discover the finest collection of men's clothing at Bangla Mart. Your one-stop shop for trendy and classic styles.",
  heroCTA:      "Shop Now",
  heroCTA2:     "View Collections",
  heroBg:       "assets/images/hero.webp", // hero background image

  // ── COLORS ───────────────────────────────────────────────
primaryColor:     "#228B22",   // Forest Green (লোগো থেকে)
  secondaryColor:   "#E2E8F0",   // Soft Grayish Blue
  accentColor:      "#FF4500",   // Orange Red (হাইলাইট বা ব্যাজের জন্য)
  bgColor:          "#F0F8FF",   // Alice Blue 
  textColor:        "#333333",   // Dark Charcoal
  mutedColor:       "#718096",

  // ── FONTS ─────────────────────────────────────────────────
  // Google Fonts থেকে যেকোনো font name দিতে পারবেন
fontHeading:  "Poppins",     
  fontBody:     "Open Sans",   
  fontAccent:   "Hind Siliguri", // বাংলা টেক্সটের জন্য ভালো

  // ── ANNOUNCEMENT BAR ─────────────────────────────────────
announcementText: "🚚 সারা বাংলাদেশে হোম ডেলিভারি | ১০০% অরিজিনাল প্রোডাক্ট",
  showAnnouncement: true,

  // ── NAVIGATION ───────────────────────────────────────────
navLinks: [
    { label: "Home",           href: "#home" },
    { label: "Shirts",         href: "#categories" },
    { label: "T-Shirts",       href: "#categories" },
    { label: "Pants",          href: "#categories" },
    { label: "Contact",        href: "#contact" },
  ],

  // ── CATEGORIES ───────────────────────────────────────────
categories: [
    { label: "Casual Shirts",     image: "assets/images/cat-shirt.webp",    href: "#" },
    { label: "Premium T-Shirts",  image: "assets/images/cat-tshirt.webp",   href: "#" },
    { label: "Shirts",      image: "assets/images/cat-pants.webp",    href: "#" },
    { label: "Winter Collection", image: "assets/images/cat-winter.webp",   href: "#" },
  ],

  // ── FEATURED PRODUCTS ────────────────────────────────────
featuredProducts: [
    { name: "Olive Green Casual Shirt", price: "৭৫০",  oldPrice: "৯৫০", image: "assets/images/p1.webp", badge: "Hot", href: "#" },
    { name: "Classic White T-Shirt",    price: "৩৫০",  oldPrice: "",    image: "assets/images/p2.webp", badge: "New", href: "#" },
    { name: "Navy Blue Formal Pant",    price: "৮৫০",  oldPrice: "১,১০০", image: "assets/images/p3.webp", badge: "Best Seller", href: "#" },
    { name: "Maroon Polo Shirt",        price: "৫০০",  oldPrice: "",    image: "assets/images/p4.webp", badge: "",    href: "#" },
    { name: "Navy Blue Formal Pant",    price: "৮৫০",  oldPrice: "১,১০০", image: "assets/images/p3.webp", badge: "Best Seller", href: "#" },
    { name: "Maroon Polo Shirt",        price: "৫০০",  oldPrice: "",    image: "assets/images/p4.webp", badge: "",    href: "#" },
  ],

  // ── NEW ARRIVALS ─────────────────────────────────────────
  newArrivals: [
    { name: "Acid Wash Hoodie",     price: "১,৩৯০", image: "assets/images/n1.webp", badge: "New", href: "#" },
    { name: "Wide Leg Cargo",       price: "১,৪৯০", image: "assets/images/n2.webp", badge: "New", href: "#" },
    { name: "Tie-Dye Long Sleeve",  price: "৯৯০",   image: "assets/images/n3.webp", badge: "New", href: "#" },
    { name: "Utility Vest",         price: "১,১৯০", image: "assets/images/n4.webp", badge: "New", href: "#" },
  ],

  // ── USP STRIP ────────────────────────────────────────────
usps: [
    { icon: "🛍️", title: "Wide Collection", subtitle: "Men's clothing & more" },
    { icon: "🚚", title: "Home Delivery",   subtitle: "All over Bangladesh" },
    { icon: "💯", title: "100% Original",   subtitle: "Guaranteed quality" },
    { icon: "📞", title: "Customer Support",subtitle: "Always here to help" },
  ],

  // ── PROMO BANNER ─────────────────────────────────────────
  promoBg:      "assets/images/hero.webp",
  promoHeading: "End of Season Sale",
  promoSubtext: "Up to 50% off on selected items. Limited time only.",
  promoCTA:     "Shop the Sale",
  promoHref:    "#featured",

  // ── TESTIMONIALS ─────────────────────────────────────────
  testimonials: [
    { name: "Rafi Ahmed",    city: "Dhaka",      rating: 5, text: "Quality is insane for the price. The cargo pants fit perfectly and the fabric is super comfortable. Will definitely order again!" },
    { name: "Nusrat Jahan",  city: "Chittagong", rating: 5, text: "Fast delivery and the hoodie looks exactly like the photo. Very impressed with the packaging too. 10/10 would recommend." },
    { name: "Tanvir Hossain",city: "Sylhet",     rating: 5, text: "Finally a Bangladeshi brand that actually delivers on quality. The bomber jacket is my new favorite piece." },
    { name: "Mim Akter",     city: "Rajshahi",   rating: 4, text: "Loved the collection. Sizes are accurate and the material is premium. Customer service was very responsive." },
  ],

  // ── GALLERY / INSTAGRAM ───────────────────────────────────
  galleryImages: [
    "assets/images/g1.webp",
    "assets/images/g2.webp",
    "assets/images/g3.webp",
    "assets/images/g4.webp",
    "assets/images/g5.webp",
    "assets/images/g6.webp",
  ],
  instagramHandle: "@urbanthreadbd",

  // ── NEWSLETTER ───────────────────────────────────────────
  newsletterHeading: "Get 10% Off Your First Order",
  newsletterSubtext: "Subscribe to our newsletter for exclusive deals and new arrivals.",

  // ── CONTACT & SOCIAL ─────────────────────────────────────
whatsapp:   "8801908328226",
  phone:      "01908-328226",
  email:      "info.banglamart@gmail.com",
  address:    "Mirpur 10, Dhaka, Bangladesh, 1216",
  facebook:   "https://facebook.com/banglamarts",
  instagram:  "https://instagram.com/banglamarts",
  youtube:    "https://youtube.com/@apnara.com",
  website:    "https://apnara.com/",

  // ── FOOTER ───────────────────────────────────────────────
footerTagline: "The Heart of Bangladeshi Shopping. Your trusted online clothing store.",
  copyright:     "© 2026 Bangla Mart. Developed by Oxivos.",
  footerLinks: [
    { label: "About Us",        href: "#" },
    { label: "Size Guide",      href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Return Policy",   href: "#" },
    { label: "Contact Us",      href: "#" },
  ],

  // ── CURRENCY ─────────────────────────────────────────────
  currency: "৳",

};
