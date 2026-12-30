import { useRef } from 'react';
import { Link, useParams } from 'react-router';
import { gsap, useGSAP, MOTION, revealUp } from '../lib/motion';
import { projectBySlug, projects, serviceBySlug } from '../data';
import { getSeo } from '../seo';
import { SceneLabel } from '../components/Chrome';
import { CtaBand, PageHero } from '../components/Blocks';
import { ArrowUpRight } from '../components/Icons';
import { ProjectStack } from '../sections/Projects';
import NotFound from './NotFound';

export function ProjectsPage() {
  return (
    <>
      <PageHero
        label="Projects"
        crumbs={getSeo('/projects')!.crumbs}
        title={
          <>
            Projects & <span className="gradient-text">case studies.</span>
          </>
        }
        lead="A KYC mobile app, real-time call centers, Web3 wallets, AI-powered CRMs, enterprise automation, healthcare interfaces and marketplaces — built for clients and as in-house products."
      />
      <ProjectStack n="02" items={projects} headless />
      <CtaBand n="03" title={<>Want results like these? <span className="gradient-text">Let's talk.</span></>} />
    </>
  );
}

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const project = projectBySlug(slug);
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        revealUp(root.current);
        gsap.from('.case-visual', {
          scale: 1.15,
          autoAlpha: 0,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.case-visual', start: 'top 100%', end: 'top 40%', scrub: 1 },
        });
      });
    },
    { scope: root, dependencies: [slug], revertOnUpdate: true },
  );

  if (!project) return <NotFound />;
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const usedServices = project.services.map((s) => serviceBySlug(s)!).filter(Boolean);

  const webp = (src: string) => `${src}.webp`;
  const jpg = (src: string) => `${src}.jpg`;

  return (
    <>
      <PageHero
        key={project.slug}
        label="Case study"
        crumbs={getSeo(`/projects/${project.slug}`)!.crumbs}
        title={<>{project.title}</>}
        lead={project.description}
      >
        <div className="chips">
          {project.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="section case" ref={root} data-scene="Overview" style={{ ['--accent' as string]: project.accent }}>
        <div className="container case-grid">
          <div className="case-main">
            <SceneLabel n="02">Overview</SceneLabel>
            {project.overview.map((p) => (
              <p key={p} className="case-text reveal-up">
                {p}
              </p>
            ))}

            {project.gallery ? (
              <figure className="case-hero-shot reveal-up">
                <picture>
                  <source srcSet={webp(project.gallery[0].src)} type="image/webp" />
                  <img src={jpg(project.gallery[0].src)} alt={project.gallery[0].alt} width={1600} height={962} loading="lazy" />
                </picture>
              </figure>
            ) : (
              <div className="case-visual pc-visual glass" aria-hidden>
                <div className="pc-orb" />
                <div className="pc-window glass">
                  <div className="pc-window-bar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="pc-window-lines">
                    <span style={{ width: '72%' }} />
                    <span style={{ width: '48%' }} />
                    <span style={{ width: '86%' }} />
                    <span style={{ width: '34%' }} />
                  </div>
                  <div className="pc-window-grid">
                    <b />
                    <b />
                    <b />
                  </div>
                </div>
              </div>
            )}

            <h2 className="sub-title reveal-up">The challenge</h2>
            <p className="case-text reveal-up">{project.challenge}</p>

            <h2 className="sub-title reveal-up">The solution</h2>
            <ul className="pc-highlights case-highlights">
              {project.solution.map((h) => (
                <li key={h} className="reveal-up">
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <aside className="case-facts glass reveal-up">
            {project.client && (
              <div>
                <span className="mono fact-k">Client</span>
                <p>{project.client}</p>
              </div>
            )}
            <div>
              <span className="mono fact-k">Role</span>
              <p>{project.role}</p>
            </div>
            {project.period && (
              <div>
                <span className="mono fact-k">Timeline</span>
                <p>{project.period}</p>
              </div>
            )}
            <div>
              <span className="mono fact-k">Platform</span>
              <p>{project.platform}</p>
            </div>
            <div>
              <span className="mono fact-k">Category</span>
              <p>{project.kind}</p>
            </div>
            <div>
              <span className="mono fact-k">Tech</span>
              <div className="chips case-chips">
                {project.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="mono fact-k">Services</span>
              {usedServices.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="text-link">
                  {s.title}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section case-features" data-scene="Features" style={{ ['--accent' as string]: project.accent }}>
        <div className="container">
          <div className="section-head">
            <SceneLabel n="03">Key features</SceneLabel>
            <h2 className="section-title">
              What we <span className="gradient-text">built.</span>
            </h2>
          </div>
          <div className="feature-grid">
            {project.features.map((f, i) => (
              <div key={f.title} className="feature-card glass">
                <span className="mono process-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(project.gallery || project.video) && (
        <section className="section case-gallery" data-scene="Screens">
          <div className="container">
            <div className="section-head">
              <SceneLabel n="04">Inside the product</SceneLabel>
              <h2 className="section-title">
                Real <span className="gradient-text">screens.</span>
              </h2>
              <p className="section-sub muted">Captured from the working app. Personal details are blurred.</p>
            </div>
            {project.video && (
              <div className="case-video glass">
                <video controls preload="none" playsInline poster={project.video.poster} width={1920} height={1080}>
                  <source src={project.video.src} type="video/mp4" />
                </video>
              </div>
            )}
            <div className="gallery-grid">
              {project.gallery?.slice(1).map((g) => (
                <figure key={g.src} className="gallery-item glass">
                  <picture>
                    <source srcSet={webp(g.src)} type="image/webp" />
                    <img src={jpg(g.src)} alt={g.alt} width={1600} height={962} loading="lazy" />
                  </picture>
                  {g.caption && <figcaption className="muted">{g.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section case-results" data-scene="Results">
        <div className="container">
          <div className="results-panel glass">
            <SceneLabel n={project.gallery || project.video ? '05' : '04'}>Results</SceneLabel>
            <ul className="results-list">
              {project.results.map((r) => (
                <li key={r}>
                  <span className="check-dot" aria-hidden>
                    ✓
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section next-project" data-scene="Next project">
        <div className="container">
          <Link to={`/projects/${next.slug}`} className="next-card glass">
            <span className="mono">Next case study</span>
            <span className="next-title">{next.title}</span>
            <ArrowUpRight width={32} height={32} />
          </Link>
        </div>
      </section>
      <CtaBand n="04" />
    </>
  );
}
