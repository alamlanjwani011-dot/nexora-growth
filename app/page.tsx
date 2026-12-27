import { ArrowUpRight, Check, ChevronRight, Menu, Sparkles, Target, Zap, BarChart3, MousePointerClick, Workflow, Megaphone, Layers3, Building2, Dumbbell, Utensils, GraduationCap, BriefcaseBusiness } from "lucide-react";

const services = [
  { icon: Target, number: "01", title: "Lead Generation", text: "Build a predictable pipeline of qualified prospects with campaigns designed around your ideal customers." },
  { icon: Megaphone, number: "02", title: "Paid Advertising", text: "Reach the right audience with strategic Meta and Google campaigns, backed by continuous optimization." },
  { icon: MousePointerClick, number: "03", title: "Landing Pages", text: "Turn more clicks into enquiries with clear messaging, focused design and conversion-first experiences." },
  { icon: Workflow, number: "04", title: "AI & Automation", text: "Reduce repetitive work and respond faster with practical automations that support your operations." },
  { icon: Layers3, number: "05", title: "Creative & Content", text: "Make your brand easier to notice with purposeful ad creative, content direction and consistent messaging." },
  { icon: BarChart3, number: "06", title: "Growth Strategy", text: "Bring your channels together with a focused plan, useful measurement and clear next steps." }
];

