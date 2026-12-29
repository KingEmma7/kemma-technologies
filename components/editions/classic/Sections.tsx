import Link from "next/link";
import Image from "next/image";
import { Sculpture } from "./Sculpture";
import styles from "./classic.module.css";

export function Hero() {
  return (
    <section id="home" className={`${styles.hero} ${styles.wrap}`} aria-labelledby="hero-title">
      <div className={styles.heroCopy}>
        <h1 id="hero-title">
          Thoughtful design.
          <br />
          Serious
          <br />
          <span className={styles.quietType}>engineering.</span>
        </h1>
        <p className={styles.heroDescription}>
          We turn complex ideas into clear, dependable digital products.
          Considered at every layer.
        </p>
        <Link className={styles.primaryLink} href="#work">
          Explore our work{" "}
          <span className={styles.roundArrow} aria-hidden="true">
            ↓
          </span>
        </Link>
      </div>
      <Sculpture />
    </section>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      className={`${styles.workSection} ${styles.wrap}`}
      aria-labelledby="work-title"
    >
      <div className={styles.sectionHeading}>
        <div>
          <h2 id="work-title">Selected work</h2>
        </div>
        <p>
          Different challenges.
          <br />
          The same care in the details.
        </p>
      </div>
      <div className={styles.featuredProjects}>
        <Link
          className={`${styles.project} ${styles.projectIsgm}`}
          href="/work/isgm-platform"
          aria-label="Explore ISGM case study"
        >
          <div className={styles.projectStage}>
            <div className={styles.stageTop}>
              <span>ISGM</span>
              <span className={styles.stageDiscipline}>Institutional platform</span>
            </div>
            <div className={styles.browserFrame}>
              <Image
                src="/design/isgm.png"
                alt="ISGM homepage showing a smiling woman receiving her certificate"
                width="1274"
                height="716"
                loading="lazy"
                sizes="(max-width: 760px) 90vw, 45vw"
              />
            </div>
          </div>
          <div className={styles.projectInfo}>
            <div>
              <h3>A connected platform for ISGM.</h3>
              <p>
                ISGM <span>·</span> Product design & full-stack engineering
              </p>
            </div>
            <span className={styles.projectAction}>View case study</span>
          </div>
        </Link>
        <Link
          className={`${styles.project} ${styles.projectBakery}`}
          href="/work/estees-bakery"
          aria-label="Explore Cakes by Estee case study"
        >
          <div className={styles.projectStage}>
            <div className={styles.stageTop}>
              <span>Cakes by Estee</span>
              <span className={styles.stageDiscipline}>Commerce experience</span>
            </div>
            <div className={styles.browserFrame}>
              <Image
                src="/design/bakery.png"
                alt="Cakes by Estee storefront with its cake collection and ordering journeys"
                width="1274"
                height="716"
                loading="lazy"
                sizes="(max-width: 760px) 90vw, 45vw"
              />
            </div>
          </div>
          <div className={styles.projectInfo}>
            <div>
              <h3>Online ordering for Cakes by Estee.</h3>
              <p>
                Cakes by Estee <span>·</span> Website & commerce
              </p>
            </div>
            <span className={styles.projectAction}>View case study</span>
          </div>
        </Link>
        <Link
          className={`${styles.project} ${styles.projectRepublic}`}
          href="/work/57republic"
          aria-label="Explore 57REPUBLIC case study"
        >
          <div className={styles.projectStage}>
            <div className={styles.stageTop}>
              <span>57REPUBLIC</span>
              <span className={styles.stageDiscipline}>Fashion commerce</span>
            </div>
            <div className={styles.browserFrame}>
              <Image
                src="/design/57republic.jpg"
                alt="57REPUBLIC storefront featuring a Trosky graphic T-shirt"
                width={1265}
                height={712}
                loading="lazy"
                sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 30vw"
              />
            </div>
          </div>
          <div className={styles.projectInfo}>
            <div>
              <h3>A storefront for 57REPUBLIC.</h3>
              <p>57REPUBLIC <span>·</span> Website &amp; commerce</p>
            </div>
            <span className={styles.projectAction}>View case study</span>
          </div>
        </Link>
      </div>
      <details className={styles.moreWork}>
        <summary className={styles.moreWorkBar}>
          <span>More client projects</span>
          <span className={styles.detailsSymbol} aria-hidden="true" />
        </summary>
        <div className={styles.additionalProjects}>
          <Link className={styles.workRow} href="/work/constract">
            <h3>Constract</h3>
            <p>Marketplace & business systems</p>
          </Link>
          <Link className={styles.workRow} href="/work/kofi-asiedu-mahama">
            <h3>Kofi Asiedu Mahama</h3>
            <p>Author platform & digital sales</p>
          </Link>
          <Link className={styles.workRow} href="/work/ars-wovenu-memorial-chapel">
            <h3>Wovenu Memorial Chapel</h3>
            <p>Community & institutional website</p>
          </Link>
        </div>
        <Link className={`${styles.textLink} ${styles.workIndexLink}`} href="/work">
          Explore all work & products
        </Link>
      </details>
    </section>
  );
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className={`${styles.capabilitiesSection} ${styles.wrap}`}
      aria-labelledby="capabilities-title"
    >
      <div className={styles.capabilitiesIntro}>
        <h2 id="capabilities-title">Design and engineering, together.</h2>
        <p>
          From new websites to complex platforms, we help you plan, build and
          improve the systems your organisation depends on.
        </p>
      </div>
      <div className={styles.capabilitiesList}>
        <details name="capabilities" open>
          <summary>
            <h3>Digital platforms</h3>
            <span className={styles.detailsSymbol} aria-hidden="true"></span>
          </summary>
          <div className={styles.detailsContent}>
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
        <details name="capabilities">
          <summary>
            <h3>Websites & commerce</h3>
            <span className={styles.detailsSymbol} aria-hidden="true"></span>
          </summary>
          <div className={styles.detailsContent}>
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
        <details name="capabilities">
          <summary>
            <h3>Product engineering</h3>
            <span className={styles.detailsSymbol} aria-hidden="true"></span>
          </summary>
          <div className={styles.detailsContent}>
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
        <Link href="/services" className={`${styles.textLink} ${styles.capabilityLink}`}>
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
      className={styles.studioSection}
      aria-labelledby="studio-title"
    >
      <div className={`${styles.wrap} ${styles.studioInner}`}>
        <div className={styles.studioAside}>
          <p className={styles.contextLabel}>The studio</p>
          <p className={styles.studioLocation}>
            Based in Accra.
            <br />
            Working worldwide.
          </p>
        </div>
        <div className={styles.studioCopy}>
          <h2 id="studio-title">Work directly with the person building it.</h2>
          <p className={styles.studioLead}>
            Kemma is a founder-led design and engineering studio based in Accra,
            building for organisations anywhere.
          </p>
          <p>
            You work directly with the person thinking through the problem,
            shaping the experience, and writing the software. Fewer layers
            between the idea and the people making it happen.
          </p>
          <div className={styles.studioPrinciples}>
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
          <Link href="/about" className={`${styles.textLink} ${styles.studioLink}`}>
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
      className={`${styles.contactSection} ${styles.wrap}`}
      aria-labelledby="contact-title"
    >
      <div className={styles.contactHeading}>
        <h2 id="contact-title">Tell us what you have in mind.</h2>
      </div>
      <div className={styles.contactBottom}>
        <p>A new product, a better website, or a problem worth untangling.</p>
        <Link className={styles.solidButton} href="/contact">
          Start a conversation
        </Link>
      </div>
    </section>
  );
}
