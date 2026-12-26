export type CaseImage = { src: string; caption: string; w: number; h: number };

const sizes: Record<string, [number, number]> = {
  "/friendship-day-card-cover.jpg": [576, 1024],
  "/friendship-day-card-inside.jpg": [576, 1024],
  "/wristband.jpg": [1024, 699],
  "/shop-visit-friendship-card.jpg": [768, 1024],
  "/fairdeal-wristbands-group.jpg": [1024, 768],
  "/kirana-store-visit.jpg": [1024, 768],
  "/whatsapp-rakhi-specials.png": [588, 640],
  "/whatsapp-beyond-snacks.png": [291, 601],
  "/whatsapp-beyond-snacks-preview.png": [520, 564],
  "/whatsapp-namkeen-bazaar.jpg": [472, 1024],
  "/whatsapp-vyapaar-circle-channel.jpg": [438, 1024],
  "/big-fair-festival-live.jpg": [1024, 545],
  "/big-fair-festival-dates.png": [825, 511],
  "/big-fair-festival-banner.jpg": [1024, 546],
  "/maha-navami-banner.jpg": [1024, 512],
  "/navratri-specials-banner.png": [720, 360],
  "/work-besties-team.jpg": [768, 1024],
  "/store-tv-handover.jpg": [1024, 768],
  "/full-care-bachat-banner.jpg": [1024, 545],
};

const img = (src: string, caption: string): CaseImage => ({
  src,
  caption,
  w: sizes[src][0],
  h: sizes[src][1],
});

export type CaseContent = {
  name: string;
  intro: string;
  color: string;
  darkColor: string;
  tint: string;
  channels: string;
  cover: CaseImage[];
  chapters: { title: string; text: string; image: CaseImage }[];
  gallery: CaseImage[];
};

const friendship = {
  cover: img("/friendship-day-card-cover.jpg", "Dosti Ki Mithaas greeting card"),
  inside: img("/friendship-day-card-inside.jpg", "Message to Fairdeal retailers"),
  wristband: img("/wristband.jpg", "Fairdeal Market wristband"),
  visit: img("/shop-visit-friendship-card.jpg", "Delivering the card at a retailer"),
  group: img("/fairdeal-wristbands-group.jpg", "Field team wearing Fairdeal wristbands"),
  kirana: img("/kirana-store-visit.jpg", "Visiting a kirana store"),
};

const crm = {
  rakhi: img("/whatsapp-rakhi-specials.png", "Rakhi Specials notification"),
  beyond: img("/whatsapp-beyond-snacks.png", "Beyond Snacks in-app message"),
  preview: img("/whatsapp-beyond-snacks-preview.png", "Beyond Snacks push notification"),
  namkeen: img("/whatsapp-namkeen-bazaar.jpg", "Namkeen Bazaar WhatsApp message"),
  channel: img("/whatsapp-vyapaar-circle-channel.jpg", "Fairdeal Vyapaar Circle channel"),
};

const fair = {
  live: img("/big-fair-festival-live.jpg", "The Big Fair Festival launch banner"),
  dates: img("/big-fair-festival-dates.png", "Festival key visual, 21 October to 9 November"),
  offers: img("/big-fair-festival-banner.jpg", "Festival offers banner"),
  navami: img("/maha-navami-banner.jpg", "Maha Navami category promotion"),
  navratri: img("/navratri-specials-banner.png", "Navratri Specials"),
  team: img("/work-besties-team.jpg", "Team photo booth for the festival"),
  care: img("/full-care-bachat-banner.jpg", "Full Care Bachat coupon banner"),
};

export const caseStudies: Record<string, CaseContent> = {
  "friendship-day": {
    name: "Dosti Ki Mithaas",
    intro:
      "A Friendship Day campaign that thanked Fairdeal's retailers with greeting cards, wristbands and visits to their shops.",
    color: "#1c3f73",
    darkColor: "#101a2c",
    tint: "#eaf0f7",
    channels: "Retailer engagement, print, brand partnerships",
    cover: [friendship.cover, friendship.kirana, friendship.visit],
    chapters: [
      {
        title: "A thank-you for every retailer",
        text: "For Friendship Day, I coordinated promotional activities around a greeting card called Dosti Ki Mithaas. Written in Hindi, the card thanked retailers for their orders, suggestions and trust.",
        image: friendship.inside,
      },
      {
        title: "From the design to the shop counter",
        text: "Retailers received the greeting cards in their shops, and the field team wore matching blue Fairdeal wristbands. The visits gave the team a chance to thank retailers in person.",
        image: friendship.visit,
      },
      {
        title: "Working with partner brands",
        text: "I also coordinated influencer campaigns, brand partnerships and testimonial shoots with Coca-Cola, Lahori Zeera and Yellow Diamond at Fairdeal Market.",
        image: friendship.group,
      },
    ],
    gallery: [friendship.wristband, friendship.kirana, friendship.cover],
  },
  "crm-whatsapp": {
    name: "CRM & WhatsApp",
    intro:
      "Push notifications and WhatsApp messages that helped retailers discover offers and place their next order.",
    color: "#2c5b4b",
    darkColor: "#101e19",
    tint: "#eaf2ed",
    channels: "CleverTap, push notifications, WhatsApp",
    cover: [crm.beyond, crm.rakhi, crm.namkeen],
    chapters: [
      {
        title: "Choosing who receives each message",
        text: "I executed CRM campaigns in CleverTap, covering audience segmentation, targeting and engagement analysis. Segmentation let me direct each message to the retailers most likely to be interested in that offer.",
        image: crm.preview,
      },
      {
        title: "Writing for each brand and season",
        text: "I created brand-specific push notifications and WhatsApp messages for FMCG brands including Ariel, Colgate and Sensodyne, as well as seasonal promotions such as Rakhi.",
        image: crm.rakhi,
      },
      {
        title: "Testing what gets retailers to click",
        text: "I supported A/B testing initiatives targeting an improvement in click-through rate from 0.9% to 2.5%, and used engagement analysis to review how campaigns performed.",
        image: crm.namkeen,
      },
    ],
    gallery: [crm.beyond, crm.channel],
  },
  "big-fair-festival": {
    name: "The Big Fair Festival",
    intro:
      "Festival banners, coupons and seasonal promotions that helped retailers find products on Fairdeal Market.",
    color: "#502d1a",
    darkColor: "#0a0a0a",
    tint: "#f5ecdf",
    channels: "In-app banners, coupons, seasonal campaigns",
    cover: [fair.live, fair.team, fair.navratri],
    chapters: [
      {
        title: "One festival across the app",
        text: "The Big Fair Festival ran from 21 October to 9 November. Its banners brought together beverages, snacks and everyday staples under a shared blue and yellow festival identity.",
        image: fair.live,
      },
      {
        title: "A different promotion for each season",
        text: "Alongside the festival, I managed FMCG brand promotions and seasonal campaigns for Ariel, Colgate, Sensodyne, FunFlips and Fastup, including Diwali. Navratri and Maha Navami each had their own banners and category offers.",
        image: fair.navami,
      },
      {
        title: "Making products easier to find",
        text: "I managed in-app promotional banners, created coupons and organised category-wise collection pages to improve product discovery and campaign engagement.",
        image: fair.care,
      },
    ],
    gallery: [fair.offers, fair.navratri, fair.team, fair.dates],
  },
};
