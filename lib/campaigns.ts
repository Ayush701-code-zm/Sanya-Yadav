export type Campaign = {
  slug:     string;
  num:      string;
  tag:      string;
  title:    string;
  intro:    string;        // short — shown on card
  body:     string[];      // paragraphs — shown on case study page
  role:     string;
  timeline: string;
  tools:    string[];
  results:  { label: string; value: string }[];
  heroImg:  string;
  coverBg:  string;
  coverText:string;
  images:   { src: string; caption?: string; wide?: boolean }[];
};

export const campaigns: Campaign[] = [
  {
    slug:     "friendship-day",
    num:      "01",
    tag:      "Friendship Day · Fairdeal Market",
    title:    "A campaign that felt like a friend, not a brand.",
    intro:    "Retailers didn't get a push notification. They got a personalised greeting card, a branded wristband, and a WhatsApp message that felt human.",
    body: [
      "Friendship Day is easy to ignore when you're a B2B platform. We decided not to ignore it. The brief was simple: make our retailers feel like Fairdeal actually cares about them, not just their orders.",
      "I conceptualised and executed the full campaign — the name 'Dosti Ki Mithaas' (sweetness of friendship), the gold-and-blue greeting card design with a hand-written Hindi poem, and a rubber wristband that said Fairdeal Market. All three were physically delivered to retailers by our field team.",
      "On the digital side, I scripted and scheduled the WhatsApp broadcast so it landed on the morning of Friendship Day — before any competitor. The message matched the tone of the physical card, making it feel like one continuous conversation rather than a blast.",
      "I also coordinated brand partnerships with Coca-Cola, Lahori Zeera and Yellow Diamond, and organised influencer shoots and testimonial videos at kirana stores — giving the campaign visual proof beyond just graphics.",
    ],
    role:     "Campaign Lead — concept, copy, coordination, execution",
    timeline: "July 2026",
    tools:    ["CleverTap", "Canva", "WhatsApp Business", "Meta Business Suite"],
    results: [
      { value: "3", label: "Brand partners activated" },
      { value: "1,000+", label: "Retailers personally gifted" },
      { value: "Same day", label: "WhatsApp delivery vs. competitors" },
    ],
    heroImg:   "/friendship-day-card-inside.jpg",
    coverBg:   "#1D2B4F",
    coverText: "#E8DFD0",
    images: [
      { src: "/friendship-day-card-inside.jpg", caption: "Hand-written poem inside the greeting card", wide: true },
      { src: "/friendship-day-card-cover.jpg",  caption: "Dosti Ki Mithaas — card cover" },
      { src: "/wristband.jpg",                  caption: "Fairdeal branded blue wristband" },
      { src: "/shop-visit-friendship-card.jpg", caption: "Field team handing cards at stores", wide: true },
      { src: "/fairdeal-wristbands-group.jpg",  caption: "Delivery team showing off their wristbands" },
      { src: "/kirana-store-visit.jpg",         caption: "Ground-level retailer visit" },
    ],
  },
  {
    slug:     "crm-whatsapp",
    num:      "02",
    tag:      "CRM & WhatsApp · CleverTap",
    title:    "Push notifications that retailers actually read.",
    intro:    "Ran end-to-end CleverTap campaigns — audience segmentation, A/B tested copy, WhatsApp broadcasting, and engagement analysis for Ariel, Colgate, Sensodyne and more.",
    body: [
      "Most CRM campaigns feel like spam. I tried to make them feel like a helpful text from the platform that understands your store. That meant spending time on segmentation — grouping retailers by what they'd actually ordered, their category preferences, and their order frequency — before writing a single word of copy.",
      "For each brand campaign (Ariel, Colgate, Sensodyne, FunFlips, Fast&Up), I wrote platform-specific messaging: shorter and punchier for push notifications, conversational and emoji-led for WhatsApp, benefit-focused for in-app banners. The tone varied, but the hook was always a retailer's self-interest — margin, demand, or a fear of stockout.",
      "I also built and grew the Fairdeal Vyapaar Circle WhatsApp channel from scratch. Posting daily updates, offers, and retailer tips — the channel crossed 3,000 followers and became a primary retention touchpoint for repeat purchasers.",
      "On the performance side, I ran A/B tests on notification copy and timing to push CTR from 0.9% toward the 2.5% target — testing emoji vs. no emoji, Hindi vs. English, morning vs. evening sends.",
    ],
    role:     "CRM Executive — segmentation, copy, A/B testing, channel growth",
    timeline: "June – December 2026",
    tools:    ["CleverTap", "WhatsApp Business API", "Meta Business Suite", "Google Analytics"],
    results: [
      { value: "3,000+", label: "Vyapaar Circle followers" },
      { value: "5+", label: "FMCG brands managed simultaneously" },
      { value: "0.9→2.5%", label: "CTR improvement target" },
    ],
    heroImg:   "/whatsapp-rakhi-specials.png",
    coverBg:   "#F0EBE0",
    coverText: "#111009",
    images: [
      { src: "/whatsapp-rakhi-specials.png",        caption: "Rakhi Specials — WhatsApp campaign preview", wide: true },
      { src: "/whatsapp-beyond-snacks.png",         caption: "Beyond Snacks push notification design" },
      { src: "/whatsapp-beyond-snacks-preview.png", caption: "WhatsApp preview with product image" },
      { src: "/whatsapp-namkeen-bazaar.jpg",        caption: "Namkeen Bazaar notification" },
      { src: "/whatsapp-vyapaar-circle-channel.jpg",caption: "Fairdeal Vyapaar Circle — 3,079 followers", wide: true },
    ],
  },
  {
    slug:     "big-fair-festival",
    num:      "03",
    tag:      "The Big Fair Festival · Oct – Nov 2026",
    title:    "Fairdeal's biggest campaign. I was in the room.",
    intro:    "Co-ordinated the full marketing push for The Big Fair Festival — in-app banners, push notifications, WhatsApp messaging, and category collection pages across beverages, snacks and staples.",
    body: [
      "The Big Fair Festival (21 Oct – 9 Nov) was the largest sales event Fairdeal had run. My job was to make sure every touch point — from the app home screen to a retailer's WhatsApp — felt like one cohesive campaign.",
      "I managed in-app promotional banners for each category (beverages, namkeens, biscuits, staples), worked with the design team on the visual language, and briefed all the push notifications and WhatsApp broadcasts for the event duration.",
      "Alongside the festival, I also handled the seasonal festive calendar — Navratri, Maha Navami, and Diwali — each getting its own distinct creative treatment. The challenge was keeping them visually differentiated while remaining consistent with the Fairdeal brand.",
      "The office component — team photos, internal events like the 'Work Besties' photo booth — added a human dimension to what could've been a purely transactional campaign, making the brand feel alive both inside and outside.",
    ],
    role:     "Campaign Coordinator — in-app, CRM, creative briefing, seasonal planning",
    timeline: "October – November 2026",
    tools:    ["CleverTap", "Canva", "Meta Business Suite", "WhatsApp Business"],
    results: [
      { value: "20 days", label: "Campaign duration" },
      { value: "6+", label: "In-app banners designed and published" },
      { value: "4", label: "Seasonal campaigns managed in parallel" },
    ],
    heroImg:   "/big-fair-festival-live.jpg",
    coverBg:   "#111009",
    coverText: "#F5F0E8",
    images: [
      { src: "/big-fair-festival-live.jpg",      caption: "The Big Fair Festival — IS LIVE hero banner", wide: true },
      { src: "/big-fair-festival-dates.png",     caption: "Festival event graphic — 21 Oct to 9 Nov" },
      { src: "/big-fair-festival-banner.jpg",    caption: "Dhamakedar offers banner" },
      { src: "/maha-navami-banner.jpg",          caption: "Maha Navami — 30% off campaign", wide: true },
      { src: "/navratri-specials-banner.png",    caption: "Navratri Specials banner" },
      { src: "/bye-buy-summer-sale.jpg",         caption: "Bye Buy Summer Sale — HELL10 code" },
      { src: "/garma-garam-bachat-tea-coffee.jpg",caption: "Garma Garam Bachat — Tea & Coffee" },
      { src: "/happy-hour-banner.jpg",           caption: "Happy Hour — Big brands, big deals" },
      { src: "/full-care-bachat-banner.jpg",     caption: "Full Care Bachat — SALE20" },
      { src: "/work-besties-team.jpg",           caption: "Team at The Big Fair Festival office activation", wide: true },
      { src: "/store-tv-handover.jpg",           caption: "TV prize handover at kirana store" },
    ],
  },
];

export function getCampaign(slug: string) {
  return campaigns.find((c) => c.slug === slug);
}
