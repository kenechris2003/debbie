/**
 * Every project on the site lives here. Add one entry and it appears on /work,
 * in the filters, and at /work/<slug>.
 *
 * Rules: write only what a source file supports, list that file in
 * `sourceFiles` (never shown on the site), and leave a field out if unknown.
 */

export const categories = {
  social: "Social media management",
  design: "Carousel design",
  writing: "Long-form writing",
  launch: "Launches and leads",
} as const;

export type Category = keyof typeof categories;

export type EditedLine = {
  before: string;
  cut: string;
  add: string;
  after?: string;
};

export type Slide = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  sector: string;
  categories: Category[];
  /** Draft: written, publication not confirmed. Sample: designs shown, use not confirmed. */
  status: "Completed" | "Draft" | "Sample";
  summary: string;
  client: string;
  role?: string;
  tools: string[];
  timeline?: string;
  /** The project as one correction. Use `headline` when no honest one exists. */
  line?: EditedLine;
  headline?: string;
  challenge?: string;
  objectives?: string[];
  contributions: string[];
  deliverables: string[];
  approach?: string;
  implementation?: string;
  /** Measured results only. Anything without a number goes in `also`. */
  results: { stat: string; label: string }[];
  also: string[];
  lesson?: string;
  cover?: Slide;
  galleries?: { title: string; slides: Slide[] }[];
  links?: { label: string; href: string }[];
  sourceFiles: string[];
  featured?: boolean;
};

/** Numbers the files name-1.webp, name-2.webp and so on, one per description. */
function slides(path: string, alts: string[]): Slide[] {
  return alts.map((alt, i) => ({ src: `/work/${path}-${i + 1}.webp`, alt }));
}

