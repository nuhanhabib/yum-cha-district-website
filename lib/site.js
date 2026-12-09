// Central place for brand + business details.
// Everything that appears in the navbar, footer, locations and SEO reads from here.

const mapsUrl = (q) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const site = {
  name: "Yam Cha",
  fullName: "Yum Cha District",
  tagline: "The Pan-Asian Love Affair",
  intro: "A modern take on Chinese tea houses",
  since: 2017,
  localNames: { zh: "饮茶区", bn: "ইয়াম চা ডিস্ট্রিক্ট" },
  description:
    "Dim sum, tea and a full-course Pan-Asian fusion menu in Dhaka. Traditional favourites, house-made dumplings and a few secret recipes — since 2017.",
  email: "info@yumchadistrict.com",
  vatNote: "All prices are in BDT and include 5% VAT.",

  hours: [
    { days: "Saturday – Thursday", open: "12:00 PM", close: "11:00 PM" },
    { days: "Friday", open: "2:00 PM", close: "11:00 PM" },
  ],
  kitchenCloses: "10:30 PM",
  // 24h opening hours by weekday (0 = Sunday ... 5 = Friday, 6 = Saturday), Dhaka time
  schedule: {
    default: { open: 12, close: 23 },
    5: { open: 14, close: 23 },
  },
  timezone: "Asia/Dhaka",

  branches: [
    {
      id: "gulshan",
      name: "Gulshan",
      address: "Plot 60A, Road 131, Gulshan, Dhaka 1212",
      phone: "+8801756785722",
      phoneDisplay: "+880 1756-785722",
      facebook: "https://www.facebook.com/YCDGulshan",
      mapsUrl: mapsUrl("Yum Cha District, Plot 60A, Road 131, Gulshan, Dhaka 1212"),
    },
    {
      id: "dhanmondi",
      name: "Dhanmondi",
      address: "Level 4, Gawsia Twin Peak, 9/A Satmasjid Road, Dhanmondi, Dhaka 1209",
      phone: "+8801730944216",
      phoneDisplay: "+880 1730-944216",
      facebook: "https://www.facebook.com/YCDDMD",
      mapsUrl: mapsUrl("Yum Cha District, Gawsia Twin Peak, Satmasjid Road, Dhanmondi, Dhaka"),
    },
  ],

  brands: [
    { name: "Yum Cha District", line: "The Pan-Asian Love Affair", since: 2017 },
    { name: "Mamagocho", line: "Thai Fusion Restaurant", since: 2024, url: "https://mamagocho.com" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Your table", href: "/table" },
    { label: "Locations", href: "/#locations" },
    { label: "About", href: "/#about" },
    { label: "Brands", href: "/brands" },
  ],

  // Scrolling ticker strip (top of page + section dividers)
  ticker: [
    "Dim sum all day",
    "Gulshan · Dhanmondi",
    "Open 12 PM – 11 PM",
    "Kitchen closes 10:30 PM",
    "Since 2017",
    "Fire, steam & tea",
    "Secret recipes inside",
  ],
};

export default site;
