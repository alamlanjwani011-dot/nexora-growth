"use client";

import { useEffect } from "react";
import { ArrowUpRight, Check, ChevronRight, Sparkles, Target, Megaphone, MousePointerClick, Workflow, Layers3, BarChart3, Building2, Dumbbell, Utensils, GraduationCap, BriefcaseBusiness, Bot, MessagesSquare, Search, Palette, Gauge, ShieldCheck } from "lucide-react";

const services = [
  { icon: Target, number: "01", title: "Lead Generation", text: "Campaigns designed to attract relevant prospects and turn interest into qualified enquiries.", tags: "Meta · Google · Local targeting" },
  { icon: Megaphone, number: "02", title: "Meta & Google Ads", text: "Paid campaigns with clear targeting, thoughtful creative, testing and ongoing optimization.", tags: "Facebook · Instagram · Search" },
  { icon: MousePointerClick, number: "03", title: "Landing Pages", text: "Focused pages that explain your offer, build trust and make it easy for customers to enquire.", tags: "Conversion-focused design" },
  { icon: Workflow, number: "04", title: "AI Automation", text: "Practical workflows that reduce repetitive admin and help your business respond more efficiently.", tags: "AI workflows · Integrations" },
  { icon: MessagesSquare, number: "05", title: "CRM & Lead Follow-up", text: "Organize incoming leads, structure follow-ups and help reduce missed opportunities.", tags: "Lead pipelines · Follow-up flows" },
  { icon: Palette, number: "06", title: "Ad Creative & Content", text: "Clear, consistent messaging and creative direction that helps your business stand out.", tags: "Ad concepts · Content direction" },
  { icon: Search, number: "07", title: "Local Search Presence", text: "Improve how local customers discover your business through search-focused planning.", tags: "Local SEO · Search visibility" },
  { icon: BarChart3, number: "08", title: "Growth Strategy & Reporting", text: "Set priorities, track meaningful indicators and make better decisions with a clear plan.", tags: "Planning · Measurement" },
  { icon: Gauge, number: "09", title: "Website Experience", text: "Modern, responsive web experiences that communicate your value and support enquiries.", tags: "Responsive websites · UX" }
];

const industries = [
  { icon: Building2, name: "Home services", detail: "HVAC, plumbing, electrical and local contractors" },
  { icon: Dumbbell, name: "Fitness & wellness", detail: "Gyms, studios and wellness businesses" },
  { icon: Utensils, name: "Food & hospitality", detail: "Cafes, restaurants and local food brands" },
  { icon: GraduationCap, name: "Education", detail: "Training providers, academies and educators" },
  { icon: BriefcaseBusiness, name: "Professional services", detail: "Consultants and service-led businesses" }
];

const capabilities = [
  { icon: Megaphone, title: "Paid media", text: "Campaign planning, audience research and performance optimization." },
  { icon: Palette, title: "Creative & design", text: "Visual direction, ad concepts and brand-consistent content." },
  { icon: Bot, title: "Automation & web", text: "AI workflows, landing pages and connected digital tools." }
];

