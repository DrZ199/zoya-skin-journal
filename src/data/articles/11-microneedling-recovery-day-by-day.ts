import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  sharedReferences,
} from "@/data/article-shared";

const article: Article = {
  slug: "microneedling-recovery-day-by-day",
  title: "Microneedling Recovery Day-by-Day (Days 1–7 Clinical Visual Guide)",
  excerpt:
    "See what may happen in the first seven days after microneedling, when to ask about restarting makeup, and which changes should prompt a call to your clinic.",
  topic: "Microneedling",
  image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1600&q=82",
  imageAlt: "Gentle skincare essentials for the first days of microneedling recovery",
  readMinutes: 7,
  date: publishDate,
  category: "Microneedling",
  author: authorName,
  authorCredentials: credentials,
  reviewedDate: publishDate,
  sections: [
    {
      id: "direct-answer",
      title: "What is normal after microneedling?",
      paragraphs: [
        "After conventional microneedling, skin may feel warm, tight, or sore. The treated area may look red or slightly darker and can swell or flake. These changes usually settle over several days. Your exact recovery depends on your treatment and your skin. Call your clinic if symptoms are worsening, especially if pain, redness, or swelling increases or you notice pus or blisters.",
      ],
    },
    {
      id: "day-by-day-matrix",
      title: "A day-by-day recovery guide",
      paragraphs: [
        "Treatment day: warmth, mild swelling, or color change. Follow the clinic's written instructions and avoid touching the area unnecessarily. Avoid makeup, sunscreen, or any skincare for at least four to six hours, then gentle cleanser and moisturizer only.",
        "Days 1 to 2: tenderness, dryness, or persistent mild redness. Ask before using makeup or unfamiliar products. Gentle cleanser, fragrance-free moisturizer, and mineral SPF 50 once the skin is comfortable.",
        "Days 3 to 7: some people notice flaking or remaining tenderness. Let flakes come away on their own and follow your plan for restarting products. Light makeup is usually safe from day three to four if skin is settled.",
        "Beyond the first week: most short-term irritation should be improving. Contact the treating clinician if the skin is still painful, visibly inflamed, or getting darker.",
      ],
    },
    {
      id: "makeup-and-actives",
      title: "Makeup, cleansing, and active skincare",
      paragraphs: [
        "The AAD advises waiting at least 24 hours before applying makeup. If you still have open skin, oozing, or significant irritation, ask the clinic before applying anything to cover it. Once cleared, use clean tools and products you already know your skin tolerates.",
        "Follow the clinic's instructions for when to gently wash and moisturize. Hold scrubs, peels, and other irritating products during early healing. Ask when you can resume retinoids, exfoliating acids, and any prescribed acne products. If you want to try a new serum, wait until you have recovered and discuss it with your clinician. The FDA notes that it has not cleared microneedling devices for use with another product.",
      ],
    },
    {
      id: "sun-and-pigment",
      title: "Sun exposure and pigment changes",
      paragraphs: [
        "Ask about shade, hats, and when to resume sunscreen. After a procedure, brown skin can develop darker marks in areas that are inflamed. Redness can be less obvious on some skin tones, so pay attention to increasing warmth, swelling, or pain as well as visible color. If dark patches persist or become more obvious, contact the clinic. Avoid trying to fade them with a peel, a scrub, or a lightening product while the skin is healing.",
      ],
    },
    {
      id: "when-to-get-help",
      title: "When to call your doctor",
      paragraphs: [
        "Call the treating clinic promptly if pain increases, swelling spreads, you see pus or blisters, you develop a fever, or the skin starts to ooze after it seemed to be improving. If you have had cold sores and notice a cluster of new painful blisters, mention your history when contacting the clinician. Seek urgent medical care for rapidly worsening symptoms or if you feel very unwell.",
        "Keep your treatment date, the name of the procedure, the products you applied, and photos showing the change. If you have a follow-up booked weeks later, call sooner about symptoms that concern you. Ask what service you can contact if the clinic is closed.",
      ],
    },
    {
      id: "track-direction-of-change",
      title: "Keep track of the direction of change",
      paragraphs: [
        "Notice whether the treated area is getting more comfortable as the days pass. Take a photograph in similar lighting if you want to show the clinic a change. A note about when warmth, soreness, or swelling began is also useful, especially if you started using a product around the same time. Tell the clinician if discomfort eased and then returned — they can advise you on whether to send photos, arrange a check, or seek urgent care.",
      ],
    },
    {
      id: "return-to-routine",
      title: "Plan your return to your routine",
      paragraphs: [
        "Ask for separate instructions for the products you use in the morning and at night. If a clinician prescribed acne treatment, ask when to restart it before you schedule your procedure. If you have a makeup trial or work event, share the date in advance. A first session can be easier to plan when your schedule has room for changes. Ask when you should expect the clinician to check pigment or texture and whether an earlier appointment is needed if healing slows.",
      ],
    },
    {
      id: "faqs",
      title: "Frequently asked questions",
      paragraphs: [
        "Can I tell if my skin is healing by looking for redness alone? Redness may be hard to see on deeper skin tones. Track discomfort, warmth, and swelling, and contact the clinic if they get worse instead of improving. Share any new discharge or blisters.",
        "Is peeling necessary for good results? Some patients flake and others see little peeling. Flaking by itself gives little information about eventual results.",
        "Why does my skin look smoother on the first day? Early swelling can temporarily soften the look of fine lines or dents. Compare texture once the skin has recovered and again at the review date your clinician recommends.",
        "Can I exercise or go to an outdoor event the next day? Ask your provider for guidance based on the procedure and your skin response. Consider sweat, heat, and sun exposure when planning the first few days.",
      ],
    },
  ],
  references: sharedReferences,
};

export default article;
