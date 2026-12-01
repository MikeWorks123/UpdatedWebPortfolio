"use client";

import Image from "next/image";
import Script from "next/script";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Bot,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Cloud,
  Code2,
  Database,
  FileCheck2,
  GitBranch,
  Layers3,
  LockKeyhole,
  Mail,
  Menu,
  Network,
  PackageCheck,
  PanelTop,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  type CSSProperties,
  FormEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback": () => void;
          theme: "light";
        },
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}

type Project = {
  title: string;
  category: string;
  summary: string;
  contribution: string;
  tags: string[];
  icon: LucideIcon;
  accent: string;
};

const projects: Project[] = [
  {
    title: "Procurement Management",
    category: "Finance & Procurement",
    summary:
      "A centralized purchasing workflow covering vendor quotations, price comparison, approval routing, documents, and request tracking.",
    contribution:
      "Process discovery, architecture, Power Apps, workflows, UAT, deployment, training, and go-live support.",
    tags: ["Power Apps", "Power Automate", "SharePoint"],
    icon: PackageCheck,
    accent: "violet",
  },
  {
    title: "Request for Payment",
    category: "Finance Operations",
    summary:
      "A guided system for reimbursements, cash advances, liquidation, attachments, finance review, and multi-level approvals.",
    contribution:
      "Requirements analysis, data model, validation, approvals, UAT, rollout, and production support.",
    tags: ["Power Apps", "Approvals", "Microsoft 365"],
    icon: CircleDollarSign,
    accent: "blue",
  },
  {
    title: "HR Clearance",
    category: "Human Resources",
    summary:
      "A multi-department clearance application with assigned reviewers, status visibility, remarks, and automated notifications.",
    contribution:
      "Cross-functional process mapping, permissions, automation, user training, and post-launch support.",
    tags: ["Power Apps", "Power Automate", "Role Security"],
    icon: ClipboardCheck,
    accent: "teal",
  },
  {
    title: "Asset Management",
    category: "Operations",
    summary:
      "A searchable source of truth for asset records, assignments, accountability, locations, status, and operational monitoring.",
    contribution:
      "Business analysis, database design, application delivery, access control, UAT, and adoption support.",
    tags: ["Power Apps", "Data Model", "Automation"],
    icon: Blocks,
    accent: "amber",
  },
  {
    title: "Event Scheduling",
    category: "Shared Services",
    summary:
      "A structured scheduling application for event submission, ownership, coordination, status tracking, and stakeholder updates.",
    contribution:
      "Workflow design, interface development, automation, UAT coordination, deployment, and training.",
    tags: ["Power Apps", "Scheduling", "Notifications"],
    icon: PanelTop,
    accent: "rose",
  },
  {
    title: "Supply & Logistics",
    category: "Operations",
    summary:
      "An operational monitoring system for supply requests, delivery stages, ownership, status updates, and team coordination.",
    contribution:
      "Process analysis, status model, development, workflow automation, deployment, and production support.",
    tags: ["Power Apps", "Tracking", "Power Automate"],
    icon: Workflow,
    accent: "cyan",
  },
  {
    title: "Special Way Requests",
    category: "Custom Workflow",
    summary:
      "A specialized request and approval solution with guided submission, conditional routing, department views, and hypercare support.",
    contribution:
      "Discovery through go-live: architecture, development, testing, documentation, training, and hypercare.",
    tags: ["Solution Design", "Approvals", "Power Platform"],
    icon: GitBranch,
    accent: "indigo",
  },
  {
    title: "PRF Approval Matrix",
    category: "Approval Architecture",
    summary:
      "A configurable approval engine using cost center, department, value thresholds, and L1–L3 rules instead of hard-coded routing.",
    contribution:
      "Approval data model, Power Fx routing logic, automation, scenario testing, reminders, and implementation.",
    tags: ["Power Fx", "Rules Engine", "SharePoint"],
    icon: Network,
    accent: "emerald",
  },
  {
    title: "Customer Service Requests",
    category: "Customer Operations",
    summary:
      "A structured customer-request workflow for intake, categorization, ownership, status visibility, and case monitoring.",
    contribution:
      "Process discovery, solution design, integrations, UAT, deployment, training, and go-live support.",
    tags: ["Power Apps", "APIs", "Centralized Data"],
    icon: Users,
    accent: "sky",
  },
  {
    title: "Sales & Marketing Requests",
    category: "Customer-Facing Operations",
    summary:
      "A connected request-management solution supporting customer information, front-line coordination, notifications, and internal processing.",
    contribution:
      "Requirements, architecture, development, system integration, UAT, rollout, and ongoing support.",
    tags: ["Power Platform", "API Integration", "Database"],
    icon: BriefcaseBusiness,
    accent: "fuchsia",
  },
];

