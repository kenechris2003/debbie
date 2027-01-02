/**
 * Proof of work from the shared "Content & Projects" Google Drive folder.
 * `source` names the Drive file behind each entry and is never shown on the site.
 * Add only what a source file supports.
 */
export type Account = {
  name: string;
  role: string;
  stat: string;
  statLabel: string;
  more?: string;
  detail: string;
  href?: string;
  source: string;
};

export type Piece = {
  title: string;
  client: string;
  kind: string;
  /** Path under /public/work, without "-1.webp". */
  path?: string;
  slides: { alt: string; src?: string }[];
  /** Slides fanned on the card, front one first. */
  peek?: number[];
  source: string;
};

export const accounts: Account[] = [
  {
    name: "Numbers With Nina",
    role: "Social Media Manager and Operations Assistant",
    stat: "150K+",
    statLabel: "impressions within three months",
    more: "8K+ engagements",
    detail: "Relatable content that simplified stocks and investing, built audience trust and kept engagement consistent.",
    href: "https://www.instagram.com/numberswithnina",
    source: "Social Media Pages Handled.pdf, p. 1, item 2",
  },
  {
    name: "Testimony Sonowo",
    role: "Social Media Manager",
    stat: "113K+",
    statLabel: "impressions on the top meme post",
    more: "17–18K average impressions on educational Reels",
    detail: "Daily Instagram and LinkedIn content about remote work and digital skills, plus a WhatsApp community.",
    href: "https://www.instagram.com/i.am.testimonysonowo",
    source: "Social Media Pages Handled.pdf, p. 2, item 4",
  },
  {
    name: "US law firm",
    role: "Social Media Marketer",
    stat: "73.7K",
    statLabel: "impressions",
    more: "30K reach",
    detail: "Consistent publishing and engagement across an immigration law firm's platforms, working with video editors and sales.",
    // Name and link left out: the profile in the source file is no longer available.
    source: "Social Media Pages Handled.pdf, p. 1, item 1",
  },
  {
    name: "True Women Foundation",
    role: "Social Media Manager",
    stat: "2,000",
    statLabel: "content impressions, up from 30 in two months",
    detail: "Social media for a UK-based women's empowerment non-profit.",
    href: "https://www.instagram.com/truewomenfoundation",
    source: "Social Media Pages Handled.pdf, p. 2, item 3",
  },
];

