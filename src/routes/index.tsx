import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Beaker, ScanLine } from "lucide-react";
import portraitCover from "@/assets/home-cover-portrait.webp";
import { DrZoyaPortrait } from "@/components/dr-zoya-portrait";
import { ArticleCard } from "@/components/editorial";

import homeCss from "../home-v3.css?url";

import { listArticles } from "@/features/journal.functions";

export const Route = createFileRoute("/")({
  loader: () => listArticles(),
  head: () => ({
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600;700&display=swap" },
      { rel: "stylesheet", href: homeCss },
    ],
    meta: [
      { title: "Dr. Zoya | A Thoughtful Journal for Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Explore thoughtful, evidence-informed perspectives on skin health, aesthetic medicine and holistic wellbeing with Dr. Zoya Arshad.",
      },
      { property: "og:title", content: "A thoughtful journal for skin & aesthetics" },
      {
        property: "og:description",
        content:
          "Clinical perspective, considered care, and a more thoughtful relationship with your skin.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const articles = Route.useLoaderData();
  return (
    <div className="premium-home">
      <section className="ph-hero" aria-labelledby="cover-title">
        <div className="ph-hero-copy">
          <p className="ph-kicker">PHYSICIAN-LED SKINCARE</p>
          <h1 id="cover-title">Healthy skin begins with <em>understanding.</em></h1>
          <p className="ph-lede">Evidence-informed skin health, aesthetic medicine and personalised online consultations with Dr. Zoya Arshad.</p>
          <div className="ph-actions"><Link to="/consultation" className="ph-button">Request a consultation <ArrowRight size={18} /></Link><Link to="/articles" className="ph-outline">Explore the journal <ArrowRight size={18} /></Link></div>
          <p className="ph-byline">Dr. Zoya Arshad · Aesthetic Physician &amp; Laser Specialist</p>
        </div>
        <div className="ph-hero-photo"><img src={portraitCover} alt="Natural skin in soft window light" fetchPriority="high" loading="eager" /></div>
      </section>
      <div className="ph-trust"><Link to="/about/medical-review"><Check size={17} /> Physician-led editorial review</Link><Link to="/about/qualifications"><Check size={17} /> Clinical expertise</Link><Link to="/consultation/process"><Check size={17} /> Online consultations</Link></div>
      <section className="ph-section">
        <p className="ph-kicker">THE SKIN LIBRARY</p><div className="ph-heading"><h2>Find clarity for <em>your skin.</em></h2><Link to="/conditions" className="ph-link">Explore the A–Z library <ArrowRight size={17} /></Link></div>
        <div className="ph-concerns">
          <Link to="/conditions/$slug" params={{slug:"melasma"}}><img src="/images/journal/IMG_6294.jpeg" alt="" loading="lazy" decoding="async" /><div><h3>Pigmentation</h3><p>Melasma and uneven skin tone</p><ArrowRight size={19} /></div></Link>
          <Link to="/conditions/$slug" params={{slug:"atrophic-acne-scars"}}><img src="/images/journal/acne-scars-sessions-hero.webp" alt="" loading="lazy" decoding="async" /><div><h3>Acne &amp; scars</h3><p>Texture and acne-related concerns</p><ArrowRight size={19} /></div></Link>
          <Link to="/conditions/$slug" params={{slug:"impaired-skin-barrier"}}><img src="/images/journal/IMG_6297.jpeg" alt="" loading="lazy" decoding="async" /><div><h3>Barrier repair</h3><p>Sensitivity and skin recovery</p><ArrowRight size={19} /></div></Link>
        </div>
        <div className="ph-tools"><Link to="/treatments"><ArrowRight size={22}/><span><strong>Compare treatments</strong><small>Procedures, recovery and safety</small></span></Link><Link to="/checker"><Beaker size={22}/><span><strong>Ingredient checker</strong><small>Understand skincare combinations</small></span></Link><Link to="/quiz"><ScanLine size={22}/><span><strong>Skin assessment</strong><small>Explore your sun-response phototype</small></span></Link></div>
      </section>
      <section className="ph-journal"><div className="ph-section"><p className="ph-kicker">THE CLINICAL JOURNAL</p><div className="ph-heading"><h2>Knowledge is <em>part of care.</em></h2><Link to="/articles" className="ph-link">All journal articles <ArrowRight size={17}/></Link></div><div className="ph-stories">{articles.slice(0,3).map((article,index)=><ArticleCard key={article.slug} article={article} featured={index===0} showDate />)}</div></div></section>
      <section className="ph-section ph-doctor"><div className="ph-doctor-photo"><DrZoyaPortrait size="large" alt="Dr. Zoya Arshad" /></div><div><p className="ph-kicker">MEET YOUR PHYSICIAN</p><h2>Precision. Patience. <em>Medical honesty.</em></h2><p className="ph-lede">Dr. Zoya Arshad helps patients navigate acne, pigmentation and barrier recovery with measured, evidence-informed care.</p><p className="ph-byline">MBBS · RMP · UK Certified</p><div className="ph-actions"><Link to="/about" className="ph-button">Meet Dr. Zoya <ArrowRight size={18}/></Link><Link to="/about/qualifications" className="ph-link">Qualifications <ArrowRight size={17}/></Link></div></div></section>
      <section className="ph-consult"><p className="ph-kicker">PERSONALISED CARE</p><h2>Good care begins with <em>a conversation.</em></h2><p>Discuss your skin concerns and ask about online consultation availability.</p><Link to="/consultation" className="ph-button">Request a consultation <ArrowRight size={18}/></Link></section>
    </div>
  );
}
