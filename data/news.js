// Press coverage + house news. Summaries are written in our own words.
// type: "press" (links out to an article) | "news" (our own announcement)

export const news = [
  {
    id: "bdnews24-dumplings",
    type: "press",
    outlet: "bdnews24.com",
    title: "Three of Dhaka's best dumpling spots",
    summary:
      "Named as the place that made dim sum popular in Dhaka — with the wonton in chili oil and prawn & cream cheese rangoon called out as favourites.",
    date: "2023-07-22",
    url: "https://bdnews24.com/stripe/c51qj02f7m",
    brand: "ycd",
  },
  {
    id: "tbs-dhanmondi-interior",
    type: "press",
    outlet: "The Business Standard",
    title: "Yum Cha District: Implementing a retro-modernistic layout",
    summary:
      "A look inside the Dhanmondi outlet — rope partitions, painted Windsor chairs, a long family table and a garden veranda.",
    date: null,
    url: "https://www.tbsnews.net/node/565406",
    brand: "ycd",
  },
  {
    id: "tbs-mamagocho",
    type: "press",
    outlet: "The Business Standard",
    title: "Battle of the Thai Titans: Boho vs. Mamagocho",
    summary: "A side-by-side taste test of two of the city's newer Thai spots, including our sister restaurant Mamagocho.",
    date: null,
    url: "https://www.tbsnews.net/node/897841",
    brand: "mamagocho",
  },
];

export const formatNewsDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : null;
