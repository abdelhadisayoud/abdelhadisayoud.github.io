// Case studies. Every fact here comes from the project's code or from you.
// Anything still missing is marked TODO(you).

export type Screenshot = { src: string; alt: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  kind: string; // "Freelance", "Personal project", ...
  year: string;
  summary: string; // one line, shown on the card and at the top of the page
  problem: string[];
  solution: {
    intro: string;
    features: string[];
  };
  process: { title: string; body: string }[];
  stack: string[];
  screenshots: Screenshot[];
  // The screenshot shown on the home page folder (one of the srcs above).
  cover: string;
  links: { label: string; href: string }[];
  // YouTube or Loom link to the walkthrough. Leave null until it's recorded:
  // the page then shows a "coming soon" slot instead of the player.
  video: string | null;
};

export const projects: Project[] = [
  {
    slug: "elaila-crafts",
    title: "Elaila Crafts",
    kind: "Freelance",
    year: "2026",
    summary:
      "An online store with cash-on-delivery checkout for a handmade crafts brand that sells through Instagram and TikTok.",
    problem: [
      "Elaila Crafts makes handmade keychains, charms and stickers and sells them through Instagram and TikTok, and it needed a store of its own.",
      "Selling in Algeria comes with specific constraints. Most customers pay cash on delivery, so the checkout can't rely on card payment. Delivery prices depend on the wilaya and on whether the parcel goes to the door or to a stop-desk. Handmade items come in small quantities, so the store must never sell something that's already gone.",
    ],
    solution: {
      intro:
        "I built a full-stack store in Next.js with PostgreSQL. Customers browse, pick options, and order in one form, without creating an account. The owner runs everything from an admin dashboard: products, stock, delivery prices and orders.",
      features: [
        "Catalog with categories, product options (colour, model…) and per-variant stock",
        "Cash-on-delivery checkout: wilaya and commune, home or stop-desk delivery, price calculated from both",
        "Stock checked and reserved at order time, so two customers can't buy the last item",
        "Order pipeline in the dashboard: pending, confirmed, shipped, delivered, returned, cancelled",
        "New-order alerts in the dashboard and CSV export of confirmed orders",
        "Delivery prices per wilaya, home and stop-desk, editable in bulk",
        "Customer photo reviews, homepage banner and testimonials managed from the dashboard",
        "Arabic (right-to-left) and English storefront",
        "Spam protection on orders and reviews",
      ],
    },
    process: [
      {
        title: "Data model first",
        body: "I started with the Drizzle schema: products with options, option values and variants (each variant has its own SKU and stock), orders and order items, and the wilaya / commune / stop-desk tables seeded from a JSON file of Algerian communes. Orders store the price at purchase, so editing a product later never changes an old order. An index on status and date keeps the admin order list fast as it grows.",
      },
      {
        title: "A checkout built for cash on delivery",
        body: "No account and no payment step: a single form with name, phone number (plus an optional second one), wilaya, commune and delivery type. The server recalculates every price from the database instead of trusting the cart. Stock is taken inside a database transaction with a conditional update (stock ≥ quantity), so if two people order the last piece at the same moment, only one order goes through.",
      },
      {
        title: "Limits that survive a redeploy",
        body: "Fake COD orders cost the seller a delivery fee each, so orders are limited per IP and per phone number. I stored the counters in PostgreSQL rather than in memory: they survive restarts and redeploys. Each check is one atomic upsert. If the database fails, the check lets the order through, because blocking a real customer is worse than letting one spam order in.",
      },
      {
        title: "Images I control",
        body: "Product photos are uploaded through the dashboard and stored outside public/, on a volume that survives redeploys. Next's built-in image optimizer sometimes hung on one photo size, which made every visitor wait. I replaced it with a small route that resizes with sharp, serves WebP, has a time limit, caches the result, and falls back to the original photo on any error.",
      },
      {
        title: "From Vercel to a self-hosted setup",
        body: "The store first went live on Vercel with a Neon PostgreSQL database. I then moved it to a Linux VPS running Coolify, with PostgreSQL self-hosted next to the app, to cut hosting costs and get full control over the setup. The app ships as a Docker image. Database migrations run on startup, photos live on a persistent volume, and a git push triggers a rebuild. The trade-off: backups, updates and uptime are no longer handled by a provider, so I wrote a step-by-step deployment and backup guide.",
      },
      {
        title: "Versioned migrations once real orders existed",
        body: "Early on I pushed schema changes straight to the database. Once the store had real data, I switched to versioned SQL migrations that I review and commit, with a one-time baseline for the existing database.",
      },
    ],
    stack: [
      "Next.js (App Router, Server Actions)",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Tailwind CSS",
      "Zod",
      "sharp",
      "Docker",
      "Coolify",
    ],
    screenshots: [
      { src: "/screenshots/elaila-crafts/home.webp", alt: "Elaila Crafts storefront home page", caption: "Storefront home page (English version; Arabic is the default)" },
      { src: "/screenshots/elaila-crafts/catalog.webp", alt: "Elaila Crafts categories and best sellers", caption: "Categories and best sellers" },
      { src: "/screenshots/elaila-crafts/product.webp", alt: "Elaila Crafts product page where several designs can be ordered at once", caption: "Product page: pick one or more designs, with live stock" },
      { src: "/screenshots/elaila-crafts/checkout.webp", alt: "Elaila Crafts checkout with wilaya, commune, home or stop-desk delivery and cash on delivery", caption: "Checkout: wilaya and commune, home or stop-desk price, cash on delivery" },
    ],
    cover: "/screenshots/elaila-crafts/checkout.webp",
    links: [{ label: "Visit the store", href: "https://elailacrafts.store" }],
    video: null, // TODO(you): YouTube or Loom link to the walkthrough
  },
  {
    slug: "autochats",
    title: "AutoChats",
    kind: "Personal project",
    year: "2026",
    summary:
      "A self-hosted tool that answers Instagram comments and DMs from keyword rules, ManyChat-style.",
    problem: [
      "A common way to sell on Instagram is to ask people to comment a keyword, \"price\" for example, and then send each of them the details in a DM. Doing it by hand means a public reply and a private message for every comment. When a post gets attention, the comments pile up faster than you can answer them.",
      "I make content for social media and wanted this for my own Instagram account, running on my own server, and working within Meta's rules: one private reply per comment, within 7 days, and a capped number of messages per hour.",
    ],
    solution: {
      intro:
        "AutoChats watches comments and DMs on an Instagram professional account and answers them from rules set in a small web dashboard. Someone comments the keyword; they get a public reply under their comment and a DM with the message and an optional link button.",
      features: [
        "Rules triggered by comments, DMs or both, matching a keyword, an exact message or anything",
        "Keyword matching that ignores case, accents and Arabic diacritics, and matches Arabic prefixes (السعر matches سعر)",
        "Rules limited to specific posts or reels by pasting their links",
        "Works with Instagram and Facebook posts",
        "Random public reply from a list, so replies don't all look the same",
        "DM templates with the person's name and an optional link button",
        "\"Followers only\" mode: the link is sent once the person follows the account",
        "Once-per-person option, so nobody gets the same DM twice on a post",
        "Sending queue that respects Meta's limits and survives restarts",
        "Dashboard with login, activity log, a dry-run mode and a box to test a message against the rules",
      ],
    },
    process: [
      {
        title: "No framework, one dependency",
        body: "The server uses Node's built-in http module, and the dashboard is a single static HTML page. The only package is the PostgreSQL driver. That keeps the Docker image small and leaves very little third-party code to trust. The cost: I wrote routing, sessions, CSRF checks and security headers myself.",
      },
      {
        title: "A queue designed around Meta's rules",
        body: "Meta allows 750 private replies per hour per Instagram account. Every comment and DM goes into a saved queue. Public replies go out first, then DMs, paced at 700 per hour to stay under the limit. If Meta answers \"too many requests\", that kind of message pauses with growing delays (30 s, 1 min, 2 min… up to 15 min) and resumes on its own. A step that was sent is never sent again, and waiting jobs survive restarts.",
      },
      {
        title: "Webhooks, with polling as a backup",
        body: "Webhooks make replies instant, but they can be missed. So the app also reads the latest comments and DMs every 20 seconds and handles anything new. For local development it can open a Cloudflare tunnel and register that address with Meta as the webhook URL on startup.",
      },
      {
        title: "Same code, two storage modes",
        body: "Locally, rules and state are saved in JSON files, so it runs with nothing else installed. In production, setting DATABASE_URL switches storage to PostgreSQL (one table, created automatically). A cleanup job runs every hour so the activity log, the queue and the duplicate-protection memory never grow without limit.",
      },
      {
        title: "Locked down before going online",
        body: "Every webhook must carry Meta's signature or it is rejected. The dashboard has a login with lockout after repeated wrong passwords, per-IP rate limits and a strict Content-Security-Policy. The build script copies only the app files and scans them for real keys before anything is deployed.",
      },
      {
        title: "Deployed with Coolify",
        body: "It runs as a Docker container deployed with Coolify, with its own PostgreSQL database and user, behind a custom domain. The fixed HTTPS address is registered with Meta as the webhook URL, so no tunnel is needed in production.",
      },
    ],
    stack: ["Node.js (built-in http, no framework)", "JavaScript (ES modules)", "PostgreSQL", "Meta Graph API (Instagram)", "Docker", "Coolify"],
    screenshots: [
      { src: "/screenshots/autochats/editor.webp", alt: "AutoChats rule editor with a live preview of the public reply and the DM", caption: "Rule editor with a live preview of the reply and the DM" },
      { src: "/screenshots/autochats/rules.webp", alt: "AutoChats dashboard listing keyword rules", caption: "Rules, checked top to bottom (demo data, dry-run mode)" },
      { src: "/screenshots/autochats/tester.webp", alt: "AutoChats tester matching an Arabic comment to the price rule", caption: "Tester: the Arabic comment \"شحال السعر؟\" matches the keyword سعر" },
    ],
    cover: "/screenshots/autochats/editor.webp",
    links: [], // TODO(you): add the live URL if you want it public, e.g. { label: "Live app", href: "https://..." }
    video: null, // TODO(you): YouTube or Loom link to the walkthrough
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

// What the browser frame around a screenshot shows as the address.
export function addressOf(p: Project) {
  return p.links[0]?.href.replace(/^https?:\/\//, "").replace(/\/$/, "") ?? `${p.title} · dashboard`;
}