const services = [
  {
    icon: BarChart3,
    title: "Business analysis",
    text: "Current-state review, requirements, process mapping, and solution scope grounded in the real operation.",
  },
  {
    icon: Layers3,
    title: "Solution architecture",
    text: "Data, security, integration, environment, and application decisions designed for maintainability.",
  },
  {
    icon: Code2,
    title: "Application delivery",
    text: "Power Apps, Power Automate, SharePoint, APIs, and centralized data delivered as one connected solution.",
  },
  {
    icon: ShieldCheck,
    title: "UAT & go-live",
    text: "Scenario testing, stakeholder validation, rollout preparation, user training, and launch support.",
  },
  {
    icon: Bot,
    title: "Improvement & support",
    text: "Production troubleshooting, enhancements, workflow reliability, and continued user enablement.",
  },
];

const deliveryProcess = [
  {
    number: "01",
    title: "Discover",
    text: "Understand the business goal, users, pain points, rules, and current process.",
  },
  {
    number: "02",
    title: "Design",
    text: "Define the future workflow, data model, access, integrations, and delivery scope.",
  },
  {
    number: "03",
    title: "Build",
    text: "Develop iteratively, validate business rules, and prepare users through UAT.",
  },
  {
    number: "04",
    title: "Launch",
    text: "Deploy, train, support go-live, and stabilize the solution in production.",
  },
];

const stack = [
  ["Power Apps", Blocks],
  ["Power Automate", Workflow],
  ["SharePoint", FileCheck2],
  ["Microsoft 365", Cloud],
  ["Azure", Server],
  ["Entra ID", LockKeyhole],
  ["REST APIs", Network],
  ["PostgreSQL", Database],
] as const;

const socialLinks = [
  {
    name: "LinkedIn",
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/",
    icon: FaLinkedinIn,
    accent: "linkedin",
  },
  {
    name: "Upwork",
    href: process.env.NEXT_PUBLIC_UPWORK_URL || "https://www.upwork.com/",
    icon: SiUpwork,
    accent: "upwork",
  },
  {
    name: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/",
    icon: FaFacebookF,
    accent: "facebook",
  },
  {
    name: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/",
    icon: FaInstagram,
    accent: "instagram",
  },
] as const;