const industries = [
  { icon: Building2, name: "Home services", detail: "HVAC, plumbing, electrical and local contractors" },
  { icon: Dumbbell, name: "Fitness & wellness", detail: "Gyms, studios and wellness businesses" },
  { icon: Utensils, name: "Food & hospitality", detail: "Cafes, restaurants and local food brands" },
  { icon: GraduationCap, name: "Education", detail: "Training providers, academies and educators" },
  { icon: BriefcaseBusiness, name: "Professional services", detail: "Consultants and service-led businesses" }
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#" aria-label="Nexora Growth home"><span className="brand-mark">N</span><span>NEXORA<span className="brand-light"> GROWTH</span></span></a>
          <div className="nav-links"><a href="#services">Services</a><a href="#industries">Industries</a><a href="#process">Our approach</a><a href="#about">About</a></div>
          <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={16}/></a>
          <a className="mobile-menu" href="#services" aria-label="Jump to services"><Menu size={23}/></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grid"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> SMARTER SYSTEMS. STRONGER GROWTH.</div>
            <h1>Make your next<br/><span>move your best.</span></h1>
            <p className="hero-lede">We help ambitious businesses turn attention into opportunity with intelligent marketing, better digital experiences and systems built to scale.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Build your growth plan <ArrowUpRight size={17}/></a><a className="text-link" href="#services">Explore what we do <ChevronRight size={17}/></a></div>
            <div className="hero-note"><span className="note-line"></span><span>Growth Powered by Intelligence.</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract growth visualization">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
            <div className="art-core"><div className="core-icon"><Sparkles size={34}/></div><span>INTELLIGENCE<br/>IN MOTION</span></div>
            <div className="float-card card-top"><span className="mini-label">GROWTH SYSTEM</span><div className="card-metric"><span className="metric-dot"></span> Built around you</div></div>
            <div className="float-card card-bottom"><span className="mini-label">THE NEXT STEP</span><div className="card-metric">Clarity <ArrowUpRight size={15}/></div></div>
            <div className="art-caption">STRATEGY <i>×</i> CREATIVE <i>×</i> TECHNOLOGY</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>INDEPENDENT THINKING. CONNECTED EXECUTION.</span><span>USA&nbsp;&nbsp; · &nbsp;&nbsp;CANADA&nbsp;&nbsp; · &nbsp;&nbsp;BEYOND</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="container intro-grid">
          <div><div className="section-kicker">01 / THE BIG PICTURE</div><h2>Growth isn’t one tactic.<br/><span>It’s a connected system.</span></h2></div>
          <div className="intro-text"><p>More traffic is not always the answer. Sustainable growth happens when your message, marketing and customer journey work together.</p><p>Nexora Growth brings those pieces into focus — helping small businesses make smarter decisions and create momentum that lasts.</p><a className="under-link" href="#contact">Let’s find your next opportunity <ArrowUpRight size={16}/></a></div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="container">
          <div className="section-heading"><div><div className="section-kicker">02 / WHAT WE DO</div><h2>Everything working<br/><span>toward one goal.</span></h2></div><p>Practical growth services, connected by strategy and focused on the outcomes that matter to your business.</p></div>
          <div className="service-grid">{services.map((s) => { const Icon = s.icon; return <article className="service-card" key={s.number}><div className="service-top"><span>{s.number}</span><Icon size={23} strokeWidth={1.6}/></div><h3>{s.title}</h3><p>{s.text}</p><a href="#contact" aria-label={`Discuss ${s.title}`}><ArrowUpRight size={18}/></a></article>; })}</div>
        </div>
      </section>

      <section className="industries section-pad" id="industries">
        <div className="container industry-layout">
          <div><div className="section-kicker">03 / WHO WE HELP</div><h2>Built for businesses<br/><span>ready to move.</span></h2><p className="industry-lede">We work across service-led and customer-focused industries. The strategy starts with your business, not a one-size-fits-all template.</p><a className="under-link" href="#contact">Tell us about your business <ArrowUpRight size={16}/></a></div>
          <div className="industry-list">{industries.map((item) => { const Icon = item.icon; return <div className="industry-item" key={item.name}><div className="industry-icon"><Icon size={21}/></div><div><h3>{item.name}</h3><p>{item.detail}</p></div><ChevronRight size={18}/></div>; })}</div>
        </div>
      </section>

      <section className="process section-pad" id="process">
        <div className="container"><div className="section-kicker">04 / HOW WE WORK</div><div className="section-heading"><h2>Clear thinking.<br/><span>Purposeful action.</span></h2><p>No mystery process. Just thoughtful work, open communication and a focus on the next meaningful step.</p></div>
          <div className="steps"><article><span>01</span><h3>Understand</h3><p>We learn about your goals, audience, offer and current challenges before recommending a direction.</p></article><article><span>02</span><h3>Build</h3><p>We shape the strategy and create the campaigns, pages and systems needed to put it into action.</p></article><article><span>03</span><h3>Improve</h3><p>We review what is working, identify friction and refine the approach as your business evolves.</p></article></div>
        </div>
      </section>

      <section className="demo section-pad">
        <div className="container demo-panel"><div className="demo-content"><div className="section-kicker">A LOOK AT THE THINKING</div><h2>Strategy should feel<br/><span>specific to you.</span></h2><p>For example, a winter campaign for a heating company might focus on furnace repair, heat pump installation and seasonal maintenance — with a clear path from ad to enquiry.</p><div className="demo-disclaimer"><Check size={15}/> Illustrative example only — not a client case study.</div></div><div className="demo-visual"><div className="demo-window"><div className="window-bar"><span></span><span></span><span></span><small>CAMPAIGN CONCEPT / 001</small></div><div className="window-body"><div className="window-tag">WINTER HOME COMFORT</div><h3>Stay warm.<br/>Stay ready.</h3><p>Heating solutions for the season ahead.</p><div className="window-cta">Explore heating services <ArrowUpRight size={14}/></div><div className="window-foot">NORTHSTAR HEATING & COOLING <span>DEMO CONCEPT</span></div></div></div><div className="demo-orb"></div></div></div>
      </section>

      <section className="contact section-pad" id="contact"><div className="container contact-layout"><div><div className="section-kicker">05 / START A CONVERSATION</div><h2>Ready for a<br/><span>smarter next step?</span></h2><p>Tell us where you want to go. We’ll start with a conversation about your goals and what could move your business forward.</p></div><div className="contact-card"><div className="contact-card-top"><span>LET’S TALK GROWTH</span><Sparkles size={20}/></div><h3>Have a project in mind?</h3><p>Reach out and tell us a little about your business.</p><a className="button button-primary contact-button" href="mailto:hello@nexoragrowth.com?subject=Growth%20enquiry">Email Nexora Growth <ArrowUpRight size={17}/></a><small>Replace this email with your verified business inbox before launch.</small></div></div></section>

      <footer className="footer"><div className="container footer-main"><a className="brand" href="#"><span className="brand-mark">N</span><span>NEXORA<span className="brand-light"> GROWTH</span></span></a><p>Growth Powered by Intelligence.</p><a href="#contact">Start a conversation <ArrowUpRight size={15}/></a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Nexora Growth. All rights reserved.</span><span>Independent growth partner for ambitious businesses.</span></div></footer>
    </main>
  );
}