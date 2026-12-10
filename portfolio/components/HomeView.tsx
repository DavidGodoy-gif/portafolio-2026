import HomeAnimatedName from './HomeAnimatedName'
import {hasImageAsset} from '@/lib/sanity-image'
import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity'
import type { HomeContent, HomeImage } from '@/lib/home'

function Picture({image, portrait = false, priority = false}: {image: HomeImage; portrait?: boolean; priority?: boolean}) {
  if (!hasImageAsset(image)) return null
  return <Image src={urlFor(image).width(portrait ? 360 : 1400).auto('format').url()} alt={image.alt || ''} fill sizes={portrait ? '160px' : '(min-width: 1200px) 700px, (min-width: 768px) 55vw, 100vw'} className={portrait ? 'portrait-photo' : 'project-photo'} priority={priority} />
}
export default function HomeView({content: c, preview}: {content: HomeContent; preview?: string}) {
  const identity = (c.identity || 'David Godoy · Senior Product Designer').split(' · ')
  return <main className="portfolio-home portfolio-home-redesign">
    {preview && <aside className="home-preview" role="status">{preview}</aside>}
    <section className="home-hero" aria-labelledby="hero-title">
      <HomeAnimatedName name={identity[0]}/><p className="hero-identity">{identity.slice(1).join(' · ')}</p>
      <h1 id="hero-title">{c.headline} <span>{c.headlineAccent}</span></h1>
      {c.description && <p className="hero-description">{c.description}</p>}
      <div className="home-actions"><a className="home-button" href="#trabajo">{c.primaryLabel} <span aria-hidden>↗</span></a><Link href="/sobre-mi">{c.aboutLabel} <span aria-hidden>→</span></Link></div>
    </section>
    <section className="home-automation" aria-labelledby="automation-title"><Image src="/portfolio-icons/automation.svg" width={131} height={142} alt="" /><div><h2 id="automation-title">Casos de automatización con IA</h2><p>Cómo aplico IA al análisis, la documentación y la conexión entre diseño y desarrollo.</p><Link className="outline-button" href="/automatizaciones">Ver automatizaciones <span aria-hidden>→</span></Link></div></section>
    {(c.projects.length>0) && <section id="trabajo" className="home-work" aria-labelledby="work-title">
      <div className="section-intro"><Image src="/portfolio-icons/design.svg" width={80} height={80} alt="" /><div>{c.workTitle && <h2 id="work-title">{c.workTitle}</h2>}{c.workIntro && <p>{c.workIntro}</p>}</div></div>
      <div className="home-projects">{c.projects.map((p, i) => <article key={p._key} className={`home-project ${i === 0 ? 'featured' : ''}`}>
        <Link className="project-media" href={`/casos/${p.slug}`} aria-label={`Ver caso: ${p.title}`}>{hasImageAsset(p.image) ? <Picture image={p.image!} priority={i === 0} /> : hasImageAsset(p.thumbnail) ? <Picture image={p.thumbnail!} priority={i === 0} /> : null}</Link>
        <div className="project-copy"><h3>{p.title}</h3><p className="project-description">{p.description || p.summary}</p><div className="project-card-footer"><p className="project-contribution">{p.contribution}</p><Link className="outline-button" href={`/casos/${p.slug}`}>{p.linkLabel} <span aria-hidden>→</span></Link></div></div>
      </article>)}</div>
    </section>}
    {(c.steps.length>0) && <section className="home-process" aria-labelledby="process-title"><div className="process-heading"><Image src="/portfolio-icons/process.svg" width={46} height={60} alt="" />{c.processTitle && <h2 id="process-title">{c.processTitle}</h2>}</div><div className="home-steps">{c.steps.map((s,i) => <article key={s._key}><h3><span aria-hidden>0{i+1} / </span>{s.title}</h3><p>{s.description}</p></article>)}</div></section>}
    {(c.aboutTitle || c.aboutText || hasImageAsset(c.portrait)) && <section className="home-bio" aria-labelledby="about-title"><div>{c.aboutLabel && <p className="home-eyebrow">{c.aboutLabel}</p>}{hasImageAsset(c.portrait) && <div className="home-portrait"><Picture image={c.portrait!} portrait /></div>}</div><div>{c.aboutTitle && <h2 id="about-title">{c.aboutTitle}</h2>}{c.aboutText && <p>{c.aboutText}</p>}<div className="home-actions"><Link href="/sobre-mi">{c.aboutLinkLabel} <span aria-hidden>→</span></Link>{c.cv && c.cvLabel && <a href={c.cv} target="_blank" rel="noreferrer">{c.cvLabel} <span aria-hidden>↗</span></a>}</div></div></section>}
    {(c.contactTitle || c.contactText) && <section className="home-contact" id="contacto" aria-labelledby="contact-title"><div>{c.contactLabel && <p className="home-eyebrow">{c.contactLabel}</p>}{c.contactTitle && <h2 id="contact-title">{c.contactTitle}</h2>}{c.contactText && <p>{c.contactText}</p>}</div><div className="home-actions">{c.email && c.emailLabel && <a className="home-button" href={`mailto:${c.email}`}>{c.emailLabel} <span aria-hidden>↗</span></a>}{c.linkedinUrl && c.linkedinLabel && <a className="home-outline" href={c.linkedinUrl} target="_blank" rel="noreferrer">{c.linkedinLabel} <span aria-hidden>↗</span></a>}{c.cv && c.cvLabel && <a href={c.cv} target="_blank" rel="noreferrer">{c.cvLabel} <span aria-hidden>↗</span></a>}</div></section>}
  </main>
}