export default function Home() {
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <header className="nav-wrap"><nav className="nav container">
        <a className="brand" href="#" aria-label="Nexora Growth home"><span className="brand-mark">N</span><span>NEXORA<span className="brand-light"> GROWTH</span></span></a>
        <div className="nav-links"><a href="#services">Services</a><a href="#industries">Industries</a><a href="#team">Our team</a><a href="#about">About</a></div>
        <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={16}/></a>
        <a className="mobile-menu" href="#services" aria-label="Jump to services">☰</a>
      </nav></header>

      <section className="hero">
        <div className="hero-grid"></div><div className="hero-glow"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> SMARTER SYSTEMS. STRONGER GROWTH.</div>
            <h1>Turn attention<br/>into <span>opportunity.</span></h1>
            <p className="hero-lede">Nexora Growth helps ambitious businesses attract better prospects, improve their digital presence and build smarter customer acquisition systems.</p>
            <div className="hero-actions"><a className="button button-primary" href="#contact">Let’s build your growth plan <ArrowUpRight size={17}/></a><a className="text-link" href="#services">Explore our services <ChevronRight size={17}/></a></div>
            <div className="hero-note"><span className="note-line"></span><span>Growth Powered by Intelligence.</span></div>
          </div>
          <div className="hero-art" aria-label="Animated abstract growth visualization">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
            <div className="art-core"><div className="core-icon"><Sparkles size={34}/></div><span>INTELLIGENCE<br/>IN MOTION</span></div>
            <div className="float-card card-top"><span className="mini-label">GROWTH SYSTEM</span><div className="card-metric"><span className="metric-dot"></span> Built around you</div></div>
            <div className="float-card card-bottom"><span className="mini-label">THE NEXT STEP</span><div className="card-metric">Clarity <ArrowUpRight size={15}/></div></div>
            <div className="art-caption">STRATEGY <i>×</i> CREATIVE <i>×</i> TECHNOLOGY</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>INDEPENDENT THINKING. CONNECTED EXECUTION.</span><span>USA · CANADA · BEYOND</span></div>
      </section>

      <section className="intro section-pad" id="about"><div className="container intro-grid reveal">
        <div><div className="section-kicker">01 / THE BIG PICTURE</div><h2>Growth is not one tactic.<br/><span>It is a connected system.</span></h2></div>
        <div className="intro-text"><p>More traffic is not always the answer. Sustainable growth happens when your message, marketing and customer journey work together.</p><p>Nexora Growth brings those pieces into focus — helping small businesses make smarter decisions and create momentum with a practical, connected approach.</p><a className="under-link" href="#contact">Let’s find your next opportunity <ArrowUpRight size={16}/></a></div>
      </div></section>

      <section className="services section-pad" id="services"><div className="container">
        <div className="section-heading reveal"><div><div className="section-kicker">02 / WHAT WE DO</div><h2>Digital growth, built<br/><span>around your business.</span></h2></div><p>From the first click to the follow-up conversation, we connect the key parts of your customer acquisition journey.</p></div>
        <div className="service-grid">{services.map((s) => { const Icon = s.icon; return <article className="service-card reveal" key={s.number}><div className="service-top"><span>{s.number}</span><Icon size={23} strokeWidth={1.6}/></div><h3>{s.title}</h3><p>{s.text}</p><small>{s.tags}</small><a href="#contact" aria-label={`Discuss ${s.title}`}><ArrowUpRight size={18}/></a></article>; })}</div>
      </div></section>

      <section className="industries section-pad" id="industries"><div className="container industry-layout reveal">
        <div><div className="section-kicker">03 / WHO WE HELP</div><h2>Built for businesses<br/><span>ready to move.</span></h2><p className="industry-lede">We work across service-led and customer-focused industries. The strategy starts with your business, not a one-size-fits-all template.</p><a className="under-link" href="#contact">Tell us about your business <ArrowUpRight size={16}/></a></div>
        <div className="industry-list">{industries.map((item) => { const Icon = item.icon; return <div className="industry-item" key={item.name}><div className="industry-icon"><Icon size={21}/></div><div><h3>{item.name}</h3><p>{item.detail}</p></div><ChevronRight size={18}/></div>; })}</div>
      </div></section>

      <section className="founder section-pad" id="founder"><div className="container founder-layout reveal">
        <div className="founder-visual"><div className="founder-frame"><div className="founder-initials">MA</div><span>FOUNDER / NEXORA GROWTH</span></div><div className="founder-orbit"></div></div>
        <div className="founder-copy"><div className="section-kicker">04 / THE FOUNDER</div><h2>Meet the person<br/><span>behind the vision.</span></h2><h3>Muhammad Alam</h3><div className="founder-role">Founder & Growth Strategist</div><p>Nexora Growth was founded with a clear focus: helping ambitious businesses make better use of digital marketing, technology and intelligent customer acquisition systems.</p><p>Alam leads the agency’s direction, client communication and growth planning — bringing strategy, practical execution and a learning mindset together for every project.</p><a className="under-link" href="#contact">Connect with Nexora Growth <ArrowUpRight size={16}/></a></div>
      </div></section>

      <section className="team section-pad" id="team"><div className="container">
        <div className="section-heading reveal"><div><div className="section-kicker">05 / HOW WE BRING IT TOGETHER</div><h2>Specialist skills.<br/><span>One connected team.</span></h2></div><p>Projects are supported by the right mix of specialist capabilities, coordinated around your goals and scope.</p></div>
        <div className="capability-grid">{capabilities.map((c) => { const Icon = c.icon; return <article className="capability-card reveal" key={c.title}><div className="capability-icon"><Icon size={23}/></div><h3>{c.title}</h3><p>{c.text}</p></article>; })}</div>
        <p className="team-note"><ShieldCheck size={15}/> Specialist support is engaged according to each project’s needs.</p>
      </div></section>

      <section className="process section-pad" id="process"><div className="container"><div className="section-kicker">06 / HOW WE WORK</div><div className="section-heading reveal"><h2>Clear thinking.<br/><span>Purposeful action.</span></h2><p>No mystery process. Just thoughtful work, open communication and a focus on the next meaningful step.</p></div>
        <div className="steps"><article className="reveal"><span>01</span><h3>Understand</h3><p>We learn about your goals, audience, offer and current challenges before recommending a direction.</p></article><article className="reveal"><span>02</span><h3>Build</h3><p>We shape the strategy and create the campaigns, pages and systems needed to put it into action.</p></article><article className="reveal"><span>03</span><h3>Improve</h3><p>We review what is working, identify friction and refine the approach as your business evolves.</p></article></div>
      </div></section>

      <section className="contact section-pad" id="contact"><div className="container contact-layout reveal"><div><div className="section-kicker">07 / START A CONVERSATION</div><h2>Ready for a<br/><span>smarter next step?</span></h2><p>Tell us where you want to go. We’ll start with a conversation about your goals and what could move your business forward.</p></div><div className="contact-card"><div className="contact-card-top"><span>LET’S TALK GROWTH</span><Sparkles size={20}/></div><h3>Have a project in mind?</h3><p>Reach out and tell us a little about your business.</p><a className="button button-primary contact-button" href="mailto:hello@nexoragrowth.com?subject=Growth%20enquiry">Email Nexora Growth <ArrowUpRight size={17}/></a><small>Contact email should be verified before launch.</small></div></div></section>

      <footer className="footer"><div className="container footer-main"><a className="brand" href="#"><span className="brand-mark">N</span><span>NEXORA<span className="brand-light"> GROWTH</span></span></a><p>Growth Powered by Intelligence.</p><a href="#contact">Start a conversation <ArrowUpRight size={15}/></a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Nexora Growth. All rights reserved.</span><span>Independent growth partner for ambitious businesses.</span></div></footer>
    </main>
  );
}