export const projects: Project[] = [
  {
    slug: "numbers-with-nina",
    title: "Numbers With Nina",
    sector: "Personal brand, finance coaching",
    categories: ["social", "design"],
    status: "Completed",
    client: "Nina, investing and private money coach",
    role: "Social Media Manager and Operations Assistant",
    tools: ["Canva", "Instagram"],
    timeline: "Results measured within three months",
    summary:
      "Social media management, carousel design and operations support for a finance coach teaching stocks and investing.",
    line: {
      before: "Nina's feed cuts through with",
      cut: "noise",
      add: "plain, relatable money lessons",
      after: ".",
    },
    challenge:
      "Finance is a space where scepticism is high and the noise is overwhelming. The content had to simplify financial ideas and earn trust before it could earn engagement.",
    contributions: [
      "Created content that simplified financial ideas",
      "Built audience trust and consistent engagement",
      "Supported operations with administrative coordination and workflow systems",
    ],
    deliverables: ["Five educational carousels", "Instagram content", "Workflow systems for the founder"],
    approach:
      "Led with relatable content about stocks and investments: the myths people grew up with, the terms nobody explained, the questions to ask before buying.",
    implementation:
      "Watched what performed best and repeated it. Alongside the content, handled the behind-the-scenes work that keeps things from falling through the cracks while the founder focuses on what matters.",
    results: [
      { stat: "150K+", label: "impressions within three months" },
      { stat: "8K+", label: "engagements" },
    ],
    also: [],
    cover: {
      src: "/work/numbers-with-nina/investing-myths-1.webp",
      alt: "Carousel cover: 6 investing myths that are keeping you broke",
    },
    galleries: [
      {
        title: "6 investing myths that are keeping you broke",
        slides: slides("numbers-with-nina/investing-myths", [
          "Cover: 6 investing myths that are keeping you broke",
          "Myth 1: I'll start investing when I have more money",
          "Myth 2: I need to time the market perfectly",
          "Myth 3: If it's risky, it's not for me",
          "Myth 4: I'll lose everything if the market crashes",
          "Myth 5: I'll understand everything before I start",
          "Myth 6: Investing is for people with financial discipline",
          "Closing slide: the hardest part is letting go of what you thought was safe. Which one resonated most?",
        ]),
      },
      {
        title: "Before you invest in stocks, read this",
        slides: slides("numbers-with-nina/before-you-invest", [
          "Cover: Before you invest in stocks, read this",
          "Investing without understanding risk is gambling",
          "Know the difference: trading versus long-term investing",
          "Do you understand what the company actually does?",
          "What problem does it solve?",
          "Smart investing is boring and that's exactly the point",
          "Closing slide: if you're ready to invest smartly, comment Invest",
        ]),
      },
      {
        title: "Money myths we believed for way too long",
        slides: slides("numbers-with-nina/money-myths", [
          "Cover: Money myths we believed for way too long",
          "Myth 1: Talking about money is rude",
          "Myth 2: Save what's left after spending",
          "Myth 3: Debt is just a part of life",
          "Myth 4: Investing is for rich people",
          "Myth 5: A good job means you're financially secure",
          "Myth 6: Wanting more money is greedy",
          "Closing slide: Which myth hit the hardest?",
        ]),
      },
      {
        title: "5 financial terms every woman should know",
        slides: slides("numbers-with-nina/financial-terms", [
          "Cover: 5 financial terms every woman should know",
          "Term 1, net worth: what you own minus what you owe",
          "Term 2, compound interest: your money earns money, then that money earns money too",
          "Term 3, inflation: your money can buy less over time",
          "Term 4, asset: something you own that has value and may help build wealth",
          "Term 5, passive income: money you earn without directly trading every hour for it",
          "Closing slide: which one did you understand properly for the first time today?",
        ]),
      },
      {
        title: "Investing secrets no one will ever tell you",
        slides: slides("numbers-with-nina/investing-secrets", [
          "Cover: Investing secrets no one will ever tell you",
          "Secret 1: A great company can still be a terrible investment",
          "Secret 2: Risk is not the same as volatility",
          "Secret 3: Sometimes, doing nothing is the move",
          "Secret 4: Great investors know what they don't know",
        ]),
      },
    ],
    links: [{ label: "Numbers With Nina on Instagram", href: "https://www.instagram.com/numberswithnina" }],
    sourceFiles: [
      "Social Media Pages Handled.pdf, p. 1, item 2",
      "Graphics/Carousel 2.pdf",
      "Graphics/Carousel 3 .pdf",
      "Graphics/Carousel 4 .pdf",
      "Graphics/Carousel 7.pdf",
      "Graphics/Carousel 8.pdf",
    ],
    featured: true,
  },
  {
    slug: "true-women-foundation",
    categories: ["social"],
    status: "Completed",
    client: "True Women Foundation",
    role: "Social Media Manager",
    tools: ["Canva", "Instagram"],
    timeline: "Impression growth measured over two months",
    deliverables: ["Instagram page redesign", "Weekly content calendar", "Canva template library", "Carousels, Reels covers and Stories", "Short-form video edits"],
    links: [{ label: "True Women Foundation on Instagram", href: "https://www.instagram.com/truewomenfoundation" }],
    sourceFiles: ["Social Media Pages Handled.pdf, p. 2, item 3", "Existing website copy"],
    featured: true,
    title: "True Women Foundation",
    sector: "UK-based non-profit, women's empowerment",
    summary: "Turning advocacy into a visible, recognisable brand.",
    line: {
      before: "The foundation's Instagram ran on",
      cut: "irregular posting",
      add: "weekly themes and one shared look",
      after: ".",
    },
    challenge:
      "The foundation's Instagram had no visual consistency, irregular posting, and an engagement rate that didn't reflect the quality of their work on the ground.",
    objectives: [
      "Increase brand visibility and audience reach",
      "Establish a consistent visual identity and voice",
      "Grow meaningful community engagement",
    ],
    contributions: [
      "Redesigned the Instagram page to align with brand voice, colours and messaging",
      "Created carousel designs and visual assets in Canva",
      "Edited short-form videos to improve reach",
      "Collaborated with influential women to expand audience reach",
      "Maintained a consistent, cohesive content grid",
    ],
    approach:
      "Led with storytelling over promotion, spotlighting real women, real impact. Built a visual system that felt warm and credible rather than institutional, and scheduled content around community conversation moments.",
    implementation:
      "Ran a full page audit, rebuilt the content calendar around weekly themes, and introduced a Canva template library so the brand's visuals stayed consistent across all formats: carousels, Reels covers and Stories.",
    results: [
      { stat: "+22%", label: "visibility" },
      { stat: "+15%", label: "engagement" },
      { stat: "2,000", label: "content impressions, up from 30 in two months" },
    ],
    also: ["A reliable brand identity established"],
    lesson:
      "NGOs often underestimate how much a cohesive visual identity signals credibility to donors and partners. The next step here is building an email list to own the audience off-platform.",
  },
  {
    slug: "testimony-sonowo",
    title: "Testimony Sonowo",
    sector: "Personal brand, remote work",
    categories: ["social"],
    status: "Completed",
    client: "Testimony Sonowo",
    role: "Social Media Manager",
    tools: ["Instagram", "LinkedIn", "WhatsApp"],
    summary:
      "Daily Instagram and LinkedIn content for a personal brand about remote work, digital skills and social media management.",
    line: {
      before: "Reach came from",
      cut: "static posts",
      add: "Reels and memes people wanted to share",
      after: ".",
    },
    contributions: [
      "Created daily content for Instagram and LinkedIn",
      "Managed a WhatsApp community of people starting out in remote work",
    ],
    deliverables: ["Daily Instagram and LinkedIn content", "Educational Reels", "Meme-style posts", "WhatsApp community management"],
    approach:
      "Focused the content on remote work advocacy, digital skills and social media management, then compared how each format performed.",
    implementation:
      "Reels and meme-style posts consistently outperformed static and carousel content. The audience responded most strongly to formats that were relatable and easy to share.",
    results: [
      { stat: "113K+", label: "impressions on the top meme post" },
      { stat: "17–18K", label: "average impressions on educational Reels" },
    ],
    also: [],
    links: [{ label: "Testimony Sonowo on Instagram", href: "https://www.instagram.com/i.am.testimonysonowo" }],
    sourceFiles: ["Social Media Pages Handled.pdf, p. 2, item 4"],
    featured: true,
  },
  {
    slug: "us-law-firm",
    categories: ["launch", "social"],
    status: "Completed",
    client: "US law firm (name withheld)",
    role: "Social Media Marketer",
    tools: ["Instagram", "Pinterest", "YouTube", "Bluesky", "Reddit"],
    deliverables: ["Weekly content-to-sales briefing", "Enquiry tracking system", "Response templates", "Platform-specific content"],
    featured: true,
    // The previous portfolio, the earlier site ("B2B SaaS") and the Drive file describe one job.
    // The profile linked in Drive was unavailable on 31 December 2026, so there is no link.
    sourceFiles: ["Social Media Pages Handled.pdf, p. 1, item 1", "Previous portfolio, project 01", "Existing website copy"],
    title: "US law firm",
    sector: "Legal services, immigration",
    summary:
      "Social media and lead support for an immigration law firm, connecting its content to the enquiries its sales team follows up.",
    line: {
      before: "Sales and content were working",
      cut: "in silos",
      add: "from the same weekly briefing",
      after: ".",
    },
    challenge:
      "The sales and content teams were working in silos, with no clear handoff between social engagement and inbound leads. Content was being produced but not moving people into the pipeline.",
    objectives: [
      "Align content output with inbound lead generation",
      "Improve response times and lead tracking across platforms",
      "Establish a feedback loop between marketing and sales",
    ],
    contributions: [
      "Managed content creation across Instagram, Pinterest, YouTube, Bluesky and Reddit",
      "Handled daily responses across social platforms and website inquiries",
      "Worked with the video editors and sales team to keep every platform consistent",
      "Helped manage the website",
      "Tracked and reported inbound inquiries and engagement metrics",
    ],
    approach:
      "Treated every inbound enquiry as a live signal about messaging gaps. Built a simple tracking system that let the sales team see which content was driving enquiries, so they could follow up with context.",
    implementation:
      "Introduced a weekly content-to-sales briefing. Standardised response templates that were warm and on-brand, not robotic. Created platform-specific content variations rather than cross-posting the same asset everywhere.",
    results: [
      { stat: "10–15", label: "inbound leads a day" },
      { stat: "73.7K", label: "impressions" },
      { stat: "30K", label: "reach" },
    ],
    also: [
      "Faster response times and lead tracking",
      "Stronger alignment between content and sales",
    ],
    lesson:
      "Most B2B teams treat social as a broadcast channel. The real leverage is in the comments and DMs. That's where buying intent signals surface first, and they're almost always missed.",
  },
  {
    slug: "luxe-tribes",
    title: "Luxe Tribes",
    sector: "Group travel",
    categories: ["design"],
    status: "Completed",
    client: "Luxe Tribes",
    tools: ["Canva"],
    summary:
      "A seven-slide storytelling carousel that sells a girls' trip through how it feels, not where it goes.",
    line: {
      before: "The best trips are about",
      cut: "where you go",
      add: "the moments you collect",
      after: ".",
    },
    contributions: ["Designed a storytelling carousel"],
    deliverables: ["One seven-slide Instagram carousel"],
    approach:
      "The slides follow the traveller, not the itinerary: the excitement of booking, experiences worth retelling, peace of mind, community, then comfort and confidence.",
    implementation:
      "Each slide pairs one promise with one photograph, and the last slide asks for one thing: book now, through the link in bio.",
    results: [],
    also: [],
    cover: {
      src: "/work/luxe-tribes/girls-trip-5.webp",
      alt: "Carousel slide: a community that makes every trip better, over a group of women in traditional Korean dress",
    },
    galleries: [
      {
        title: "This is what your next girls trip could look and feel like",
        slides: slides("luxe-tribes/girls-trip", [
          "Cover: This is what your next girls trip could look and feel like",
          "Excitement from the moment you book",
          "Experiences you'll talk about for years",
          "Peace of mind while you truly unwind",
          "A community that makes every trip better",
          "Travel with confidence and comfort",
          "Closing slide: your next unforgettable girls trip starts here. Book now",
        ]),
      },
    ],
    sourceFiles: ["Graphics/Carousel - Travel Storytelling.pdf"],
  },
  {
    slug: "routelift-articles",
    title: "RouteLift articles",
    sector: "Logistics technology, Nigeria",
    categories: ["writing"],
    status: "Draft",
    client: "RouteLift",
    tools: ["Google Docs"],
    summary:
      "Two long-form articles for small business owners in Nigeria, written for the delivery company RouteLift.",
    line: {
      before: "Slow sales call for",
      cut: "blame",
      add: "better systems",
      after: ".",
    },
    challenge:
      "Online sellers are already chasing customers, posting and managing payments. The articles had to be useful to them first, and introduce RouteLift's WhatsApp delivery assistant second.",
    contributions: ["Wrote both articles"],
    deliverables: ["6 Ways to Increase Online Sales", "Smart Business Owners Don't Joke with Logistics"],
    approach:
      "The first article separates marketing, which brings people in, from sales, which turns them into customers. It then works through six fixes, from social proof to a leaking sales funnel.",
    implementation:
      "The second compares chasing riders by phone with booking a delivery in one WhatsApp message, using a small fashion brand as the worked example. Both end with the product as a next step, not an interruption.",
    results: [],
    also: [],
    cover: {
      src: "/work/routelift-articles/smart-business-owners-logistics-page-1.webp",
      alt: "First page of the article draft Smart Business Owners Don't Joke with Logistics",
    },
    galleries: [
      {
        title: "Pages from the drafts",
        slides: [
          {
            src: "/work/routelift-articles/smart-business-owners-logistics-page-1.webp",
            alt: "Smart Business Owners Don't Joke with Logistics, page 1: the introduction and the shift from manual stress to smart fulfilment",
          },
          {
            src: "/work/routelift-articles/increase-online-sales-page-3.webp",
            alt: "6 Ways to Increase Online Sales, page 3: speaking to the right people, using social proof and giving a reason to buy now",
          },
        ],
      },
    ],
    sourceFiles: ["Writing (Long-form content)/Blog 1.pdf", "Writing (Long-form content)/Blog 2.pdf"],
  },
  {
    slug: "solene-eleve-events",
    title: "Solène and Elevé Events",
    sector: "Events",
    categories: ["design"],
    status: "Sample",
    client: "Solène and Elevé Events",
    tools: ["Canva"],
    summary:
      "Carousel designs for two event brands: a 30th birthday concept for Solène and a guest-spotting post for Elevé Events.",
    headline: "Every event has these guests. Which one are you?",
    contributions: ["Designed carousel slides for two event brands"],
    deliverables: ["Solène: 30th birthday carousel cover", "Elevé Events: guest types carousel, three slides shown"],
    approach:
      "For Elevé Events, the slides skip the decor and describe guests everyone has met: the one who arrives 40 minutes early, the one who finds the best-lit spot in four seconds, the one who never leaves the food table.",
    results: [],
    also: [],
    cover: {
      src: "/work/solene-eleve-events/solene-30th-birthday-1.webp",
      alt: "Carousel cover for Solène: a 30th birthday party",
    },
    galleries: [
      {
        title: "Solène: a 30th birthday party",
        slides: slides("solene-eleve-events/solene-30th-birthday", [
          "Cover: If you gave us the Solène for a 30th birthday party. Here are 3 completely different directions we'd take",
        ]),
      },
      {
        title: "Elevé Events: every event has these guests",
        // Source pages 1 and 4 are left out: page 1 has a wording slip ("Every event
        // has 6 these guests") and page 4 repeats page 3's caption by mistake.
        slides: slides("solene-eleve-events/eleve-event-guests", [
          "The one who arrives 40 minutes early",
          "The one who finds the best-lit spot in four seconds",
          "The one who never leaves the food table",
        ]),
      },
    ],
    sourceFiles: ["Graphics/Carousel 5.pdf", "Graphics/Carousel 6.pdf"],
  },
  {
    slug: "personal-brands",
    categories: ["social"],
    status: "Completed",
    client: "Several professionals in Nigeria and the US",
    role: "Social Media Manager",
    tools: ["Canva", "LinkedIn", "Instagram", "WhatsApp"],
    deliverables: ["Positioning sessions", "Rewritten LinkedIn profiles", "Content calendars", "First 30 days of content"],
    sourceFiles: ["Existing website copy"],
    title: "Personal Brand Portfolio",
    sector: "Personal branding, LinkedIn",
    summary: "Turning professionals into recognisable thought leaders.",
    line: {
      before: "Their LinkedIn profiles read like",
      cut: "CVs",
      add: "the people behind them",
      after: ".",
    },
    challenge:
      "Multiple clients had strong careers but invisible online presences. Their LinkedIn profiles read like CVs, not brands, and they were missing connection and opportunity as a result.",
    objectives: [
      "Create authentic personal brand presences that reflect each client's voice",
      "Increase profile visibility and meaningful connections",
      "Build content systems clients can sustain independently",
    ],
    contributions: [
      "Designed carousels and visual content using Canva",
      "Optimised content strategy using performance analytics",
      "Managed and engaged communities across Instagram and WhatsApp",
      "Maintained consistent posting and brand messaging",
    ],
    approach:
      "Led with the person, not the profession. Built positioning around each client's specific story, extracted their real opinions on their industry, and translated those into content formats audiences actually share.",
    implementation:
      "Conducted positioning sessions to uncover what made each client distinctive. Rewrote profiles from scratch, built a content calendar around three content pillars, and produced the first 30 days of content to establish momentum.",
    results: [
      { stat: "+33%", label: "impressions" },
      { stat: "21K+", label: "views on one meme post" },
      { stat: "+12%", label: "followers" },
    ],
    also: [],
    lesson:
      "Personal brand content works best when it reflects genuine perspective, not polished self-promotion. The highest-performing pieces were always the ones that said something specific, even if it risked being disagreed with.",
  },
  {
    slug: "logistics-app-launch",
    categories: ["launch", "writing"],
    status: "Completed",
    client: "Logistics brand in Lagos, Nigeria (name withheld)",
    role: "Content Marketer",
    tools: ["Email", "Webinars", "Social media", "Blog"],
    timeline: "Six-week content calendar",
    deliverables: ["Six-week content calendar", "Email onboarding sequence", "Two live webinars", "Blog, web and social content"],
    sourceFiles: ["Existing website copy"],
    title: "Logistics App Launch",
    sector: "Logistics app, Lagos",
    summary:
      "Generating real signups for a product launch with no existing audience.",
    line: {
      before: "The app was launching with",
      cut: "zero community",
      add: "a six-week plan and two live webinars",
      after: ".",
    },
    challenge:
      "The app was launching with strong functionality but zero community and no content infrastructure. The team needed to generate awareness, educate users, and drive signups across multiple channels simultaneously.",
    objectives: [
      "Drive app signups from content and community efforts",
      "Build pre-launch awareness across social and email",
      "Educate the market on the app's core value proposition",
    ],
    contributions: [
      "Collaborated with the marketing lead and designer on campaign execution",
      "Created content for social media, blog articles, website pages and email marketing",
      "Co-hosted webinars to drive awareness and educate users",
      "Engaged and nurtured the brand's community pre- and post-launch",
    ],
    approach:
      "Built a launch arc from curiosity to conversion. Teaser content built anticipation before launch. Webinars gave prospects a live reason to trust the product. Email sequences nurtured the warm leads.",
    implementation:
      "Mapped a 6-week content calendar across four channels. Wrote the email onboarding sequence, scripted and co-hosted two webinars, and produced social content that walked audiences through how the app solved a specific pain point.",
    results: [
      { stat: "50+", label: "app signups from the campaign" },
      { stat: "30+", label: "active webinar attendees" },
    ],
    also: ["Positive early-user testimonials"],
    lesson:
      "For product launches with no existing audience, webinars consistently outperform passive content because they let people ask questions in real time: the trust conversion is much faster.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