export const pieces: Piece[] = [
  {
    title: "6 investing myths that are keeping you broke",
    client: "Numbers With Nina",
    kind: "Carousel",
    path: "numbers-with-nina/investing-myths",
    slides: [
      { alt: "Cover: 6 investing myths that are keeping you broke" },
      { alt: "Myth 1: I'll start investing when I have more money" },
      { alt: "Myth 2: I need to time the market perfectly" },
      { alt: "Myth 3: If it's risky, it's not for me" },
      { alt: "Myth 4: I'll lose everything if the market crashes" },
      { alt: "Myth 5: I'll understand everything before I start" },
      { alt: "Myth 6: Investing is for people with financial discipline" },
      { alt: "Closing slide: the hardest part is letting go of what you thought was safe" },
    ],
    source: "Graphics/Carousel 2, 3, 4, 7 and 8.pdf",
  },
  {
    title: "Your next girls trip",
    client: "Luxe Tribes",
    kind: "Carousel",
    path: "luxe-tribes/girls-trip",
    slides: [
      { alt: "Cover: This is what your next girls trip could look and feel like" },
      { alt: "Excitement from the moment you book" },
      { alt: "Experiences you'll talk about for years" },
      { alt: "Peace of mind while you truly unwind" },
      { alt: "A community that makes every trip better" },
      { alt: "Travel with confidence and comfort" },
      { alt: "Closing slide: your next unforgettable girls trip starts here. Book now" },
    ],
    peek: [4, 0, 1],
    source: "Graphics/Carousel - Travel Storytelling.pdf",
  },
  {
    title: "5 financial terms every woman should know",
    client: "Numbers With Nina",
    kind: "Carousel",
    path: "numbers-with-nina/financial-terms",
    slides: [
      { alt: "Cover: 5 financial terms every woman should know" },
      { alt: "Term 1, net worth: what you own minus what you owe" },
      { alt: "Term 2, compound interest: your money earns money, then that money earns money too" },
      { alt: "Term 3, inflation: your money can buy less over time" },
      { alt: "Term 4, asset: something you own that has value and may help build wealth" },
      { alt: "Term 5, passive income: money you earn without directly trading every hour for it" },
      { alt: "Closing slide: which one did you understand properly for the first time today?" },
    ],
    source: "Graphics/Carousel 2, 3, 4, 7 and 8.pdf",
  },
  {
    title: "Money myths we believed for way too long",
    client: "Numbers With Nina",
    kind: "Carousel",
    path: "numbers-with-nina/money-myths",
    slides: [
      { alt: "Cover: Money myths we believed for way too long" },
      { alt: "Myth 1: Talking about money is rude" },
      { alt: "Myth 2: Save what's left after spending" },
      { alt: "Myth 3: Debt is just a part of life" },
      { alt: "Myth 4: Investing is for rich people" },
      { alt: "Myth 5: A good job means you're financially secure" },
      { alt: "Myth 6: Wanting more money is greedy" },
      { alt: "Closing slide: Which myth hit the hardest?" },
    ],
    source: "Graphics/Carousel 2, 3, 4, 7 and 8.pdf",
  },
  {
    title: "Before you invest in stocks, read this",
    client: "Numbers With Nina",
    kind: "Carousel",
    path: "numbers-with-nina/before-you-invest",
    slides: [
      { alt: "Cover: Before you invest in stocks, read this" },
      { alt: "Investing without understanding risk is gambling" },
      { alt: "Know the difference: trading versus long-term investing" },
      { alt: "Do you understand what the company actually does?" },
      { alt: "What problem does it solve?" },
      { alt: "Smart investing is boring and that's exactly the point" },
      { alt: "Closing slide: if you're ready to invest smartly, comment Invest" },
    ],
    source: "Graphics/Carousel 2, 3, 4, 7 and 8.pdf",
  },
  {
    title: "Investing secrets no one will ever tell you",
    client: "Numbers With Nina",
    kind: "Carousel",
    path: "numbers-with-nina/investing-secrets",
    slides: [
      { alt: "Cover: Investing secrets no one will ever tell you" },
      { alt: "Secret 1: A great company can still be a terrible investment" },
      { alt: "Secret 2: Risk is not the same as volatility" },
      { alt: "Secret 3: Sometimes, doing nothing is the move" },
      { alt: "Secret 4: Great investors know what they don't know" },
    ],
    source: "Graphics/Carousel 2, 3, 4, 7 and 8.pdf",
  },
  {
    title: "Event carousels",
    client: "Solène and Elevé Events",
    kind: "Design samples",
    slides: [
      { src: "solene-eleve-events/solene-30th-birthday-1.webp", alt: "Solène cover: 3 different directions for a 30th birthday party" },
      { src: "solene-eleve-events/eleve-event-guests-1.webp", alt: "Elevé Events: the one who arrives 40 minutes early" },
      { src: "solene-eleve-events/eleve-event-guests-2.webp", alt: "Elevé Events: the one who finds the best-lit spot in four seconds" },
      { src: "solene-eleve-events/eleve-event-guests-3.webp", alt: "Elevé Events: the one who never leaves the food table" },
    ],
    peek: [0, 2, 1],
    // Source pages 1 and 4 of Carousel 6 are left out because of wording slips.
    source: "Graphics/Carousel 5.pdf and Carousel 6.pdf",
  },
  {
    title: "Two articles for small business owners",
    client: "RouteLift",
    kind: "Article drafts",
    slides: [
      { src: "routelift-articles/smart-business-owners-logistics-page-1.webp", alt: "Smart Business Owners Don't Joke with Logistics, page 1" },
      { src: "routelift-articles/increase-online-sales-page-3.webp", alt: "6 Ways to Increase Online Sales, page 3" },
    ],
    peek: [0, 1],
    source: "Writing (Long-form content)/Blog 1.pdf and Blog 2.pdf",
  },
];

export const slideSrc = (piece: Piece, i: number) =>
  `/work/${piece.slides[i].src ?? `${piece.path}-${i + 1}.webp`}`;
