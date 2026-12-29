import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText, Mail, MessageCircle, Play } from "lucide-react";
import { SITE } from "@/lib/site";
import { PROJECT_TYPES } from "@/lib/validations/contact";
import { BorderBeamCard } from "./BorderBeamCard";
import { DistortionWaveButton } from "./DistortionWaveButton";
import { LiquidMetal } from "./LiquidMetal";
import { MosaicRevealImage } from "./MosaicRevealImage";
import { SoftBodyAvatars } from "./SoftBodyAvatars";
import { ThinkingOrb } from "./ThinkingOrb";
import { projectPresentation } from "./project-presentation";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <p className="hero-location">
            <span aria-hidden="true" />
            {SITE.location} <span>·</span> Working worldwide
          </p>
          <h1 id="hero-title">
            Thoughtful{" "}<br />
            design. Serious{" "}<br />
            <LiquidMetal>engineering.</LiquidMetal>
          </h1>
          <p className="hero-description">
            We turn complex ideas into clear, dependable digital products.
            Considered at every layer.
          </p>
          <div className="hero-actions">
            <DistortionWaveButton className="solid-button" href="#work">
              Explore our work <ArrowDown size={18} aria-hidden="true" />
            </DistortionWaveButton>
            <DistortionWaveButton className="glass-button" href="/demos">
              <Play size={15} strokeWidth={1.8} aria-hidden="true" /> View demos
            </DistortionWaveButton>
          </div>
        </div>
        <ThinkingOrb />
      </div>
    </section>
  );
}

const featured = [
  ["isgm-platform", "Institutional platform", "Product design & full-stack engineering"],
  ["estees-bakery", "Commerce experience", "Website & commerce"],
  ["57republic", "Fashion commerce", "Website & commerce"],
];
const additional = [
  ["constract", "Marketplace & business systems"],
  ["kofi-asiedu-mahama", "Author platform & digital sales"],
  ["ars-wovenu-memorial-chapel", "Community & institutional website"],
];

