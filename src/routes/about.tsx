import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Sparkles } from "lucide-react";
import { AuthorLine, ConsultationCta, Eyebrow } from "@/components/editorial";
import nutritionImage from "@/assets/nutrition-story.png";
import { credentials, instagramUrl } from "@/data/editorial";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Meet Dr. Zoya Arshad | Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Meet Dr. Zoya Arshad, MBBS, RMP—UK-certified Aesthetic Physician & Laser Specialist and Certified Holistic Nutrition (LUMS).",
      },
      { property: "og:title", content: "Meet Dr. Zoya Arshad" },
      {
        property: "og:description",
        content: "Clinical practice with a thoughtful, individual approach to skin and aesthetics.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-image">
          <img
            src={nutritionImage}
            alt="A light-filled arrangement of botanicals and skincare, reflecting a thoughtful approach to wellbeing"
          />
          <span>Skin health, in the context of whole-person care</span>
        </div>
        <div className="about-intro">
          <Eyebrow>A NOTE ABOUT YOUR CLINICIAN</Eyebrow>
          <h1>
            Meet Dr. Zoya
            <br />
            <em>Arshad.</em>
          </h1>
          <p>
            Clinical perspective, thoughtful aesthetic care, and a belief that every good
            conversation starts with listening.
          </p>
          <AuthorLine />
          <p className="about-credentials">{credentials}</p>
          <a className="social-link" href={instagramUrl} target="_blank" rel="noreferrer">
            <Instagram aria-hidden="true" /> @drzoyaaesthtics
          </a>
        </div>
      </section>
      <section className="about-story">
        <div>
          <Eyebrow>CLINICAL APPROACH</Eyebrow>
          <h2>
            Care that sees
            <br />
            the <em>whole picture.</em>
          </h2>
        </div>
        <div>
          <p>
            Dr. Zoya Arshad brings together her clinical background and training in aesthetic
            medicine, laser specialism and holistic nutrition. Her approach centres on understanding
            the person behind the concern—not simply the treatment in front of her.
          </p>
          <p>
            Every skin is individual. Conversations should make room for your history, your
            priorities and the questions you may have been carrying. Clear information and
            considered choices belong at the heart of good care.
          </p>
          <p>
            This journal extends that philosophy: evidence-informed perspectives shared with
            sensitivity, so that education feels reassuring rather than overwhelming.
          </p>
          <Link to="/articles" className="text-link">
            Read the journal <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="about-principles">
        <div>
          <Sparkles aria-hidden="true" />
          <h3>Listen first</h3>
          <p>Your experience is an important part of understanding your skin.</p>
        </div>
        <div>
          <Sparkles aria-hidden="true" />
          <h3>Explain with care</h3>
          <p>Good decisions begin with clear information and room for questions.</p>
        </div>
        <div>
          <Sparkles aria-hidden="true" />
          <h3>Individual by design</h3>
          <p>There is no single routine or procedure right for everyone.</p>
        </div>
      </section>
      <div className="about-instagram">
        <p className="eyebrow">A LITTLE MORE OF THE EVERYDAY</p>
        <h2>Join the conversation.</h2>
        <p>For notes, updates and a closer look at the practice.</p>
        <a href={instagramUrl} target="_blank" rel="noreferrer" className="button button-dark">
          <Instagram aria-hidden="true" /> Follow @drzoyaaesthtics <ArrowRight aria-hidden="true" />
        </a>
      </div>
      <ConsultationCta />
    </div>
  );
}
