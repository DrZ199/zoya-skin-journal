import { createFileRoute, Link } from "@tanstack/react-router";
import { DrZoyaPortrait } from "@/components/dr-zoya-portrait";
import { medicalNotice } from "@/data/editorial";
import { instagramUrl } from "@/data/article-shared";
import cluster0Css from "../cluster0.css?url";

const canonical = "https://drzoyaskinaesthetics.com/about";
const title = "About Dr. Zoya Arshad | Zoya Skin Journal";
const description = "Meet Dr. Zoya Arshad, a medical doctor with training in aesthetic medicine, laser treatments and nutrition. Learn about her approach to skin health and online consultations.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: cluster0Css },
      { rel: "canonical", href: canonical },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: canonical,
        mainEntity: {
          "@type": "Person",
          name: "Dr. Zoya Arshad",
          jobTitle: "Medical doctor",
          url: canonical,
          knowsAbout: ["Aesthetic medicine", "Laser treatments", "Skin health"],
          sameAs: [instagramUrl],
        },
      }),
    }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="page-wrap about-editorial">
      <header className="about-editorial-hero">
        <DrZoyaPortrait size="hero" alt="Portrait of Dr. Zoya Arshad" />
        <div className="about-editorial-intro">
          <h1>Dr. Zoya Arshad</h1>
          <p className="about-editorial-role">Medical doctor · MBBS, RMP</p>
          <p>
            I’m a medical doctor with training in aesthetic medicine and laser treatments.
            My interests include acne, pigmentation, acne scarring and the care of skin
            that is easily irritated.
          </p>
          <p>
            I take particular care when considering treatments for South Asian skin.
            Inflammation from a peel or laser can leave dark marks that take months
            to fade. It is worth taking the time to decide whether a procedure is
            suitable before going ahead with it.
          </p>
        </div>
      </header>

      <section className="about-editorial-section" aria-labelledby="approach-heading">
        <h2 id="approach-heading">My approach to skin health</h2>
        <div>
          <p>
            Before recommending treatment, I want to understand what is happening
            with your skin. That includes how long the problem has been present,
            what you have already tried and whether any products or medicines
            might be contributing to it.
          </p>
          <p>
            With acne, for example, controlling active breakouts may need to come
            before treating the scars. With pigmentation, it is important to
            identify the likely cause and consider how your skin responds to
            irritation. Sometimes a simpler skincare routine is a sensible starting point.
          </p>
          <p>
            I also consider nutrition and other aspects of medical history when
            they are relevant. Procedures have limitations and risks, and I think
            patients should understand those before deciding on treatment.
          </p>
        </div>
      </section>

      <section className="about-editorial-section" aria-labelledby="training-heading">
        <h2 id="training-heading">Qualifications and training</h2>
        <div>
          <dl className="about-editorial-credentials">
            <div><dt>MBBS</dt><dd>Bachelor of Medicine, Bachelor of Surgery</dd></div>
            <div><dt>RMP</dt><dd>Registered Medical Practitioner (Pakistan)</dd></div>
            <div><dt>Aesthetic medicine and lasers</dt><dd>UK-certified training</dd></div>
            <div><dt>Holistic nutrition</dt><dd>Certification from Lahore University of Management Sciences (LUMS)</dd></div>
          </dl>
          <Link to="/about/qualifications" className="about-editorial-link">Qualifications and registration details</Link>
        </div>
      </section>

      <section className="about-editorial-section" aria-labelledby="journal-heading">
        <h2 id="journal-heading">Why this journal exists</h2>
        <div>
          <p>
            It can be difficult to judge which skincare advice applies to you,
            particularly when a treatment is promoted without much discussion of
            its risks. Advice that suits one person may be unsuitable for someone
            whose skin is prone to dark marks after inflammation.
          </p>
          <p>
            I want this journal to help you understand common skin concerns and
            what treatments such as microneedling, chemical peels and lasers can
            reasonably achieve. You can use the articles to prepare questions
            for a consultation, whether that is with me or another clinician.
          </p>
          <Link to="/about/medical-review" className="about-editorial-link">Read the medical review policy</Link>
          {" · "}
          <Link to="/editorial" className="about-editorial-link">Editorial information</Link>
        </div>
      </section>

      <section className="about-editorial-section" aria-labelledby="consultation-heading">
        <h2 id="consultation-heading">Online consultations</h2>
        <div>
          <p>
            An online consultation can be useful for discussing acne, pigmentation
            and skincare routines. We can review your history and photographs,
            discuss possible options and decide whether an in-person assessment is needed.
          </p>
          <p>
            Some skin problems cannot be assessed reliably from photographs.
            A new or changing mole, for example, may require a physical examination.
            Procedures such as peels, lasers and microneedling must be performed
            in person by an appropriately qualified practitioner. If you have
            a rapidly spreading infection or a severe reaction, seek urgent local medical care.
          </p>
          <div className="about-editorial-actions">
            <Link to="/consultation" className="button about-editorial-button">Book a consultation</Link>
            <Link to="/consultation/process" className="about-editorial-link">How consultations work</Link>
          </div>
        </div>
      </section>

      <section className="about-editorial-section" aria-labelledby="reading-heading">
        <h2 id="reading-heading">Further reading and contact</h2>
        <nav aria-label="Further reading and contact">
          <ul className="about-editorial-links">
            <li><Link to="/articles">Journal articles</Link></li>
            <li><Link to="/conditions">Skin conditions</Link></li>
            <li><Link to="/treatments">Treatment guides</Link></li>
            <li><Link to="/checker">Ingredient checker</Link></li>
            <li><Link to="/quiz">Skin phototype quiz</Link></li>
            <li><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram: @drzoyaaesthtics</a></li>
          </ul>
        </nav>
      </section>

      <aside className="medical-note">
        <strong>Medical disclaimer</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