function SocialLinks({
  label = "Find me online",
  compact = false,
}: {
  label?: string;
  compact?: boolean;
}) {
  return (
    <div className={`social-links ${compact ? "is-compact" : ""}`}>
      <span className="social-label">{label}</span>
      <div className="social-icons">
        {socialLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <a
              className={`social-link social-${link.accent}`}
              href={link.href}
              key={link.name}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${link.name} profile in a new tab`}
              style={{ "--social-delay": `${index * -0.55}s` } as CSSProperties}
            >
              <Icon aria-hidden="true" />
              <span className="sr-only">{link.name}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function ArchitectureVisual() {
  return (
    <div className="architecture" aria-label="Connected solution architecture">
      <svg
        className="architecture-connections"
        viewBox="0 0 620 430"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="architecture-dot-grid"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="1.5" r="1" />
          </pattern>
          <linearGradient id="architecture-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1688e9" />
            <stop offset="1" stopColor="#1ccab5" />
          </linearGradient>
        </defs>
        <ellipse
          className="architecture-grid"
          cx="310"
          cy="215"
          rx="275"
          ry="190"
        />
        <g className="architecture-lines">
          <line x1="170" y1="111" x2="215" y2="195" />
          <line x1="405" y1="195" x2="440" y2="84" />
          <line x1="405" y1="214" x2="465" y2="246" />
          <line x1="255" y1="253" x2="215" y2="359" />
          <line x1="365" y1="253" x2="415" y2="369" />
        </g>
        <g className="architecture-points">
          <circle cx="170" cy="111" r="4" />
          <circle cx="215" cy="195" r="4" />
          <circle cx="405" cy="195" r="4" />
          <circle cx="440" cy="84" r="4" />
          <circle cx="405" cy="214" r="4" />
          <circle cx="465" cy="246" r="4" />
          <circle cx="255" cy="253" r="4" />
          <circle cx="215" cy="359" r="4" />
          <circle cx="365" cy="253" r="4" />
          <circle cx="415" cy="369" r="4" />
        </g>
      </svg>
      <div className="architecture-node node-apps">
        <Blocks size={18} />
        <span>Power Apps</span>
      </div>
      <div className="architecture-node node-flow">
        <Workflow size={18} />
        <span>Automation</span>
      </div>
      <div className="architecture-node node-data main-node">
        <Database size={20} />
        <div>
          <strong>Connected data</strong>
          <small>One source of truth</small>
        </div>
      </div>
      <div className="architecture-node node-api">
        <Network size={18} />
        <span>REST APIs</span>
      </div>
      <div className="architecture-node node-cloud">
        <Cloud size={18} />
        <span>Azure</span>
      </div>
      <div className="architecture-node node-identity">
        <LockKeyhole size={18} />
        <span>Entra ID</span>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <article className="project-card">
      <div className={`project-visual accent-${project.accent}`}>
        <div className="mock-sidebar">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="mock-content">
          <div className="mock-topline">
            <span />
            <span />
          </div>
          <div className="mock-stat-grid">
            <span />
            <span />
            <span />
          </div>
          <div className="mock-table">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="project-icon">
          <Icon size={22} />
        </div>
      </div>
      <div className="project-body">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project-contribution">
          <Check size={14} />
          <span>{project.contribution}</span>
        </div>
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

function ContactPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (
      !open ||
      !siteKey ||
      !turnstileReady ||
      !window.turnstile ||
      !turnstileContainer.current ||
      widgetId.current
    ) {
      return;
    }
    widgetId.current = window.turnstile.render(turnstileContainer.current, {
      sitekey: siteKey,
      callback: setTurnstileToken,
      "expired-callback": () => setTurnstileToken(""),
      theme: "light",
    });
  }, [open, siteKey, turnstileReady]);

  useEffect(() => {
    if (!open && widgetId.current && window.turnstile) {
      window.turnstile.remove(widgetId.current);
      widgetId.current = null;
      setTurnstileToken("");
    }
  }, [open]);

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, turnstileToken }),
      });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "Unable to send inquiry.");
      setStatus("success");
      setMessage(result.message || "Your inquiry has been sent.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Unable to send inquiry.",
      );
    }
  }

  return (
    <>
      {siteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setTurnstileReady(true)}
        />
      ) : null}
      <button
        type="button"
        aria-label="Close contact form"
        className={`contact-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />
      <aside
        className={`contact-panel ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        aria-hidden={!open}
        inert={!open}
      >
        <button className="panel-close" type="button" onClick={onClose}>
          <X size={22} />
          <span className="sr-only">Close</span>
        </button>
        <div className="panel-heading">
          <div className="panel-icon">
            <Mail size={20} />
          </div>
          <p className="eyebrow">Start a conversation</p>
          <h2 id="contact-title">Let&apos;s discuss your project.</h2>
          <p>
            Share what you are trying to improve. I&apos;ll use the details to
            understand the process and recommend a practical next step.
          </p>
        </div>
        <SocialLinks compact label="Connect directly" />
        <form className="contact-form" onSubmit={submitContact}>
          <label>
            <span>Name *</span>
            <input name="name" required minLength={2} placeholder="Your full name" />
          </label>
          <label>
            <span>Work email *</span>
            <input name="email" required type="email" placeholder="you@company.com" />
          </label>
          <label>
            <span>Company</span>
            <input name="company" placeholder="Your company name" />
          </label>
          <label>
            <span>Project type *</span>
            <select name="projectType" required defaultValue="">
              <option value="" disabled>Select a project type</option>
              <option>Process discovery and solution planning</option>
              <option>Power Platform application</option>
              <option>Workflow and approval automation</option>
              <option>API or database integration</option>
              <option>Existing solution improvement</option>
              <option>Production support</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
          <label>
            <span>Estimated budget <em>Optional</em></span>
            <select name="budget" defaultValue="">
              <option value="">Prefer to discuss</option>
              <option>Under $1,000</option>
              <option>$1,000–$3,000</option>
              <option>$3,000–$8,000</option>
              <option>$8,000+</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </label>
          <label>
            <span>Tell me about your project *</span>
            <textarea
              name="message"
              required
              minLength={20}
              maxLength={3000}
              rows={5}
              placeholder="What process are you trying to improve? What is slowing your team down?"
            />
          </label>
          {siteKey ? <div ref={turnstileContainer} className="turnstile" /> : null}
          <button className="button button-primary submit-button" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send inquiry"}
            <Send size={17} />
          </button>
          {message ? (
            <p className={`form-message ${status}`} role="status">
              {message}
            </p>
          ) : null}
          <p className="privacy-note">
            <LockKeyhole size={14} /> Your information is used only to respond
            to your inquiry.
          </p>
        </form>
      </aside>
    </>
  );
}

export function Portfolio() {
  const [contactOpen, setContactOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 6);

  useEffect(() => {
    let scrollTimer: number | undefined;
    let isScrolling = false;

    const handleScroll = () => {
      if (!isScrolling) {
        isScrolling = true;
        document.documentElement.classList.add("is-scrolling");
      }

      if (scrollTimer) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
        document.documentElement.classList.remove("is-scrolling");
      }, 120);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimer) window.clearTimeout(scrollTimer);
      document.documentElement.classList.remove("is-scrolling");
    };
  }, []);

  const openContact = () => {
    setMobileMenuOpen(false);
    setContactOpen(true);
  };

  const closeContact = useCallback(() => setContactOpen(false), []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Portfolio home">
          <span className="brand-mark brand-logo">
            <Image
              src="/brand/jm-monogram-glow.png"
              alt=""
              width={42}
              height={42}
              priority
            />
          </span>
          <span>
            <strong>Power Platform Consultant</strong>
            <small>Business systems · automation · integration</small>
          </span>
        </a>
        <nav className={mobileMenuOpen ? "is-open" : ""} aria-label="Main navigation">
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
          <a href="#process" onClick={() => setMobileMenuOpen(false)}>Process</a>
        </nav>
        <div className="header-actions">
          <button className="button button-small" type="button" onClick={openContact}>
            Start a project <ArrowRight size={16} />
          </button>
          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-glow" />
          <div className="hero-copy">
            <div className="availability"><span /> Available for consulting projects</div>
            <p className="hero-kicker">Power Platform Solution Architect · Business Analyst</p>
            <h1>I turn manual business processes into scalable digital solutions.</h1>
            <p className="hero-lede">
              Business analysis, solution architecture, Power Apps, automation,
              APIs, and centralized data systems—from discovery to go-live.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View projects <ArrowRight size={17} />
              </a>
              <button className="button button-secondary" type="button" onClick={openContact}>
                Discuss your process
              </button>
            </div>
            <SocialLinks />
            <p className="hero-footnote">
              Sole Power Platform developer leading organization-wide process
              digitalization and production delivery.
            </p>
          </div>
          <ArchitectureVisual />
        </section>

        <section className="value-strip" aria-label="Working principles">
          <div><BarChart3 /><span><strong>Business-focused</strong><small>Technology tied to operational needs</small></span></div>
          <div><Rocket /><span><strong>End-to-end delivery</strong><small>From discovery through go-live</small></span></div>
          <div><ShieldCheck /><span><strong>Production-minded</strong><small>Security, reliability, and support</small></span></div>
          <div><Users /><span><strong>Cross-functional</strong><small>Business, technical, and user alignment</small></span></div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading sticky-heading">
            <p className="eyebrow">What I bring</p>
            <h2>One owner across the complete solution lifecycle.</h2>
            <p>
              I work directly with stakeholders, convert operational needs into
              a practical architecture, deliver the application, and stay with
              it through adoption and production support.
            </p>
          </div>
          <div className="capability-grid">
            <div className="capability-card featured-capability">
              <span className="capability-number">01</span>
              <Sparkles />
              <h3>From unclear process to implementable scope</h3>
              <p>
                Requirements, rules, exceptions, users, data, and approvals are
                translated into a solution the business can validate before build.
              </p>
            </div>
            <div className="capability-card">
              <span className="capability-number">02</span>
              <Network />
              <h3>Connected architecture</h3>
              <p>Applications, workflows, identity, APIs, and data designed to operate as one system.</p>
            </div>
            <div className="capability-card">
              <span className="capability-number">03</span>
              <ClipboardCheck />
              <h3>Delivery beyond development</h3>
              <p>UAT, deployment, training, hypercare, and ongoing support are part of the work—not afterthoughts.</p>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading inline-heading">
            <div>
              <p className="eyebrow">Selected solutions</p>
              <h2>Business systems built for real operational work.</h2>
            </div>
            <p>
              Cross-functional solutions spanning Finance, Procurement, HR,
              Operations, Customer Service, and Sales & Marketing.
            </p>
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <ProjectCard project={project} key={project.title} />
            ))}
          </div>
          <button
            className="button button-outline show-projects"
            type="button"
            onClick={() => setShowAllProjects((value) => !value)}
          >
            {showAllProjects ? "Show selected projects" : "View all 10 projects"}
            <ArrowRight size={16} />
          </button>
        </section>

        <section className="section services-section" id="services">
          <div className="services-intro">
            <p className="eyebrow light">Services</p>
            <h2>From analysis to implementation.</h2>
            <p>
              Practical delivery for organizations that need to replace manual,
              fragmented, or difficult-to-monitor processes.
            </p>
            <button className="button button-light" type="button" onClick={openContact}>
              Discuss a project <ArrowRight size={16} />
            </button>
          </div>
          <div className="services-list">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.title}>
                  <span>0{index + 1}</span>
                  <Icon />
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="section-heading centered-heading">
            <p className="eyebrow">Delivery process</p>
            <h2>A clear path from business problem to production.</h2>
            <p>Every stage produces something stakeholders can review and validate.</p>
          </div>
          <div className="process-grid">
            {deliveryProcess.map((step, index) => (
              <article key={step.title}>
                <span className="process-number">{step.number}</span>
                {index < deliveryProcess.length - 1 ? <ArrowRight className="process-arrow" /> : null}
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section stack-section">
          <div className="stack-copy">
            <p className="eyebrow">Technology stack</p>
            <h2>Microsoft-first, integration-ready.</h2>
            <p>
              The platform is selected around the process, data, security, and
              operating constraints—not around a single tool.
            </p>
          </div>
          <div className="stack-grid">
            {stack.map(([name, Icon]) => (
              <div key={name}>
                <Icon size={20} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section final-cta">
          <div className="cta-orbit orbit-one" />
          <div className="cta-orbit orbit-two" />
          <p className="eyebrow light">Have a process that needs improvement?</p>
          <h2>Let&apos;s turn it into a system your team can rely on.</h2>
          <p>
            Share the current workflow, the bottleneck, and what success should
            look like. We can start with discovery and solution planning.
          </p>
          <button className="button button-light" type="button" onClick={openContact}>
            Start a conversation <ArrowRight size={17} />
          </button>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark brand-logo">
            <Image
              src="/brand/jm-monogram-glow.png"
              alt=""
              width={42}
              height={42}
            />
          </span>
          <span><strong>Power Platform Consultant</strong><small>Business systems · automation · integration</small></span>
        </div>
        <p>End-to-end business application delivery from the Philippines.</p>
        <div className="footer-actions">
          <SocialLinks compact label="Professional profiles" />
          <button type="button" onClick={openContact}>Contact <ArrowRight size={14} /></button>
        </div>
      </footer>

      <ContactPanel open={contactOpen} onClose={closeContact} />
    </div>
  );
}
