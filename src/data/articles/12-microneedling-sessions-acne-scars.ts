import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  sharedReferences,
} from "@/data/article-shared";

const scarReferences = [
  "American Academy of Dermatology · Microneedling for scars — https://www.aad.org/public/cosmetic/scars-stretch-marks/microneedling-fade-scars",
  "FDA · Microneedling devices and safety — https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices",
  "Cosmetic procedures in patients with skin of color · Clinical review — https://pmc.ncbi.nlm.nih.gov/articles/PMC10027327/",
  "American Academy of Dermatology · Acne clinical guideline — https://www.aad.org/member/clinical-quality/guidelines/acne",
];

const article: Article = {
  slug: "microneedling-sessions-acne-scars",
  title: "Acne Scar Resurfacing Protocol: Icepick vs. Boxcar vs. Rolling Scars",
  excerpt:
    "Not all acne scars respond to the same treatment. Learn to identify your scar type, what each type needs, and how many microneedling sessions are realistic for brown skin.",
  topic: "Microneedling",
  image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1600&q=82",
  imageAlt: "Close-up healthy facial skin representing an individual acne-scar treatment plan",
  readMinutes: 8,
  date: publishDate,
  category: "Microneedling",
  author: authorName,
  authorCredentials: credentials,
  reviewedDate: publishDate,
  sections: [
    {
      id: "direct-answer",
      title: "How many microneedling sessions do acne scars need?",
      paragraphs: [
        "The American Academy of Dermatology gives three to five sessions, spaced about two to four weeks apart, as an example of a microneedling plan for acne scars. Your plan may differ depending on scar shape, active acne, prior treatments, and how your skin heals. Ask for a reassessment date before committing to a fixed package. The full change can take several months to show.",
      ],
    },
    {
      id: "identify-scar-type",
      title: "Start by identifying what the acne left behind",
      paragraphs: [
        "Look at a spot in even light and then in light coming from the side. Brown or red marks that feel flat may be color changes (PIH), not true scars. Dents that cast a shadow are depressed scars. A firm bump that stands above the skin may be a raised scar (hypertrophic or keloid). It is common to have more than one type.",
        "Broad dips or shallow dents suggest rolling scars. Dents that seem pulled downward may need subcision to release underlying bands. Very narrow, deep pits are icepick scars, which may need targeted treatment like TCA cross rather than microneedling alone. Flat brown or red marks need pigment management, not resurfacing. Firm, raised scars need a separate scar assessment, especially with a history of keloids.",
      ],
    },
    {
      id: "between-sessions",
      title: "What happens between sessions?",
      paragraphs: [
        "Conventional microneedling uses fine needles to create controlled injuries. Healing can encourage collagen formation and soften the look of some depressed scars. Redness, warmth, or swelling after a session can temporarily change how texture looks. Wait until the skin settles before comparing results. For a fair comparison, use similar lighting, distance, camera angle, and facial expression each time.",
        "Ask the clinician when they normally review progress and what would make them adjust the plan. A review should include both the changes you can see and the way your skin heals. If the first session leaves persistent discoloration, tell the treating clinician before booking another. Adding sessions without reviewing the response may delay discussion of a better approach.",
      ],
    },
    {
      id: "who-should-wait",
      title: "Who should wait before starting scar treatment?",
      paragraphs: [
        "The AAD advises delaying treatment with skin infection or deep, painful, or pus-filled pimples. A history of raised scars, slow healing, immune suppression, or other medical conditions may also affect candidacy. Discuss medicines, including recent acne treatment, and previous reactions to procedures. If you have brown skin and commonly develop dark marks after a pimple or scratch, bring that up during your assessment. Microneedling can be used on many skin tones, but skin color changes can still occur.",
        "Ask whether the provider is offering conventional or radiofrequency microneedling. Radiofrequency devices also deliver heat, so the treatment and risks deserve their own discussion. For a professional session, ask how the provider ensures a new sterile needle cartridge. Follow their aftercare instructions and contact them promptly for spreading redness, increasingly painful swelling, pus, or fever.",
      ],
    },
    {
      id: "what-to-ask",
      title: "What to ask before paying for a series",
      paragraphs: [
        "Ask the clinician to name the scars they expect to improve, then discuss what you would consider a worthwhile change. You might care most about shadows you can see in daylight or texture you notice when applying makeup. Ask how and when the clinician will check those goals. Also discuss what would make them stop or change course. Persistent irritation, more breakouts, or an unexpected pigment change can all be reasons to reassess.",
        "If you are considering more than one type of scar treatment, ask which procedure addresses each scar and how much recovery time the combination may require.",
      ],
    },
    {
      id: "judge-improvement",
      title: "How to judge improvement without relying on a selfie",
      paragraphs: [
        "Choose the feature that bothers you most before treatment. You may want a particular cheek shadow to look softer or find it easier to apply makeup over an uneven area. At follow-up, compare photographs taken from the same side with the same light. A close-up taken under a bright bathroom light can make texture look different from a photo taken beside a window. Let the clinician assess the surface as well as the photographs.",
      ],
    },
    {
      id: "uneven-improvement",
      title: "What to do when the scars improve unevenly",
      paragraphs: [
        "One cheek may have a mix of shallow dents, deep pits, and flat marks. After several sessions, the shallow dents may look less prominent while deeper scars remain visible. Ask which scars improved and which should be reviewed for a different approach. A plan can also pause while you deal with recurrent breakouts or persistent dark marks. If the cost of further sessions matters, ask what additional change the clinician considers realistic and how long you should wait before judging it.",
      ],
    },
    {
      id: "when-to-call-your-doctor",
      title: "When to call your doctor",
      paragraphs: [
        "Contact the treating clinic promptly if you experience: spreading redness beyond the treated area; increasing pain rather than gradual improvement; pus, discharge, or fever; unexpected darkening that appears within days of a session; or a cold sore outbreak in the treatment area. If you have a history of keloids and notice raised, thickened tissue forming at the treatment site, tell the clinician before booking another session.",
      ],
    },
    {
      id: "faqs",
      title: "Frequently asked questions",
      paragraphs: [
        "Can I compare prices per session? Ask what is included in the quote, how large an area will be treated, and whether the clinic charges separately for follow-up. The number of visits and the type of scars being treated also affect the total cost.",
        "Will one session erase acne scars? People often need several sessions and may see partial improvement. A plan that makes deep scars less visible can still leave texture.",
        "Can I use a home roller between visits? Home rolling can irritate skin, spread infection, and cause pigment changes or scarring. Ask the treating clinician what care to use while your skin heals.",
        "Should I treat spots or scars first? If you are still getting deep or inflamed pimples, discuss acne control first. Treating active acne can help limit new scars and allow a clearer assessment of the scars already present.",
      ],
    },
  ],
  references: scarReferences,
};

export default article;