export function SelectedWork() {
  return (
    <section id="work" className="work-section wrap" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected work</h2>
        <Link className="text-link" href="/work">
          View all work <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="featured-projects">
        {featured.map(([slug, discipline, role]) => {
          const project = projectPresentation[slug];
          return (
            <Link key={slug} className={`project glass-card ${project.tone}`} title="View case study"
              href={`/work/${slug}`} aria-label={`Explore ${project.name} case study`}>
              <div className="stage-top">
                <div>
                  <h3>{project.name}</h3>
                  <span>{discipline}</span>
                </div>
                <ArrowUpRight aria-hidden="true" size={21} />
              </div>
              <div className="project-stage">
                {project.image && (
                  <MosaicRevealImage
                    src={project.image} alt={project.alt ?? project.name}
                    sizes="(max-width: 760px) 85vw, 27vw"
                  />
                )}
              </div>
              <div className="project-info">
                <p>{project.headline}</p>
                <span>{role}</span>
              </div>
            </Link>
          );
        })}
      </div>
      <div className="more-work">
        <div>
          <h3>More client projects</h3>
          <p>Different challenges.<br />The same care in the details.</p>
          <Link className="text-link" href="/work">Explore all work & products <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="additional-projects">
          {additional.map(([slug, description]) => (
            <Link key={slug} className="work-row glass-card" href={`/work/${slug}`}>
              <h3>{projectPresentation[slug].name}</h3>
              <p>{description}</p>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteAndBrief() {
  return (
    <section id="quote" className="quote-showcase wrap" aria-labelledby="quote-title">
      <div>
        <p className="context-label section-label">Quote &amp; brief</p>
        <h2 id="quote-title">What would you like to build?</h2>
        <p>Every project is quoted individually by Emmanuel.</p>
        <div className="direct-links">
          <a href={`https://wa.me/${SITE.whatsapp}`} className="text-link">
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          </a>
          <a href={`mailto:${SITE.email}`} className="text-link">
            <Mail size={17} aria-hidden="true" /> Email
          </a>
        </div>
      </div>
      <BorderBeamCard>
        <form className="quick-start" action="/pricing#estimate" method="get">
          <label htmlFor="project-type">Start a project</label>
          <select name="projectType" id="project-type" defaultValue="">
            <option value="">Choose a project type</option>
            {PROJECT_TYPES.map((type) => <option key={type}>{type}</option>)}
          </select>
          <div className="quick-actions">
            <DistortionWaveButton className="solid-button" type="submit">
              Request a quote <ArrowUpRight size={17} aria-hidden="true" />
            </DistortionWaveButton>
            <Link href="/brief/crochet" className="brief-link" prefetch={false}>
              <FileText size={20} aria-hidden="true" />
              <span>Interactive brief<small>Private link required</small></span>
            </Link>
          </div>
        </form>
      </BorderBeamCard>
    </section>
  );
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="capabilities-section wrap"
      aria-labelledby="capabilities-title"
    >
      <div className="capabilities-intro">
        <div>
          <p className="context-label section-label">Capabilities</p>
          <h2 id="capabilities-title">Design and engineering, together.</h2>
        </div>
        <p>
          From new websites to complex platforms, we help you plan, build and
          improve the systems your organisation depends on.
        </p>
      </div>
      <SoftBodyAvatars />
      <div className="capabilities-list">
        <details className="glass-card" name="capabilities" open>
          <summary>
            <h3>Digital platforms</h3>
            <span className="details-symbol" aria-hidden="true"></span>
          </summary>
          <div className="details-content">
            <p>
              Connected systems for the way your organisation works. We bring
              complex workflows into a coherent experience for customers and the
              people behind the scenes.
            </p>
            <ul>
              <li>Customer & applicant portals</li>
              <li>Payments & integrations</li>
              <li>Operations & administration</li>
            </ul>
          </div>
        </details>
        <details className="glass-card" name="capabilities">
          <summary>
            <h3>Websites & commerce</h3>
            <span className="details-symbol" aria-hidden="true"></span>
          </summary>
          <div className="details-content">
            <p>
              Distinctive websites that make it easy to understand your business
              and take the next step. Designed for real content, real customers,
              and everyday use.
            </p>
            <ul>
              <li>Company & product websites</li>
              <li>Storefronts & ordering flows</li>
              <li>Content & publishing systems</li>
            </ul>
          </div>
        </details>
        <details className="glass-card" name="capabilities">
          <summary>
            <h3>Product engineering</h3>
            <span className="details-symbol" aria-hidden="true"></span>
          </summary>
          <div className="details-content">
            <p>
              A thoughtful technical partner for the product you’re building or
              improving. From architecture and implementation to making an
              existing system easier to maintain.
            </p>
            <ul>
              <li>Frontend & full-stack development</li>
              <li>System design & modernisation</li>
              <li>Performance & accessibility</li>
            </ul>
          </div>
        </details>
        <Link href="/services" className="text-link capability-link">
          Explore our capabilities
        </Link>
      </div>
    </section>
  );
}

export function Studio() {
  return (
    <section
      id="studio"
      className="studio-section"
      aria-labelledby="studio-title"
    >
      <div className="wrap studio-inner">
        <div className="studio-aside">
          <p className="context-label">The studio</p>
          <p className="studio-location">
            Based in Accra.
            <br />
            Working worldwide.
          </p>
        </div>
        <div className="studio-copy">
          <h2 id="studio-title">Work directly with the person building it.</h2>
          <p className="studio-lead">
            Kemma is a founder-led design and engineering studio based in Accra,
            building for organisations anywhere.
          </p>
          <p>
            You work directly with the person thinking through the problem,
            shaping the experience, and writing the software. Fewer layers
            between the idea and the people making it happen.
          </p>
          <div className="studio-principles">
            <div>
              <h3>Understand first.</h3>
              <p>
                Start with your people, your work, and the problem worth
                solving.
              </p>
            </div>
            <div>
              <h3>Make it clear.</h3>
              <p>Work through the experience together before building it.</p>
            </div>
            <div>
              <h3>Care for the details.</h3>
              <p>Build, test, and refine the things people depend on.</p>
            </div>
          </div>
          <Link href="/about" className="text-link studio-link">
            Meet the studio
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ContactBand() {
  return (
    <section
      id="contact"
      className="contact-section wrap"
      aria-labelledby="contact-title"
    >
      <div className="contact-heading">
        <h2 id="contact-title">Tell us what you have in mind.</h2>
      </div>
      <div className="contact-bottom">
        <p>A new product, a better website, or a problem worth untangling.</p>
        <DistortionWaveButton className="solid-button" href="/contact">
          Start a conversation <ArrowUpRight size={18} aria-hidden="true" />
        </DistortionWaveButton>
      </div>
    </section>
  );
}
